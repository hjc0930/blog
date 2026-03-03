import { ApiProperty } from '@nestjs/swagger';
import { ArticleListVo } from './article-list.vo';

export class PageVo<T> {
  @ApiProperty({ description: '数据列表' })
  records: T[];

  @ApiProperty({ description: '总数' })
  total: number;

  @ApiProperty({ description: '每页大小' })
  size: number;

  @ApiProperty({ description: '当前页' })
  current: number;

  @ApiProperty({ description: '总页数' })
  pages: number;
}
