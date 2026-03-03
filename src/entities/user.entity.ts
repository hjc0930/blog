import {
  Entity,
  PrimaryKey,
  Property,
  OneToMany,
  Collection,
  Filter,
  BigIntType,
  DateTimeType,
  OptionalProps,
} from '@mikro-orm/core';
import { Article } from './article.entity';

@Entity({ tableName: 'user' })
@Filter({ name: 'softDelete', cond: { isDeleted: 0 } })
export class User {
  [OptionalProps]?: 'createTime' | 'updateTime' | 'isDeleted' | 'gender';

  @PrimaryKey({ type: BigIntType })
  id!: string;

  @Property({ type: 'string', length: 50, unique: true })
  username!: string;

  @Property({ type: 'string', length: 255 })
  password!: string;

  @Property({ type: 'string', length: 50, nullable: true })
  nickname?: string;

  @Property({ type: 'string', length: 100, unique: true, nullable: true })
  email?: string;

  @Property({ type: 'string', length: 20, nullable: true })
  phone?: string;

  @Property({ type: 'string', length: 255, nullable: true })
  avatar?: string;

  @Property({ type: 'smallint', default: 0 })
  gender: number = 0;

  @Property({ type: Date, nullable: true })
  birthday?: Date;

  @Property({ type: 'string', length: 500, nullable: true })
  introduction?: string;

  @Property({ type: 'string', length: 255, nullable: true })
  website?: string;

  @Property({ type: 'string', length: 100, nullable: true })
  location?: string;

  @Property({ type: 'smallint', default: 1 })
  status: number = 1;

  @Property({ type: 'string', length: 20, default: 'USER' })
  role: string = 'USER';

  @Property({ type: DateTimeType, nullable: true })
  lastLoginTime?: Date;

  @Property({ type: 'string', length: 50, nullable: true })
  lastLoginIp?: string;

  @Property({ type: DateTimeType, onCreate: () => new Date() })
  createTime: Date = new Date();

  @Property({ type: DateTimeType, onUpdate: () => new Date() })
  updateTime: Date = new Date();

  @Property({ type: 'smallint', default: 0 })
  isDeleted: number = 0;

  @OneToMany(() => Article, (article) => article.author)
  articles = new Collection<Article>(this);
}
