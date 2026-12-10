import { error } from '@sveltejs/kit';
import {
  WORLD_CATEGORY_META,
  WORLD_RESOURCES,
  type WorldCategory
} from '$lib/data/world';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => {
  return (['ai', 'sites', 'apps', 'tools'] as WorldCategory[]).map((category) => ({ category }));
};

export const load: PageLoad = ({ params }) => {
  const cat = params.category as WorldCategory;
  const meta = WORLD_CATEGORY_META[cat];
  if (!meta) {
    throw error(404, `未找到资源目录分类：${params.category}`);
  }
  const items = WORLD_RESOURCES.filter((item) => item.category === cat);
  return { meta, items };
};
