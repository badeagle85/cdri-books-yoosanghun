import { useInfiniteQuery } from "@tanstack/react-query";
import { searchBooks } from "../book/bookApi";
import { queryKeys } from "../book/queryKeys";
import { SearchTarget } from "../book/types";

interface UseInfiniteBookSearchParams {
  query: string;
  size?: number;
  target?: SearchTarget;
}

export const useInfiniteBookSearch = ({
  query,
  size = 10,
  target,
}: UseInfiniteBookSearchParams) => {
  return useInfiniteQuery({
    queryKey: queryKeys.books.search({ query, size, target }),
    queryFn: ({ pageParam = 1 }) => searchBooks({ query, size, page: pageParam, target }),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      if (lastPage.meta.is_end) return undefined;
      return allPages.length + 1;
    },
    enabled: !!query,
  });
};
