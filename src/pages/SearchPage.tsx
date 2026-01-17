import { useState, useEffect, useRef } from "react";
import { ReactComponent as SearchIcon } from "shared/assets/icons/search.svg";
import { ReactComponent as CloseIcon } from "shared/assets/icons/close.svg";
import { useInfiniteBookSearch } from "features/search/useInfiniteBookSearch";
import { useInfiniteScroll } from "shared/hooks/useInfiniteScroll";
import DetailedSearchPopup, { SearchTargetOption } from "features/search/DetailedSearchPopup";
import LoadingState from "shared/components/LoadingState";
import ErrorState from "shared/components/ErrorState";
import EmptyState from "shared/components/EmptyState";
import BookList from "features/book/BookList";
import { SearchTarget } from "features/book/types";
import { ITEMS_PER_PAGE, SEARCH_HISTORY_KEY, MAX_HISTORY_COUNT } from "shared/constants/common";

const BOOK_SEARCH_TARGETS: SearchTargetOption<SearchTarget>[] = [
  { value: "title", label: "제목" },
  { value: "person", label: "저자명" },
  { value: "publisher", label: "출판사" },
];

const SearchPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [searchTarget, setSearchTarget] = useState<SearchTarget | undefined>(undefined);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // 카카오 도서 검색 API (무한스크롤)
  const {
    data,
    isLoading,
    isError,
    error,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    refetch,
  } = useInfiniteBookSearch({
    query: submittedQuery,
    size: ITEMS_PER_PAGE,
    target: searchTarget,
  });

  // 무한스크롤
  const { ref: loadMoreRef } = useInfiniteScroll({
    hasMore: !!hasNextPage,
    isLoading: isFetchingNextPage,
    onLoadMore: fetchNextPage,
  });

  // localStorage에서 검색 기록 불러오기
  useEffect(() => {
    const savedHistory = localStorage.getItem(SEARCH_HISTORY_KEY);
    if (savedHistory) {
      setSearchHistory(JSON.parse(savedHistory));
    }
  }, []);

  // 검색 기록 저장
  const saveSearchHistory = (query: string) => {
    if (!query.trim()) return;

    const newHistory = [query, ...searchHistory.filter((item) => item !== query)].slice(
      0,
      MAX_HISTORY_COUNT
    );

    setSearchHistory(newHistory);
    localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(newHistory));
  };

  // 검색 기록 삭제
  const removeHistoryItem = (index: number) => {
    const newHistory = searchHistory.filter((_, i) => i !== index);
    setSearchHistory(newHistory);
    localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(newHistory));
  };

  // 검색 실행 (일반 검색)
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    saveSearchHistory(searchQuery);
    setSubmittedQuery(searchQuery);
    setSearchTarget(undefined); // 일반 검색시 target 초기화
    setShowHistory(false);
  };

  // 상세 검색 실행
  const handleDetailedSearch = (target: SearchTarget, query: string) => {
    setSearchQuery(""); // 전체검색 입력창 초기화 (전체검색과 상세검색은 동시 진행 불가)
    setSubmittedQuery(query);
    setSearchTarget(target);
    saveSearchHistory(query);
  };

  // 검색 기록 클릭
  const handleHistoryClick = (query: string) => {
    setSearchQuery(query);
    saveSearchHistory(query);
    setSubmittedQuery(query);
    setSearchTarget(undefined); // 상세검색 조건 초기화
    setShowHistory(false);
  };

  // 외부 클릭 시 드롭다운 닫기
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setShowHistory(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // 모든 페이지의 책 데이터 합치기
  const books = data?.pages.flatMap((page) => page.documents) ?? [];
  const totalCount = data?.pages[0]?.meta.total_count ?? 0;

  return (
    <div className="py-[50px]">
      {/* 도서 검색 타이틀 */}
      <h2 className="title2 text-custom-primary mb-[16px]">도서 검색</h2>

      {/* 검색 영역 */}
      <form onSubmit={handleSearch} className="flex items-center gap-[16px]">
        {/* 검색 입력창 컨테이너 */}
        <div ref={searchContainerRef} className="relative">
          <div
            className={`w-[480px] h-[50px] flex items-center px-[20px] bg-light-gray ${
              showHistory && searchHistory.length > 0
                ? "rounded-t-[25px] rounded-b-none"
                : "rounded-[100px]"
            }`}
          >
            <SearchIcon className="w-[20px] h-[20px] mr-[10px]" />
            <input
              type="text"
              placeholder="검색어 입력"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setShowHistory(true)}
              aria-label="도서 검색어 입력"
              className="flex-1 outline-none bg-transparent caption text-custom-primary placeholder:text-custom-subtitle"
            />
          </div>

          {/* 검색 기록 드롭다운 */}
          {showHistory && searchHistory.length > 0 && (
            <div className="absolute w-[480px] bg-light-gray rounded-b-[25px] overflow-hidden z-10 pt-[5px]">
              {searchHistory.map((item, index) => (
                <div
                  key={index}
                  className="h-[50px] flex items-center justify-between px-[20px] cursor-pointer"
                >
                  <div className="w-[20px] mr-[10px]" />
                  <span
                    className="caption text-custom-subtitle flex-1"
                    onClick={() => handleHistoryClick(item)}
                  >
                    {item}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeHistoryItem(index);
                    }}
                    aria-label={`검색 기록 "${item}" 삭제`}
                    className="text-custom-subtitle hover:text-custom-primary"
                  >
                    <CloseIcon className="w-[24px] h-[24px]" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 상세검색 */}
        <DetailedSearchPopup targets={BOOK_SEARCH_TARGETS} onSearch={handleDetailedSearch} />
      </form>

      {/* 검색 결과 */}
      <p className="mt-[16px] caption2 text-custom-primary flex gap-[16px]">
        <span>도서 검색 결과</span>
        <span>
          총 <span className="text-primary">{totalCount.toLocaleString()}</span>건
        </span>
      </p>

      {/* 초기 로딩 */}
      {isLoading && <LoadingState message="검색 중..." />}

      {/* 에러 발생 */}
      {isError && (
        <ErrorState
          message={error instanceof Error ? error.message : "오류가 발생했습니다."}
          onRetry={refetch}
        />
      )}

      {/* 검색 결과 없음 */}
      {!isLoading && !isError && books.length === 0 && <EmptyState message="검색 결과 없음" />}

      {/* 검색 결과 목록 */}
      {!isLoading && !isError && books.length > 0 && (
        <>
          <BookList books={books} />

          {/* 무한스크롤 트리거 */}
          <div ref={loadMoreRef} className="py-[20px] flex justify-center">
            {isFetchingNextPage && (
              <p className="text-custom-subtitle" role="status" aria-live="polite">
                더 불러오는 중...
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default SearchPage;
