import { parseAsString, useQueryState } from 'nuqs';

/**
 * Custom hook for managing search query parameter in URL
 * @returns Tuple of [searchValue, setSearchValue]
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
