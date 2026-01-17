import { useEffect, useRef } from "react";
import { useInView } from "react-intersection-observer";

interface UseInfiniteScrollOptions {
  hasMore: boolean;
  isLoading?: boolean;
  onLoadMore: () => void;
  threshold?: number;
  skipInitialLoad?: boolean;
}

export const useInfiniteScroll = ({
  hasMore,
  isLoading = false,
  onLoadMore,
  threshold = 0,
  skipInitialLoad = false,
}: UseInfiniteScrollOptions) => {
  const { ref, inView } = useInView({ threshold });
  const isInitialMount = useRef(skipInitialLoad);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    if (inView && hasMore && !isLoading) {
      onLoadMore();
    }
  }, [inView, hasMore, isLoading, onLoadMore]);

  return { ref, inView };
};
