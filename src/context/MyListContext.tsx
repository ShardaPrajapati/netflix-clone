import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

interface MyListContextValue {
  titleIds: Set<string>;
  toggle: (titleId: string) => void;
  isSaved: (titleId: string) => boolean;
}

const MyListContext = createContext<MyListContextValue | null>(null);

export function MyListProvider({ children }: { children: ReactNode }) {
  const [titleIds, setTitleIds] = useState<Set<string>>(new Set());

  const toggle = useCallback((titleId: string) => {
    setTitleIds((prev) => {
      const next = new Set(prev);
      if (next.has(titleId)) {
        next.delete(titleId);
      } else {
        next.add(titleId);
      }
      return next;
    });
  }, []);

  const isSaved = useCallback((titleId: string) => titleIds.has(titleId), [titleIds]);

  const value = useMemo(() => ({ titleIds, toggle, isSaved }), [titleIds, toggle, isSaved]);

  return <MyListContext.Provider value={value}>{children}</MyListContext.Provider>;
}

export function useMyList(): MyListContextValue {
  const ctx = useContext(MyListContext);
  if (!ctx) throw new Error('useMyList must be used within a MyListProvider');
  return ctx;
}
