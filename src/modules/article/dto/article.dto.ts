import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsNumber,
  IsArray,
  IsIn,
} from 'class-validator';

export class ArticleDto {
  @ApiProperty({ description: '文章标题', required: true })
  @IsString()
  @IsNotEmpty({ message: '文章标题不能为空' })
  title: string;

  @ApiPropertyOptional({ description: '文章摘要' })
  @IsString()
  @IsOptional()
  summary?: string;

  @ApiPropertyOptional({ description: '封面图片URL' })
  @IsString()
  @IsOptional()
  coverImage?: string;

  @ApiProperty({ description: '文章内容（Markdown）', required: true })
  @IsString()
  @IsNotEmpty({ message: '文章内容不能为空' })
  content: string;

  @ApiPropertyOptional({ description: '渲染后的HTML内容' })
  @IsString()
  @IsOptional()
  contentHtml?: string;

  @ApiProperty({ description: '分类ID', required: true })
  @IsString()
  @IsNotEmpty({ message: '分类不能为空' })
  categoryId: string;

  @ApiPropertyOptional({ description: '标签ID列表', type: [String] })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  tagIds?: string[];

  @ApiPropertyOptional({ description: '是否原创：0-转载，1-原创', default: 1 })
  @IsNumber()
  @IsIn([0, 1])
  @IsOptional()
  isOriginal?: number = 1;

  @ApiPropertyOptional({ description: '转载来源URL' })
  @IsString()
  @IsOptional()
  sourceUrl?: string;

  @ApiPropertyOptional({ description: '状态：0-草稿，1-已发布', default: 0 })
  @IsNumber()
  @IsIn([0, 1])
  @IsOptional()
  status?: number = 0;
}
