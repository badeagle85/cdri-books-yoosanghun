interface BuyButtonProps {
  url: string;
  label?: string;
  className?: string;
}

const BuyButton = ({ url, label = "구매하기", className = "" }: BuyButtonProps) => {
  return (
    <button
      type="button"
      aria-label={`${label} (새 창에서 열림)`}
      className={`bg-primary rounded-[8px] caption text-white ${className}`}
      onClick={() => window.open(url, "_blank", "noopener,noreferrer")}
    >
      {label}
    </button>
  );
};

export default BuyButton;
