import type { DeepGuideEntry } from './answer-topics-deep';
import { CLIENTS_DEEP_A } from './clients-deep-a';
import { CLIENTS_DEEP_B } from './clients-deep-b';

export const CLIENTS_DEEP: Record<string, DeepGuideEntry> = {
  ...CLIENTS_DEEP_A,
  ...CLIENTS_DEEP_B
};
