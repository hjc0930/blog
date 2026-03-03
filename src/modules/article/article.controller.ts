import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { ArticleService } from './article.service';
import { ArticleDto, ArticleQueryDto } from './dto';
import { ArticleVo, ArticleListVo, PageVo } from './vo';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard, AdminOnly } from '../../common/guards/roles.guard';
import { CurrentUser, IsAdmin } from '../../common/decorators/current-user.decorator';
import { Public } from '../../common/decorators/public.decorator';

@ApiTags('文章管理')
@Controller('article')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class ArticleController {
  constructor(private readonly articleService: ArticleService) {}

  @Post()
  @ApiOperation({
    summary: '发布文章',
    description: '创建新文章，可以保存为草稿或直接发布',
  })
  async publishArticle(
    @Body() dto: ArticleDto,
    @CurrentUser('userId') userId: string,
  ): Promise<string> {
    return this.articleService.publishArticle(dto, userId);
  }

  @Put(':id')
  @ApiOperation({
    summary: '更新文章',
    description: '更新文章内容，只有作者或管理员可以操作',
  })
  @ApiParam({ name: 'id', description: '文章ID' })
  async updateArticle(
    @Param('id') id: string,
    @Body() dto: ArticleDto,
    @CurrentUser('userId') userId: string,
    @IsAdmin() isAdmin: boolean,
  ): Promise<void> {
    return this.articleService.updateArticle(id, dto, userId, isAdmin);
  }

  @Delete(':id')
  @ApiOperation({
    summary: '删除文章',
    description: '删除文章，只有作者或管理员可以操作',
  })
  @ApiParam({ name: 'id', description: '文章ID' })
  async deleteArticle(
    @Param('id') id: string,
    @CurrentUser('userId') userId: string,
    @IsAdmin() isAdmin: boolean,
  ): Promise<void> {
    return this.articleService.deleteArticle(id, userId, isAdmin);
  }

  @Public()
  @Get(':id')
  @ApiOperation({
    summary: '获取文章详情',
    description: '获取文章完整内容，会增加浏览量',
  })
  @ApiParam({ name: 'id', description: '文章ID' })
  async getArticleDetail(@Param('id') id: string): Promise<ArticleVo> {
    return this.articleService.getArticleDetail(id);
  }

  @Public()
  @Get('list')
  @ApiOperation({
    summary: '分页查询文章',
    description: '支持按分类、标签、作者、关键词等条件查询',
  })
  async listArticles(
    @Query() dto: ArticleQueryDto,
  ): Promise<PageVo<ArticleListVo>> {
    return this.articleService.listArticles(dto);
  }

  @Put(':id/publish')
  @ApiOperation({
    summary: '发布草稿',
    description: '将草稿状态的文章发布，只有作者或管理员可以操作',
  })
  @ApiParam({ name: 'id', description: '文章ID' })
  async publishDraft(
    @Param('id') id: string,
    @CurrentUser('userId') userId: string,
    @IsAdmin() isAdmin: boolean,
  ): Promise<void> {
    return this.articleService.publishDraft(id, userId, isAdmin);
  }

  @Put(':id/offline')
  @ApiOperation({
    summary: '下架文章',
    description: '将已发布的文章下架，只有作者或管理员可以操作',
  })
  @ApiParam({ name: 'id', description: '文章ID' })
  async offlineArticle(
    @Param('id') id: string,
    @CurrentUser('userId') userId: string,
    @IsAdmin() isAdmin: boolean,
  ): Promise<void> {
    return this.articleService.offlineArticle(id, userId, isAdmin);
  }

  @Put(':id/top')
  @AdminOnly()
  @ApiOperation({
    summary: '设置置顶',
    description: '设置文章是否置顶，仅管理员可用',
  })
  @ApiParam({ name: 'id', description: '文章ID' })
  @ApiQuery({ name: 'isTop', description: '是否置顶：0-否，1-是', type: Number })
  async setTop(
    @Param('id') id: string,
    @Query('isTop') isTop: string,
  ): Promise<void> {
    return this.articleService.setTop(id, Number(isTop));
  }

  @Put(':id/featured')
  @AdminOnly()
  @ApiOperation({
    summary: '设置精选',
    description: '设置文章是否精选，仅管理员可用',
  })
  @ApiParam({ name: 'id', description: '文章ID' })
  @ApiQuery({
    name: 'isFeatured',
    description: '是否精选：0-否，1-是',
    type: Number,
  })
  async setFeatured(
    @Param('id') id: string,
    @Query('isFeatured') isFeatured: string,
  ): Promise<void> {
    return this.articleService.setFeatured(id, Number(isFeatured));
  }
}
