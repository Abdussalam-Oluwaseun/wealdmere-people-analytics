import { createContext, useContext } from 'react';

import type { Headlines } from '@/queries/summary';

export const HeadlinesContext = createContext<Headlines | null>(null);

export function useHeadlines(): Headlines {
  const headlines = useContext(HeadlinesContext);
  if (!headlines) throw new Error('useHeadlines needs loaded headlines.');
  return headlines;
}
