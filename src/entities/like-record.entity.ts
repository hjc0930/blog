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

@Entity({ tableName: 'like_record' })
@Unique({ properties: ['userId', 'targetId', 'targetType'] })
@Index({ properties: ['targetId'] })
export class LikeRecord {
  @PrimaryKey({ type: BigIntType })
  id!: string;

  @Property({ type: BigIntType })
  userId!: string;

  @Property({ type: BigIntType })
  targetId!: string;

  @Property({ type: 'smallint' })
  targetType!: number;

  @Property({ type: 'smallint', default: 1 })
  status: number = 1;

  @Property({ type: DateTimeType, onCreate: () => new Date() })
  createTime: Date = new Date();

  @Property({ type: DateTimeType, onUpdate: () => new Date() })
  updateTime: Date = new Date();
}
