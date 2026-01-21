import { parseAsString, useQueryState } from 'nuqs';

/**
 * Custom hook for managing search query parameter
 * 
 * Provides a convenient interface for reading and updating the 'search' query
 * parameter in the URL. Changes to this parameter are reflected in the URL
 * without page reload.
 * 
 * @returns A tuple containing [searchValue, setSearchValue] for managing search state
 * 
 * @example
 * const [search, setSearch] = useSearchParam();
 * 
 * return (
 *   <input
 *     value={search}
 *     onChange={(e) => setSearch(e.target.value)}
 *     placeholder="Search documents..."
 *   />
 * );
 */
export const useSearchParam = () => {
  return useQueryState('search', parseAsString.withDefault('').withOptions({ clearOnDefault: true }));
};

/**
 * Custom hook for managing page query parameter in URL
 * @returns Tuple of [pageValue, setPageValue]
 */
export const usePageParam = () => {
  return useQueryState('page', parseAsString.withDefault('1').withOptions({ clearOnDefault: true }));
};

/**
 * Custom hook for managing sort query parameter
 * 
 * @returns A tuple containing [sortValue, setSortValue]
 */
export const useSortParam = () => {
  return useQueryState(
    'sort',
    parseAsString.withDefault('date-desc').withOptions({ clearOnDefault: true }),
  );
};

/**
 * Custom hook for managing filter query parameters
 * 
 * @returns A tuple containing [filterValue, setFilterValue]
 */
export const useFilterParam = () => {
  return useQueryState(
    'filter',
    parseAsString.withDefault('').withOptions({ clearOnDefault: true }),
  );
};

/**
 * Custom hook for managing multiple query parameters
 * 
 * Provides a convenient interface for managing multiple URL query parameters
 * with proper type safety and defaults.
 * 
 * @param keys - Array of query parameter keys to manage
 * @returns Object with keys mapped to their query state values
 * 
 * @example
 * const params = useMultipleSearchParams(['search', 'category', 'sort']);
 * // params = { search: '', category: '', sort: '' }
 */
export const useMultipleSearchParams = (keys: string[]) => {
  const params: Record<string, [string, (value: string) => void]> = {};

  // eslint-disable-next-line react-hooks/rules-of-hooks
  for (const key of keys) {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    params[key] = useQueryState(
      key,
      parseAsString.withDefault('').withOptions({ clearOnDefault: true }),
    );
  }

  return params;
};
