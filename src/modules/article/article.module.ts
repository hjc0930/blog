import { Module } from '@nestjs/common';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { Article, Category, Tag, ArticleTag } from '../../entities';
import { ArticleController } from './article.controller';
import { ArticleService } from './article.service';

@Module({
  imports: [MikroOrmModule.forFeature([Article, Category, Tag, ArticleTag])],
  controllers: [ArticleController],
  providers: [ArticleService],
  exports: [ArticleService],
})
export class ArticleModule {}
