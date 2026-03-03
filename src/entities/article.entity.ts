import {
  Entity,
  PrimaryKey,
  Property,
  ManyToOne,
  OneToMany,
  Collection,
  Filter,
  BigIntType,
  DateTimeType,
  Index,
  OptionalProps,
} from '@mikro-orm/core';
import { User } from './user.entity';
import { Category } from './category.entity';
import { ArticleTag } from './article-tag.entity';

@Entity({ tableName: 'article' })
@Filter({ name: 'softDelete', cond: { isDeleted: 0 } })
@Index({ properties: ['category'] })
@Index({ properties: ['author'] })
@Index({ properties: ['status'] })
@Index({ properties: ['isTop'] })
@Index({ properties: ['isFeatured'] })
export class Article {
  [OptionalProps]?: 'createTime' | 'updateTime' | 'isDeleted';

  @PrimaryKey({ type: BigIntType })
  id!: string;

  @Property({ type: 'string', length: 200 })
  title!: string;

  @Property({ type: 'string', length: 500, nullable: true })
  summary?: string;

  @Property({ type: 'string', length: 255, nullable: true })
  coverImage?: string;

  @Property({ type: 'text', nullable: true })
  content?: string;

  @Property({ type: 'text', nullable: true })
  contentHtml?: string;

  @ManyToOne(() => Category)
  category!: Category;

  @ManyToOne(() => User)
  author!: User;

  @Property({ type: 'int', default: 0 })
  viewCount: number = 0;

  @Property({ type: 'int', default: 0 })
  likeCount: number = 0;

  @Property({ type: 'int', default: 0 })
  commentCount: number = 0;

  @Property({ type: 'int', default: 0 })
  collectCount: number = 0;

  @Property({ type: 'smallint', default: 0 })
  isTop: number = 0;

  @Property({ type: 'smallint', default: 0 })
  isFeatured: number = 0;

  @Property({ type: 'smallint', default: 1 })
  isOriginal: number = 1;

  @Property({ type: 'string', length: 255, nullable: true })
  sourceUrl?: string;

  @Property({ type: 'smallint', default: 0 })
  status: number = 0;

  @Property({ type: DateTimeType, nullable: true })
  publishTime?: Date;

  @Property({ type: DateTimeType, onCreate: () => new Date() })
  createTime: Date = new Date();

  @Property({ type: DateTimeType, onUpdate: () => new Date() })
  updateTime: Date = new Date();

  @Property({ type: 'smallint', default: 0 })
  isDeleted: number = 0;

  @OneToMany(() => ArticleTag, (articleTag) => articleTag.article)
  tags = new Collection<ArticleTag>(this);
}
