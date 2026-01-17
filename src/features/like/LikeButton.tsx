import { ReactComponent as LikeLineIcon } from "../../shared/assets/icons/like-line.svg";
import { ReactComponent as LikeFillIcon } from "../../shared/assets/icons/like-fill.svg";
import { useLikedBooks } from "./useLikedBooks";
import { Book } from "../book/types";

interface LikeButtonProps {
  book: Book;
  className?: string;
}

const LikeButton = ({ book, className = "" }: LikeButtonProps) => {
  const { toggleLike, isLiked } = useLikedBooks();
  const liked = isLiked(book.isbn);

  return (
    <button
      type="button"
      aria-label={liked ? `${book.title} 찜하기 취소` : `${book.title} 찜하기`}
      aria-pressed={liked}
      className={className}
      onClick={() => toggleLike(book)}
    >
      {liked ? (
        <LikeFillIcon className="w-[24px] h-[24px]" />
      ) : (
        <LikeLineIcon className="w-[24px] h-[24px]" />
      )}
    </button>
  );
};

export default LikeButton;
