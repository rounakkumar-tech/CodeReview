
const ScoreSquare = ({ score }) => {
  let size = 120;
  let radius = 12;

  // Ensure score is a finite number between 0 and 100
  const raw = Number(score);
  const numericScore = Number.isFinite(raw) ? Math.max(0, Math.min(100, raw)) : 0;

  let perimeter = 4 * (size - 20);
  let progress = (numericScore / 100) * perimeter;

  return (
    <div className="relative w-[120px] h-[120px]">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className=" -rotate-90"
      >
        {/* Background */}
        <rect
          x="10"
          y="10"
          width={size - 20}
          height={size - 20}
          rx={radius}
          fill="none"
          stroke="#1f1f2e"
          strokeWidth="10"
          
        />

         <rect
          x="10"
          y="10"
          width={size - 20}
          height={size - 20}
          rx={radius}
          fill="none"
          stroke="#6366F1"
          strokeWidth="10"
          strokeLinecap="round"
          pathLength={perimeter}
          strokeDasharray={perimeter}
            strokeDashoffset={perimeter - progress}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-5xl font-bold text-[#6366F1]">
          {score}
          </span>
        <span className="text-sm text-gray-400">/100</span>
      </div>
    </div>
  );
};

export default ScoreSquare;
