import noDataImage from "../assets/icons/no-data.svg";

interface EmptyStateProps {
  message?: string;
}

const EmptyState = ({ message = "데이터 없음" }: EmptyStateProps) => {
  return (
    <div className="flex justify-center items-center py-[80px]">
      <img src={noDataImage} alt={message} />
    </div>
  );
};

export default EmptyState;
