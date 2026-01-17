interface LoadingStateProps {
  message?: string;
}

const LoadingState = ({ message = "로딩 중..." }: LoadingStateProps) => {
  return (
    <div className="flex justify-center items-center py-[80px]" role="status" aria-live="polite">
      <p className="text-custom-subtitle">{message}</p>
    </div>
  );
};

export default LoadingState;
