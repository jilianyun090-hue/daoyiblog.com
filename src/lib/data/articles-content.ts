// DAOYIBLOG (NEXUS GUIDE V4.1) 首期核心发布文章正文汇总入口
// 严格覆盖全部 25 篇 phase1_core 深度专栏（每篇约 4,800–5,600 字，含正文锚文本内链与目录导航）

import type { Phase1ArticleContent } from './article-types';
import { BATCH_1_ARTICLES } from './articles-parts/batch-1';
import { BATCH_2_ARTICLES } from './articles-parts/batch-2';
import { BATCH_3_ARTICLES } from './articles-parts/batch-3';
import { BATCH_4_ARTICLES } from './articles-parts/batch-4';
import { BATCH_5_ARTICLES } from './articles-parts/batch-5';

export type {
  ArticleFactRow,
  ArticleRelatedLink,
  ArticleSection,
  ArticleSourceRef,
  Phase1ArticleContent
} from './article-types';

export const PHASE1_ARTICLES_CONTENT: Record<string, Phase1ArticleContent> = {
  ...BATCH_1_ARTICLES,
  ...BATCH_2_ARTICLES,
  ...BATCH_3_ARTICLES,
  ...BATCH_4_ARTICLES,
  ...BATCH_5_ARTICLES
};

export const ARTICLES_CONTENT = PHASE1_ARTICLES_CONTENT;

export const PHASE1_ARTICLE_SLUGS = Object.keys(PHASE1_ARTICLES_CONTENT);

export function getArticleContentBySlug(slug: string): Phase1ArticleContent | null {
  return PHASE1_ARTICLES_CONTENT[slug] ?? null;
}
