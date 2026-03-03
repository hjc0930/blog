import {
  Entity,
  PrimaryKey,
  Property,
  OneToMany,
  Collection,
  Filter,
  BigIntType,
  DateTimeType,
} from '@mikro-orm/core';
import { ArticleTag } from './article-tag.entity';

@Entity({ tableName: 'tag' })
@Filter({ name: 'softDelete', cond: { isDeleted: 0 } })
export class Tag {
  @PrimaryKey({ type: BigIntType })
  id!: string;

  @Property({ type: 'string', length: 50 })
  name!: string;

  @Property({ type: 'string', length: 255, nullable: true })
  description?: string;

  @Property({ type: 'string', length: 20, nullable: true })
  color?: string;

  @Property({ type: 'int', default: 0 })
  articleCount: number = 0;

  @Property({ type: 'smallint', default: 1 })
  status: number = 1;

  @Property({ type: DateTimeType, onCreate: () => new Date() })
  createTime: Date = new Date();

  @Property({ type: DateTimeType, onUpdate: () => new Date() })
  updateTime: Date = new Date();

  @Property({ type: 'smallint', default: 0 })
  isDeleted: number = 0;

  @OneToMany(() => ArticleTag, (articleTag) => articleTag.tag)
  articles = new Collection<ArticleTag>(this);
}
