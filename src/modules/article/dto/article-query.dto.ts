import { ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsOptional,
  IsNumber,
  IsString,
  IsBoolean,
  IsIn,
} from 'class-validator';
import { Type } from 'class-transformer';

export class ArticleQueryDto {
  @ApiPropertyOptional({ description: '页码', default: 1 })
  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  pageNum?: number = 1;

  @ApiPropertyOptional({ description: '每页大小', default: 10 })
  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  pageSize?: number = 10;

  @ApiPropertyOptional({ description: '分类ID' })
  @IsString()
  @IsOptional()
  categoryId?: string;

  @ApiPropertyOptional({ description: '标签ID' })
  @IsString()
  @IsOptional()
  tagId?: string;

  @ApiPropertyOptional({ description: '作者ID' })
  @IsString()
  @IsOptional()
  authorId?: string;

  @ApiPropertyOptional({ description: '关键词（标题/摘要）' })
  @IsString()
  @IsOptional()
  keyword?: string;

  @ApiPropertyOptional({ description: '状态：0-草稿，1-已发布，2-已下架' })
  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  status?: number;

  @ApiPropertyOptional({ description: '是否置顶' })
  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  isTop?: number;

  @ApiPropertyOptional({ description: '是否精选' })
  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  isFeatured?: number;

  @ApiPropertyOptional({
    description: '排序字段',
    default: 'createTime',
    enum: ['createTime', 'publishTime', 'viewCount', 'likeCount'],
  })
  @IsString()
  @IsIn(['createTime', 'publishTime', 'viewCount', 'likeCount'])
  @IsOptional()
  orderBy?: string = 'createTime';

  @ApiPropertyOptional({ description: '是否升序', default: false })
  @IsBoolean()
  @IsOptional()
  @Type(() => Boolean)
  asc?: boolean = false;
}
