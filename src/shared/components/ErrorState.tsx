interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
  retryLabel?: string;
}

const ErrorState = ({
  message = "오류가 발생했습니다.",
  onRetry,
  retryLabel = "다시 시도",
}: ErrorStateProps) => {
  return (
    <div className="flex flex-col justify-center items-center py-[80px] gap-[16px]" role="alert">
      <p className="text-red caption">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="px-[20px] py-[10px] bg-primary text-white rounded-[8px] caption hover:bg-opacity-90"
        >
          {retryLabel}
        </button>
      )}
    </div>
  );
};

export default ErrorState;
