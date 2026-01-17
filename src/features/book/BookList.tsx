import { useState, useCallback, memo } from "react";
import { Book } from "./types";
import { ReactComponent as ArrowDownIcon } from "../../shared/assets/icons/arrow-down.svg";
import BookThumbnail from "./BookThumbnail";
import BuyButton from "./BuyButton";
import LikeButton from "../like/LikeButton";

interface BookItemProps {
  book: Book;
  index: number;
  isExpanded: boolean;
  onToggle: (index: number) => void;
}

const BookItem = memo(({ book, index, isExpanded, onToggle }: BookItemProps) => (
  <div className="border-b border-gray-border">
    {/* 기본 row - 펼쳐지면 숨김 */}
    {!isExpanded && (
      <div className="flex items-center py-[16px] pl-[40px]">
        {/* 책 이미지 */}
        <BookThumbnail
          thumbnail={book.thumbnail}
          title={book.title}
          className="w-[48px] h-[68px] mr-[16px]"
        />

        {/* 책 정보 */}
        <div className="flex-1 flex items-center mr-[24px] min-w-0">
          <span className="title3 text-custom-primary shrink-0 truncate max-w-[60%]">
            {book.title}
          </span>
          <span className="body2 text-custom-secondary ml-[8px] truncate">
            {book.authors.join(", ")}
          </span>
        </div>

        {/* 가격 */}
        <span className="title3 text-custom-primary mr-[24px]">
          {(book.sale_price > 0 ? book.sale_price : book.price).toLocaleString()}원
        </span>

        {/* 버튼 영역 */}
        <div className="flex items-center gap-[10px]">
          {/* 구매하기 버튼 */}
          <BuyButton url={book.url} className="min-w-[115px] h-[40px] px-[20px]" />

          {/* 상세보기 버튼 */}
          <button
            type="button"
            aria-label={`${book.title} 상세보기 펼치기`}
            aria-expanded={isExpanded}
            className="min-w-[115px] h-[40px] px-[12px] bg-light-gray rounded-[8px] caption text-custom-secondary flex items-center justify-center gap-[4px]"
            onClick={() => onToggle(index)}
          >
            상세보기
            <ArrowDownIcon className="w-[14px] h-[8px]" />
          </button>
        </div>
      </div>
    )}

    {/* 상세보기 펼침 영역 - 3열 구조 */}
    {isExpanded && (
      <div className="flex py-[24px] gap-[50px] pl-[50px]">
        {/* 1열: 썸네일*/}
        <div className="relative w-[210px] h-[280px] flex-shrink-0">
          <BookThumbnail thumbnail={book.thumbnail} title={book.title} className="w-full h-full" />
          <LikeButton book={book} className="absolute top-[10px] right-[10px]" />
        </div>

        {/* 2열: 책 소개  */}
        <div className="w-[360px] flex-shrink-0">
          <div className="flex flex-wrap items-baseline gap-y-[4px]">
            <span className="title3 text-custom-primary mr-[8px] leading-[28px]">{book.title}</span>
            <span className="body2 text-custom-secondary leading-[24px]">
              {book.authors.join(", ")}
            </span>
          </div>

          <div className="mt-[16px]">
            <p className="detail-header text-custom-primary">책 소개</p>
            <p className="detail-desc text-custom-primary mt-[8px]">
              {book.contents || "책 소개가 없습니다."}
            </p>
          </div>
        </div>

        {/* 3열: 가격/버튼  */}
        <div className="flex-1 flex flex-col items-end">
          <button
            type="button"
            aria-label={`${book.title} 상세보기 접기`}
            aria-expanded={isExpanded}
            className="h-[40px] px-[12px] bg-light-gray rounded-[8px] caption text-custom-secondary flex items-center gap-[4px]"
            onClick={() => onToggle(index)}
          >
            상세보기
            <ArrowDownIcon className="w-[14px] h-[8px] rotate-180" />
          </button>

          {/* 가격 정보 */}
          <div className="mt-auto flex flex-col items-end">
            {book.sale_price > 0 && book.sale_price !== book.price && (
              <>
                <div className="flex items-center gap-[8px]">
                  <span className="detail-label text-custom-subtitle">원가</span>
                  <span className="detail-price text-custom-primary line-through">
                    {book.price.toLocaleString()}원
                  </span>
                </div>
                <div className="flex items-center gap-[8px]">
                  <span className="detail-label text-custom-subtitle">할인가</span>
                  <span className="detail-price-sale text-custom-primary">
                    {book.sale_price.toLocaleString()}원
                  </span>
                </div>
              </>
            )}

            {/* 구매하기 버튼 */}
            <BuyButton url={book.url} className="w-[240px] h-[48px] mt-[16px]" />
          </div>
        </div>
      </div>
    )}
  </div>
));

BookItem.displayName = "BookItem";

interface BookListProps {
  books: Book[];
}

const BookList = ({ books }: BookListProps) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggleDetail = useCallback((index: number) => {
    setExpandedIndex((prev) => (prev === index ? null : index));
  }, []);

  return (
    <div className="mt-[16px]">
      {books.map((book, index) => (
        <BookItem
          key={book.isbn || index}
          book={book}
          index={index}
          isExpanded={expandedIndex === index}
          onToggle={toggleDetail}
        />
      ))}
    </div>
  );
};

export default memo(BookList);
