import { useEffect, useState } from "react";

export default function AnimatedScore({ score = 85 }) {
  const radius = 56;
  const circumference = 2 * Math.PI * radius;

  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let start = 0;
    const timer = setInterval(() => {
      start += 1;
      setProgress(start);
      if (start >= score) clearInterval(timer);
    }, 15);

    return () => clearInterval(timer);
  }, [score]);

  const offset =
    circumference - (progress / 100) * circumference;

  return (
    <div className="relative w-28 h-28 md:w-36 md:h-36 xl:w-[170px] xl:h-[170px]">
      <svg
        className="w-full h-full -rotate-90"
        viewBox="0 0 140 140"
      >
        <circle
          cx="70"
          cy="70"
          r={radius}
          stroke="#1b2b4a"
          strokeWidth="10.5"
          fill="none"
        />

        <circle
          cx="70"
          cy="70"
          r={radius}
          stroke="#30cf75"
          strokeWidth="10.5"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>

      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-lg md:text-xl font-semibold leading-none text-white">
          {progress}/100
        </span>
      </div>
    </div>
  );
}
