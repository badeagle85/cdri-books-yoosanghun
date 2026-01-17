import { useState, useCallback } from "react";
import BookList from "features/book/BookList";
import { useLikedBooks } from "features/like/useLikedBooks";
import { useInfiniteScroll } from "shared/hooks/useInfiniteScroll";
import EmptyState from "shared/components/EmptyState";
import { ITEMS_PER_PAGE } from "shared/constants/common";

const LikesPage = () => {
  const { likedBooks } = useLikedBooks();
  const [displayCount, setDisplayCount] = useState(ITEMS_PER_PAGE);

  // 표시할 책 목록 (최신순)
  const reversedBooks = [...likedBooks].reverse();
  const displayedBooks = reversedBooks.slice(0, displayCount);
  const hasMore = displayCount < likedBooks.length;

  const loadMore = useCallback(() => {
    setDisplayCount((prev) => prev + ITEMS_PER_PAGE);
  }, []);

  // 무한스크롤
  const { ref: loadMoreRef } = useInfiniteScroll({
    hasMore,
    onLoadMore: loadMore,
    skipInitialLoad: true,
  });

  return (
    <div className="py-[50px]">
      {/* 타이틀 */}
      <h2 className="title2 text-custom-primary mb-[16px]">내가 찜한 책</h2>

      {/* 찜한 책 수 */}
      <p className="caption2 text-custom-primary flex gap-[16px]">
        <span>찜한 책</span>
        <span>
          총 <span className="text-primary">{likedBooks.length.toLocaleString()}</span>건
        </span>
      </p>

      {/* 찜한 책 없음 */}
      {likedBooks.length === 0 && <EmptyState message="찜한 책 없음" />}

      {/* 찜한 책 목록 */}
      {likedBooks.length > 0 && (
        <>
          <BookList books={displayedBooks} />

          {/* 무한스크롤 트리거 */}
          {hasMore && (
            <div ref={loadMoreRef} className="py-[20px] flex justify-center">
              <p className="text-custom-subtitle" role="status" aria-live="polite">
                더 불러오는 중...
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default LikesPage;
