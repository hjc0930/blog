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
import { Article } from './article.entity';

@Entity({ tableName: 'category' })
@Filter({ name: 'softDelete', cond: { isDeleted: 0 } })
export class Category {
  @PrimaryKey({ type: BigIntType })
  id!: string;

  @Property({ type: 'string', length: 50 })
  name!: string;

  @Property({ type: 'string', length: 255, nullable: true })
  description?: string;

  @Property({ type: 'string', length: 255, nullable: true })
  icon?: string;

  @Property({ type: 'int', default: 0 })
  sort: number = 0;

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

  @OneToMany(() => Article, (article) => article.category)
  articles = new Collection<Article>(this);
}
