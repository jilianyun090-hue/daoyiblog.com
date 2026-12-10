import { error } from '@sveltejs/kit';
import { NETWORK_TOPICS } from '$lib/data/network-topics';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => {
  return NETWORK_TOPICS.map((t) => ({ slug: t.slug }));
};

export const load: PageLoad = ({ params }) => {
  const topic = NETWORK_TOPICS.find((t) => t.slug === params.slug);
  if (!topic) {
    throw error(404, `未找到线路技术专题：${params.slug}`);
  }
  return { topic };
};
