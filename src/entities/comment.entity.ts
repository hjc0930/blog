import {
  Entity,
  PrimaryKey,
  Property,
  Filter,
  BigIntType,
  DateTimeType,
  Index,
} from '@mikro-orm/core';

@Entity({ tableName: 'comment' })
@Filter({ name: 'softDelete', cond: { isDeleted: 0 } })
@Index({ properties: ['articleId'] })
@Index({ properties: ['userId'] })
@Index({ properties: ['parentId'] })
export class Comment {
  @PrimaryKey({ type: BigIntType })
  id!: string;

  @Property({ type: BigIntType })
  articleId!: string;

  @Property({ type: BigIntType })
  userId!: string;

  @Property({ type: BigIntType, nullable: true })
  parentId?: string;

  @Property({ type: BigIntType, nullable: true })
  replyToUserId?: string;

  @Property({ type: 'string', length: 1000 })
  content!: string;

  @Property({ type: 'int', default: 0 })
  likeCount: number = 0;

  @Property({ type: 'smallint', default: 0 })
  status: number = 0;

  @Property({ type: 'string', length: 50, nullable: true })
  ipAddress?: string;

  @Property({ type: 'string', length: 500, nullable: true })
  userAgent?: string;

  @Property({ type: DateTimeType, onCreate: () => new Date() })
  createTime: Date = new Date();

  @Property({ type: DateTimeType, onUpdate: () => new Date() })
  updateTime: Date = new Date();

  @Property({ type: 'smallint', default: 0 })
  isDeleted: number = 0;
}
