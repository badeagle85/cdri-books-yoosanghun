import { useState, useEffect, useCallback } from "react";
import { useToast } from "../../shared/context/ToastContext";
import { Book } from "../book/types";
import { LIKED_BOOKS_KEY } from "../../shared/constants/common";

interface UseLikedBooksOptions {
  addMessage?: string;
  removeMessage?: string;
}

const DEFAULT_OPTIONS: UseLikedBooksOptions = {
  addMessage: "찜 목록에 추가되었습니다",
  removeMessage: "찜 목록에서 삭제되었습니다",
};

export const useLikedBooks = (options?: UseLikedBooksOptions) => {
  const { addMessage, removeMessage } = { ...DEFAULT_OPTIONS, ...options };
  const [likedBooks, setLikedBooks] = useState<Book[]>([]);
  const { showToast } = useToast();

  // localStorage에서 불러오기
  useEffect(() => {
    const saved = localStorage.getItem(LIKED_BOOKS_KEY);
    if (saved) {
      setLikedBooks(JSON.parse(saved));
    }
  }, []);

  // localStorage에 저장
  const saveLikedBooks = (books: Book[]) => {
    localStorage.setItem(LIKED_BOOKS_KEY, JSON.stringify(books));
  };

  // 찜하기 토글
  const toggleLike = useCallback(
    (book: Book) => {
      const isCurrentlyLiked = likedBooks.some((b) => b.isbn === book.isbn);

      const newBooks = isCurrentlyLiked
        ? likedBooks.filter((b) => b.isbn !== book.isbn)
        : [...likedBooks, book];

      setLikedBooks(newBooks);
      saveLikedBooks(newBooks);

      if (isCurrentlyLiked) {
        showToast(removeMessage!);
      } else {
        showToast(addMessage!);
      }
    },
    [likedBooks, showToast, addMessage, removeMessage]
  );

  // 찜 여부 확인
  const isLiked = useCallback(
    (isbn: string) => {
      return likedBooks.some((book) => book.isbn === isbn);
    },
    [likedBooks]
  );

  return {
    likedBooks,
    toggleLike,
    isLiked,
  };
};
