import {
  Entity,
  PrimaryKey,
  Property,
  ManyToOne,
  BigIntType,
  DateTimeType,
  Unique,
  Index,
  OptionalProps,
} from '@mikro-orm/core';
import { Article } from './article.entity';
import { Tag } from './tag.entity';

@Entity({ tableName: 'article_tag' })
@Unique({ properties: ['article', 'tag'] })
@Index({ properties: ['article'] })
@Index({ properties: ['tag'] })
export class ArticleTag {
  [OptionalProps]?: 'createTime';

  @PrimaryKey({ type: BigIntType })
  id!: string;

  @ManyToOne(() => Article, { deleteRule: 'cascade' })
  article!: Article;

  @ManyToOne(() => Tag, { deleteRule: 'cascade' })
  tag!: Tag;

  @Property({ type: DateTimeType, onCreate: () => new Date() })
  createTime: Date = new Date();
}
