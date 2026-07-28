import React from 'react';
import { useWater } from '../../store/waterContext';
import { useAnimatedNumber } from '../../hooks/useStationTelemetry';

export const HeroWqiCard: React.FC = () => {
  const { selectedStation } = useWater();
  const score = selectedStation.wqiScore;
  const label = selectedStation.wqiLabel;

  const animatedScore = useAnimatedNumber(score);

  // SVG circular progress calculation
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="bg-[#08484B] text-white rounded-2xl p-5 shadow-md relative overflow-hidden flex flex-col justify-between h-full min-h-[160px]">
      {/* Top Header */}
      <div>
        <div className="text-[10px] font-bold tracking-wider text-teal-200 uppercase mb-1">
          CHỈ SỐ TỔNG HỢP
        </div>
        <h2 className="text-xl font-bold tracking-tight text-white mb-2">
          Chất lượng nước
        </h2>

        {/* WQI Label Pill */}
        <div className="inline-block bg-teal-800/80 text-teal-200 text-xs font-semibold px-2.5 py-0.5 rounded-md border border-teal-600/50">
          {label}
        </div>
      </div>

      {/* Circular Progress Gauge positioned on right side */}
      <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center justify-center">
        <svg className="w-24 h-24 transform -rotate-90">
          <circle
            cx="48"
            cy="48"
            r={radius}
            stroke="rgba(255, 255, 255, 0.15)"
            strokeWidth="7"
            fill="transparent"
          />
          <circle
            cx="48"
            cy="48"
            r={radius}
            stroke="#2DD4BF"
            strokeWidth="7"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-700 ease-out"
          />
        </svg>
        <div className="absolute flex items-baseline text-white">
          <span className="text-2xl font-extrabold">{Math.round(animatedScore)}</span>
          <span className="text-[10px] text-teal-300 ml-0.5 font-medium">/100</span>
        </div>
      </div>

      {/* Footer text */}
      <p className="text-[11px] text-teal-100/70 max-w-[62%] mt-3 leading-tight">
        Điểm số mô phỏng từ các thông số tức thời, chỉ dùng để thử nghiệm giao diện.
      </p>
    </div>
  );
};
