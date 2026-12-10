import { error } from '@sveltejs/kit';
import { getProviderBySlug, PROVIDERS } from '$lib/data/providers';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => {
  return PROVIDERS.map((p) => ({ slug: p.slug }));
};

export const load: PageLoad = ({ params }) => {
  const provider = getProviderBySlug(params.slug);
  if (!provider) {
    throw error(404, `未找到资料介绍页：${params.slug}`);
  }
  return { provider };
};
