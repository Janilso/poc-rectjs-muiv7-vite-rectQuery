import { Query, QueryCache, type QueryKey } from '@tanstack/react-query';

export const queryCache = new QueryCache();

export function useCache<TData>(key: string) {
  const queryKey: QueryKey = [key, 1];
  return queryCache.find<unknown, Error, TData>({ queryKey }) as
    | Query<TData>
    | undefined;
}
