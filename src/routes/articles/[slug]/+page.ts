import { error } from '@sveltejs/kit';
import { ARTICLES_PLAN } from '$lib/data/articles-plan';
import { ARTICLES_CONTENT } from '$lib/data/articles-content';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => {
  return ARTICLES_PLAN.filter((a) => a.tier === 'phase1_core').map((a) => ({ slug: a.slug }));
};

export const load: PageLoad = ({ params }) => {
  const plan = ARTICLES_PLAN.find((a) => a.slug === params.slug && a.tier === 'phase1_core');
  const content = ARTICLES_CONTENT[params.slug];
  if (!plan || !content) {
    throw error(404, `未找到专栏文章：${params.slug}`);
  }
  return { plan, content };
};
