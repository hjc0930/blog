import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ArticleVo {
  @ApiProperty({ description: '文章ID' })
  id: string;

  @ApiProperty({ description: '文章标题' })
  title: string;

  @ApiPropertyOptional({ description: '文章摘要' })
  summary: string | null;

  @ApiPropertyOptional({ description: '封面图片URL' })
  coverImage: string | null;

  @ApiPropertyOptional({ description: '文章内容（Markdown）' })
  content: string | null;

  @ApiPropertyOptional({ description: '渲染后的HTML内容' })
  contentHtml: string | null;

  @ApiProperty({ description: '分类ID' })
  categoryId: string;

  @ApiPropertyOptional({ description: '分类名称' })
  categoryName: string | null;

  @ApiPropertyOptional({ description: '标签ID列表', type: [String] })
  tagIds: string[];

  @ApiPropertyOptional({ description: '标签名称列表', type: [String] })
  tagNames: string[];

  @ApiProperty({ description: '作者ID' })
  authorId: string;

  @ApiPropertyOptional({ description: '作者名' })
  authorName: string | null;

  @ApiPropertyOptional({ description: '作者头像' })
  authorAvatar: string | null;

  @ApiProperty({ description: '浏览次数' })
  viewCount: number;

  @ApiProperty({ description: '点赞数' })
  likeCount: number;

  @ApiProperty({ description: '评论数' })
  commentCount: number;

  @ApiProperty({ description: '收藏数' })
  collectCount: number;

  @ApiProperty({ description: '是否置顶：0-否，1-是' })
  isTop: number;

  @ApiProperty({ description: '是否精选：0-否，1-是' })
  isFeatured: number;

  @ApiProperty({ description: '是否原创：0-转载，1-原创' })
  isOriginal: number;

  @ApiPropertyOptional({ description: '转载来源URL' })
  sourceUrl: string | null;

  @ApiProperty({ description: '状态：0-草稿，1-已发布，2-已下架' })
  status: number;

  @ApiPropertyOptional({ description: '发布时间' })
  publishTime: Date | null;

  @ApiProperty({ description: '创建时间' })
  createTime: Date;

  @ApiProperty({ description: '更新时间' })
  updateTime: Date;
}
