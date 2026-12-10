import { error } from '@sveltejs/kit';
import { CLIENT_GUIDES } from '$lib/data/clients';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => {
  return CLIENT_GUIDES.map((c) => ({ slug: c.slug }));
};

export const load: PageLoad = ({ params }) => {
  const client = CLIENT_GUIDES.find((c) => c.slug === params.slug);
  if (!client) {
    throw error(404, `未找到客户端指南：${params.slug}`);
  }
  return { client };
};
