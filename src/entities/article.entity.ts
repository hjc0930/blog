import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  Index,
} from 'typeorm';
import { User } from './user.entity';
import { Category } from './category.entity';
import { ArticleTag } from './article-tag.entity';

@Entity('article')
@Index('IDX_ARTICLE_CATEGORY', ['category'])
@Index('IDX_ARTICLE_AUTHOR', ['author'])
@Index('IDX_ARTICLE_STATUS', ['status'])
@Index('IDX_ARTICLE_IS_TOP', ['isTop'])
@Index('IDX_ARTICLE_IS_FEATURED', ['isFeatured'])
export class Article {
  @PrimaryGeneratedColumn('increment', { type: 'bigint' })
  id: string;

  @Column({ type: 'varchar', length: 200 })
  title: string;

  @Column({ type: 'varchar', length: 500, nullable: true })
  summary: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  coverImage: string | null;

  @Column({ type: 'text', nullable: true })
  content: string | null;

  @Column({ type: 'text', nullable: true })
  contentHtml: string | null;

  @ManyToOne(() => Category)
  category: Category;

  @ManyToOne(() => User)
  author: User;

  @Column({ type: 'int', default: 0 })
  viewCount: number;

  @Column({ type: 'int', default: 0 })
  likeCount: number;

  @Column({ type: 'int', default: 0 })
  commentCount: number;

  @Column({ type: 'int', default: 0 })
  collectCount: number;

  @Column({ type: 'smallint', default: 0 })
  isTop: number;

  @Column({ type: 'smallint', default: 0 })
  isFeatured: number;

  @Column({ type: 'smallint', default: 1 })
  isOriginal: number;

  @Column({ type: 'varchar', length: 255, nullable: true })
  sourceUrl: string | null;

  @Column({ type: 'smallint', default: 0 })
  status: number;

  @Column({ type: 'datetime', nullable: true })
  publishTime: Date | null;

  @CreateDateColumn({ type: 'datetime' })
  createTime: Date;

  @UpdateDateColumn({ type: 'datetime' })
  updateTime: Date;

  @Column({ type: 'smallint', default: 0 })
  isDeleted: number;

  @OneToMany(() => ArticleTag, (articleTag) => articleTag.article)
  tags: ArticleTag[];
}
