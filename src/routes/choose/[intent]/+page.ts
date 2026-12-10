import { error } from '@sveltejs/kit';
import {
  CHOOSE_INTENTS,
  getIntentBySlug,
  getMatchedProvidersForIntent
} from '$lib/data/choose-intents';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => {
  return CHOOSE_INTENTS.map((item) => ({ intent: item.slug }));
};

export const load: PageLoad = ({ params }) => {
  const spec = getIntentBySlug(params.intent);
  if (!spec) {
    throw error(404, `未找到选购场景：${params.intent}`);
  }
  const candidates = getMatchedProvidersForIntent(spec);
  return { spec, candidates };
};
