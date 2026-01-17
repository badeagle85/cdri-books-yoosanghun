import { memo } from "react";

interface BookThumbnailProps {
  thumbnail?: string;
  title: string;
  className?: string;
}

const BookThumbnail = memo(({ thumbnail, title, className = "" }: BookThumbnailProps) => {
  if (thumbnail) {
    return (
      <img src={thumbnail} alt={title} loading="lazy" className={`object-cover ${className}`} />
    );
  }

  return (
    <div className={`bg-gray flex items-center justify-center ${className}`}>
      <span className="small text-custom-subtitle text-center">이미지 없음</span>
    </div>
  );
});

BookThumbnail.displayName = "BookThumbnail";

export default BookThumbnail;
