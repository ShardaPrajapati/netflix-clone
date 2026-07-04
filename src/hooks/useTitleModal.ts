import { useCallback, useState } from 'react';
import type { Title } from '@/types';

export function useTitleModal() {
  const [activeTitle, setActiveTitle] = useState<Title | null>(null);

  const openDetails = useCallback((title: Title) => setActiveTitle(title), []);
  const closeDetails = useCallback(() => setActiveTitle(null), []);

  return { activeTitle, openDetails, closeDetails };
}
