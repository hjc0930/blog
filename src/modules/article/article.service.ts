import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In, Like as TypeOrmLike, DataSource } from 'typeorm';
import { Article, Category, Tag, ArticleTag, User } from '../../entities';
import { ArticleDto, ArticleQueryDto } from './dto';
import { ArticleVo, ArticleListVo, PageVo } from './vo';
import { BusinessException } from '../../common/exceptions/business.exception';
import { ResultCode } from '../../common/constants/result-code.enum';

@Injectable()
export class ArticleService {
  private readonly logger = new Logger(ArticleService.name);

  constructor(
    @InjectRepository(Article)
    private readonly articleRepository: Repository<Article>,
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
    @InjectRepository(Tag)
    private readonly tagRepository: Repository<Tag>,
    @InjectRepository(ArticleTag)
    private readonly articleTagRepository: Repository<ArticleTag>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly dataSource: DataSource,
  ) {}

  /**
   * 发布文章
   */
  async publishArticle(dto: ArticleDto, authorId: string): Promise<string> {
    // 验证分类是否存在
    const category = await this.categoryRepository.findOne({
      where: { id: dto.categoryId, isDeleted: 0 },
    });

    if (!category || category.status === 0) {
      throw new BusinessException('分类不存在或已禁用');
    }

    // 获取作者
    const author = await this.userRepository.findOne({
      where: { id: authorId, isDeleted: 0 },
    });
    if (!author) {
      throw new BusinessException(ResultCode.USER_NOT_EXIST);
    }

    // 创建文章
    const article = this.articleRepository.create({
      title: dto.title,
      summary: dto.summary,
      coverImage: dto.coverImage,
      content: dto.content,
      contentHtml: dto.contentHtml,
      category,
      author,
      viewCount: 0,
      likeCount: 0,
      commentCount: 0,
      collectCount: 0,
      isTop: 0,
      isFeatured: 0,
      isOriginal: dto.isOriginal ?? 1,
      sourceUrl: dto.sourceUrl,
      status: dto.status ?? 0,
      publishTime: dto.status === 1 ? new Date() : undefined,
    });

    await this.articleRepository.save(article);

    // 处理标签关联
    if (dto.tagIds && dto.tagIds.length > 0) {
      await this.saveArticleTags(article.id, dto.tagIds);
    }

    // 更新分类文章数
    await this.updateCategoryArticleCount(dto.categoryId, 1);

    this.logger.log(
      `发布文章成功，文章ID: ${article.id}, 作者ID: ${authorId}`,
    );
    return article.id;
  }

  /**
   * 更新文章
   */
  async updateArticle(
    id: string,
    dto: ArticleDto,
    userId: string,
    isAdmin: boolean,
  ): Promise<void> {
    const article = await this.getAndCheckArticle(id);

    // 权限检查
    this.checkPermission(article, userId, isAdmin);

    // 验证分类是否存在
    const category = await this.categoryRepository.findOne({
      where: { id: dto.categoryId, isDeleted: 0 },
    });

    if (!category || category.status === 0) {
      throw new BusinessException('分类不存在或已禁用');
    }

    const oldCategoryId = (article.category as Category).id;

    // 更新文章
    article.title = dto.title;
    article.summary = dto.summary ?? null;
    article.coverImage = dto.coverImage ?? null;
    article.content = dto.content ?? null;
    article.contentHtml = dto.contentHtml ?? null;
    article.category = category;
    article.isOriginal = dto.isOriginal ?? 1;
    article.sourceUrl = dto.sourceUrl ?? null;
    article.status = dto.status ?? 0;
    if (dto.status === 1 && !article.publishTime) {
      article.publishTime = new Date();
    }

    await this.articleRepository.save(article);

    // 更新标签关联
    await this.articleTagRepository.delete({ article: { id } as Article });

    if (dto.tagIds && dto.tagIds.length > 0) {
      await this.saveArticleTags(id, dto.tagIds);
    }

    // 如果分类变更，更新分类文章数
    if (oldCategoryId !== dto.categoryId) {
      await this.updateCategoryArticleCount(oldCategoryId, -1);
      await this.updateCategoryArticleCount(dto.categoryId, 1);
    }

    this.logger.log(`更新文章成功，文章ID: ${id}`);
  }

  /**
   * 删除文章
   */
  async deleteArticle(
    id: string,
    userId: string,
    isAdmin: boolean,
  ): Promise<void> {
    const article = await this.getAndCheckArticle(id);

    // 权限检查
    this.checkPermission(article, userId, isAdmin);

    // 删除文章标签关联
    await this.articleTagRepository.delete({ article: { id } as Article });

    // 软删除文章
    article.isDeleted = 1;
    await this.articleRepository.save(article);

    // 更新分类文章数
    await this.updateCategoryArticleCount(
      (article.category as Category).id,
      -1,
    );

    this.logger.log(`删除文章成功，文章ID: ${id}`);
  }

  /**
   * 获取文章详情
   */
  async getArticleDetail(id: string): Promise<ArticleVo> {
    const article = await this.getAndCheckArticle(id);

    // 增加浏览量
    article.viewCount += 1;
    await this.articleRepository.save(article);

    return this.convertToVO(article);
  }

  /**
   * 分页查询文章列表
   */
  async listArticles(dto: ArticleQueryDto): Promise<PageVo<ArticleListVo>> {
    const { pageNum = 1, pageSize = 10 } = dto;
    const offset = (pageNum - 1) * pageSize;

    // 构建 where 条件
    const where: any = { isDeleted: 0 };

    // 分类筛选
    if (dto.categoryId) {
      where.category = { id: dto.categoryId };
    }

    // 标签筛选
    if (dto.tagId) {
      const articleTags = await this.articleTagRepository.find({
        where: { tag: { id: dto.tagId } as Tag },
        relations: ['article'],
      });
      const articleIds = articleTags.map((at) => (at.article as Article).id);
      if (articleIds.length === 0) {
        return {
          records: [],
          total: 0,
          size: pageSize,
          current: pageNum,
          pages: 0,
        };
      }
      where.id = In(articleIds);
    }

    // 作者筛选
    if (dto.authorId) {
      where.author = { id: dto.authorId };
    }

    // 关键词搜索 - 使用 queryBuilder 处理 OR 条件
    const queryBuilder = this.articleRepository
      .createQueryBuilder('article')
      .leftJoinAndSelect('article.category', 'category')
      .leftJoinAndSelect('article.author', 'author')
      .leftJoinAndSelect('article.tags', 'articleTag')
      .leftJoinAndSelect('articleTag.tag', 'tag')
      .where('article.isDeleted = :isDeleted', { isDeleted: 0 });

    // 分类筛选
    if (dto.categoryId) {
      queryBuilder.andWhere('category.id = :categoryId', {
        categoryId: dto.categoryId,
      });
    }

    // 标签筛选
    if (dto.tagId) {
      const articleTags = await this.articleTagRepository.find({
        where: { tag: { id: dto.tagId } as Tag },
        relations: ['article'],
      });
      const articleIds = articleTags.map((at) => (at.article as Article).id);
      if (articleIds.length === 0) {
        return {
          records: [],
          total: 0,
          size: pageSize,
          current: pageNum,
          pages: 0,
        };
      }
      queryBuilder.andWhere('article.id IN (:...articleIds)', { articleIds });
    }

    // 作者筛选
    if (dto.authorId) {
      queryBuilder.andWhere('author.id = :authorId', {
        authorId: dto.authorId,
      });
    }

    // 关键词搜索
    if (dto.keyword) {
      queryBuilder.andWhere(
        '(article.title LIKE :keyword OR article.summary LIKE :keyword)',
        { keyword: `%${dto.keyword}%` },
      );
    }

    // 状态筛选
    if (dto.status !== undefined) {
      queryBuilder.andWhere('article.status = :status', { status: dto.status });
    } else {
      // 默认只显示已发布的文章
      queryBuilder.andWhere('article.status = :status', { status: 1 });
    }

    // 置顶筛选
    if (dto.isTop !== undefined) {
      queryBuilder.andWhere('article.isTop = :isTop', { isTop: dto.isTop });
    }

    // 精选筛选
    if (dto.isFeatured !== undefined) {
      queryBuilder.andWhere('article.isFeatured = :isFeatured', {
        isFeatured: dto.isFeatured,
      });
    }

    // 构建排序
    queryBuilder.addOrderBy('article.isTop', 'DESC');

    const orderField = dto.orderBy || 'createTime';
    const orderDirection = dto.asc ? 'ASC' : 'DESC';

    if (orderField === 'publishTime') {
      queryBuilder.addOrderBy('article.publishTime', orderDirection);
    } else if (orderField === 'viewCount') {
      queryBuilder.addOrderBy('article.viewCount', orderDirection);
    } else if (orderField === 'likeCount') {
      queryBuilder.addOrderBy('article.likeCount', orderDirection);
    } else {
      queryBuilder.addOrderBy('article.createTime', orderDirection);
    }

    // 分页
    queryBuilder.skip(offset).take(pageSize);

    // 查询总数和列表
    const [records, total] = await queryBuilder.getManyAndCount();

    const articleListVos = records.map((article) =>
      this.convertToListVO(article),
    );

    const pages = Math.ceil(total / pageSize);

    return {
      records: articleListVos,
      total,
      size: pageSize,
      current: pageNum,
      pages,
    };
  }

  /**
   * 发布草稿
   */
  async publishDraft(
    id: string,
    userId: string,
    isAdmin: boolean,
  ): Promise<void> {
    const article = await this.getAndCheckArticle(id);

    // 权限检查
    this.checkPermission(article, userId, isAdmin);

    if (article.status === 1) {
      throw new BusinessException('文章已发布');
    }

    article.status = 1;
    article.publishTime = article.publishTime || new Date();
    await this.articleRepository.save(article);

    this.logger.log(`发布文章成功，文章ID: ${id}`);
  }

  /**
   * 下架文章
   */
  async offlineArticle(
    id: string,
    userId: string,
    isAdmin: boolean,
  ): Promise<void> {
    const article = await this.getAndCheckArticle(id);

    // 权限检查
    this.checkPermission(article, userId, isAdmin);

    if (article.status !== 1) {
      throw new BusinessException('只能下架已发布的文章');
    }

    article.status = 2;
    await this.articleRepository.save(article);

    this.logger.log(`下架文章成功，文章ID: ${id}`);
  }

  /**
   * 设置置顶
   */
  async setTop(id: string, isTop: number): Promise<void> {
    await this.getAndCheckArticle(id);

    await this.articleRepository.update({ id }, { isTop });

    this.logger.log(`设置文章置顶状态，文章ID: ${id}, 是否置顶: ${isTop}`);
  }

  /**
   * 设置精选
   */
  async setFeatured(id: string, isFeatured: number): Promise<void> {
    await this.getAndCheckArticle(id);

    await this.articleRepository.update({ id }, { isFeatured });

    this.logger.log(`设置文章精选状态，文章ID: ${id}, 是否精选: ${isFeatured}`);
  }

  /**
   * 获取文章并检查是否存在
   */
  private async getAndCheckArticle(id: string) {
    const article = await this.articleRepository.findOne({
      where: { id, isDeleted: 0 },
      relations: ['category', 'author', 'tags', 'tags.tag'],
    });

    if (!article) {
      throw new BusinessException(ResultCode.DATA_NOT_EXIST);
    }

    return article;
  }

  /**
   * 检查操作权限
   */
  private checkPermission(
    article: Article,
    userId: string,
    isAdmin: boolean,
  ) {
    if (!isAdmin && (article.author as User).id !== userId) {
      throw new BusinessException(ResultCode.FORBIDDEN);
    }
  }

  /**
   * 保存文章标签关联
   */
  private async saveArticleTags(articleId: string, tagIds: string[]) {
    const tags = await this.tagRepository.find({
      where: { id: In(tagIds), isDeleted: 0, status: 1 },
    });

    const article = await this.articleRepository.findOne({
      where: { id: articleId },
    });

    if (!article) return;

    const articleTags = tags.map((tag) =>
      this.articleTagRepository.create({
        article,
        tag,
      }),
    );

    await this.articleTagRepository.save(articleTags);
  }

  /**
   * 更新分类文章数
   */
  private async updateCategoryArticleCount(categoryId: string, delta: number) {
    const category = await this.categoryRepository.findOne({
      where: { id: categoryId, isDeleted: 0 },
    });

    if (category) {
      category.articleCount = Math.max(0, category.articleCount + delta);
      await this.categoryRepository.save(category);
    }
  }

  /**
   * 转换为详情VO
   */
  private convertToVO(article: Article): ArticleVo {
    const vo = new ArticleVo();
    vo.id = article.id;
    vo.title = article.title;
    vo.summary = article.summary ?? null;
    vo.coverImage = article.coverImage ?? null;
    vo.content = article.content ?? null;
    vo.contentHtml = article.contentHtml ?? null;
    vo.categoryId = (article.category as Category)?.id ?? null;
    vo.categoryName = (article.category as Category)?.name ?? null;
    vo.viewCount = article.viewCount;
    vo.likeCount = article.likeCount;
    vo.commentCount = article.commentCount;
    vo.collectCount = article.collectCount;
    vo.isTop = article.isTop;
    vo.isFeatured = article.isFeatured;
    vo.isOriginal = article.isOriginal;
    vo.sourceUrl = article.sourceUrl ?? null;
    vo.status = article.status;
    vo.publishTime = article.publishTime ?? null;
    vo.createTime = article.createTime;
    vo.updateTime = article.updateTime;
    vo.authorId = (article.author as User)?.id ?? null;

    // 获取标签信息
    const tags = article.tags as ArticleTag[];
    vo.tagIds = tags.map((at) => (at.tag as Tag).id);
    vo.tagNames = tags.map((at) => (at.tag as Tag).name);

    // 获取作者信息
    if (article.author) {
      const author = article.author as User;
      vo.authorName = author.nickname || author.username;
      vo.authorAvatar = author.avatar ?? null;
    }

    return vo;
  }

  /**
   * 转换为列表VO
   */
  private convertToListVO(article: Article): ArticleListVo {
    const vo = new ArticleListVo();
    vo.id = article.id;
    vo.title = article.title;
    vo.summary = article.summary ?? null;
    vo.coverImage = article.coverImage ?? null;
    vo.categoryId = (article.category as Category)?.id ?? null;
    vo.categoryName = (article.category as Category)?.name ?? null;
    vo.viewCount = article.viewCount;
    vo.likeCount = article.likeCount;
    vo.commentCount = article.commentCount;
    vo.collectCount = article.collectCount;
    vo.isTop = article.isTop;
    vo.isFeatured = article.isFeatured;
    vo.isOriginal = article.isOriginal;
    vo.status = article.status;
    vo.publishTime = article.publishTime ?? null;
    vo.createTime = article.createTime;
    vo.authorId = (article.author as User)?.id ?? null;

    // 获取标签信息
    const tags = article.tags as ArticleTag[];
    vo.tagIds = tags.map((at) => (at.tag as Tag).id);
    vo.tagNames = tags.map((at) => (at.tag as Tag).name);

    // 获取作者信息
    if (article.author) {
      const author = article.author as User;
      vo.authorName = author.nickname || author.username;
      vo.authorAvatar = author.avatar ?? null;
    }

    return vo;
  }
}
