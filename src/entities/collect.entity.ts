import {
  Entity,
  PrimaryKey,
  Property,
  Filter,
  BigIntType,
  DateTimeType,
  Unique,
  Index,
} from '@mikro-orm/core';

@Entity({ tableName: 'collect' })
@Unique({ properties: ['userId', 'articleId'] })
@Index({ properties: ['userId'] })
@Index({ properties: ['articleId'] })
export class Collect {
  @PrimaryKey({ type: BigIntType })
  id!: string;

  @Property({ type: BigIntType })
  userId!: string;

  @Property({ type: BigIntType })
  articleId!: string;

  @Property({ type: 'string', length: 50, nullable: true })
  folderName?: string;

  @Property({ type: 'string', length: 255, nullable: true })
  remark?: string;

  @Property({ type: DateTimeType, onCreate: () => new Date() })
  createTime: Date = new Date();

  @Property({ type: DateTimeType, onUpdate: () => new Date() })
  updateTime: Date = new Date();

  @Property({ type: 'smallint', default: 0 })
  isDeleted: number = 0;
}
