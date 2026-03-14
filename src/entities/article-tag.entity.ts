import {
  Entity,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  ManyToOne,
  Unique,
  Index,
} from 'typeorm';
import { Article } from './article.entity';
import { Tag } from './tag.entity';

@Entity('article_tag')
@Unique('UQ_ARTICLE_TAG', ['article', 'tag'])
@Index('IDX_ARTICLE_TAG_ARTICLE', ['article'])
@Index('IDX_ARTICLE_TAG_TAG', ['tag'])
export class ArticleTag {
  @PrimaryGeneratedColumn('increment', { type: 'bigint' })
  id: string;

  @ManyToOne(() => Article, { onDelete: 'CASCADE' })
  article: Article;

  @ManyToOne(() => Tag, { onDelete: 'CASCADE' })
  tag: Tag;

  @CreateDateColumn({ type: 'datetime' })
  createTime: Date;
}
