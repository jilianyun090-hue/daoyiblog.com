import { error } from '@sveltejs/kit';
import { ANSWER_TOPICS } from '$lib/data/answer-topics';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => {
  return ANSWER_TOPICS.map((t) => ({ topic: t.slug }));
};

export const load: PageLoad = ({ params }) => {
  const meta = ANSWER_TOPICS.find((t) => t.slug === params.topic);
  if (!meta) {
    throw error(404, `未找到问答主题：${params.topic}`);
  }
  return { meta };
};
