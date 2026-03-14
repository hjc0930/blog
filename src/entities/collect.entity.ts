import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Unique,
  Index,
} from 'typeorm';

@Entity('collect')
@Unique('UQ_COLLECT', ['userId', 'articleId'])
@Index('IDX_COLLECT_USER_ID', ['userId'])
@Index('IDX_COLLECT_ARTICLE_ID', ['articleId'])
export class Collect {
  @PrimaryGeneratedColumn('increment', { type: 'bigint' })
  id: string;

  @Column({ type: 'bigint' })
  userId: string;

  @Column({ type: 'bigint' })
  articleId: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  folderName: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  remark: string;

  @CreateDateColumn({ type: 'datetime' })
  createTime: Date;

  @UpdateDateColumn({ type: 'datetime' })
  updateTime: Date;

  @Column({ type: 'smallint', default: 0 })
  isDeleted: number;
}
