export default function ReadMore({ visibleCount, totalCount, onLoadMore }) {
  if (visibleCount >= totalCount) return null;
  // LOAD MORE 함수

  return (
    <div className="flex justify-center mt-10">
      <button
        onClick={onLoadMore}
        className="flex items-center space-x-3 px-10 py-3 border-2 border-[#3382c8] text-[#3382c8] font-bold rounded hover:text-[#203864] hover:border-[#203864]"
      >
        <span>LOAD MORE</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="w-5 h-5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m19.5 8.25-7.5 7.5-7.5-7.5"
          />
        </svg>
      </button>
    </div>
  );
}
