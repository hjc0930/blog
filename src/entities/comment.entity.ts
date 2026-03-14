import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

@Entity('comment')
@Index('IDX_COMMENT_ARTICLE_ID', ['articleId'])
@Index('IDX_COMMENT_USER_ID', ['userId'])
@Index('IDX_COMMENT_PARENT_ID', ['parentId'])
export class Comment {
  @PrimaryGeneratedColumn('increment', { type: 'bigint' })
  id: string;

  @Column({ type: 'bigint' })
  articleId: string;

  @Column({ type: 'bigint' })
  userId: string;

  @Column({ type: 'bigint', nullable: true })
  parentId: string;

  @Column({ type: 'bigint', nullable: true })
  replyToUserId: string;

  @Column({ type: 'varchar', length: 1000 })
  content: string;

  @Column({ type: 'int', default: 0 })
  likeCount: number;

  @Column({ type: 'smallint', default: 0 })
  status: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  ipAddress: string;

  @Column({ type: 'varchar', length: 500, nullable: true })
  userAgent: string;

  @CreateDateColumn({ type: 'datetime' })
  createTime: Date;

  @UpdateDateColumn({ type: 'datetime' })
  updateTime: Date;

  @Column({ type: 'smallint', default: 0 })
  isDeleted: number;
}
