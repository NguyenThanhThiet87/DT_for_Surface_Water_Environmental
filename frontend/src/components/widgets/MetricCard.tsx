import React from 'react';
import { MetricItem } from '../../types/water';
import { useAnimatedNumber } from '../../hooks/useStationTelemetry';
import { TrendingDown, TrendingUp } from 'lucide-react';

interface MetricCardProps {
  item: MetricItem;
}

export const MetricCard: React.FC<MetricCardProps> = ({ item }) => {
  const isNegativeTrend = item.trend < 0;
  const animatedValue = useAnimatedNumber(item.value);

  const getBadgeClass = (key: string) => {
    switch (key) {
      case 'ph':
        return 'bg-emerald-50 text-emerald-600 border-emerald-200';
      case 'dissolved_oxygen':
        return 'bg-blue-50 text-blue-600 border-blue-200';
      case 'turbidity':
        return 'bg-purple-50 text-purple-600 border-purple-200';
      case 'temperature':
        return 'bg-amber-50 text-amber-600 border-amber-200';
      default:
        return 'bg-slate-50 text-slate-600 border-slate-200';
    }
  };

  const renderSparkline = (data: number[]) => {
    if (!data || data.length === 0) return null;
    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min === 0 ? 1 : max - min;
    const width = 80;
    const height = 24;

    const points = data
      .map((val, idx) => {
        const x = (idx / (data.length - 1)) * width;
        const y = height - ((val - min) / range) * (height - 4) - 2;
        return `${x},${y}`;
      })
      .join(' ');

    const strokeColor =
      item.key === 'ph'
        ? '#059669'
        : item.key === 'dissolved_oxygen'
        ? '#2563EB'
        : item.key === 'turbidity'
        ? '#9333EA'
        : '#D97706';

    return (
      <svg width={width} height={height} className="overflow-visible">
        <polyline
          fill="none"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points}
        />
      </svg>
    );
  };

  return (
    <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs flex flex-col justify-between h-full min-h-[160px]">
      {/* Top Row: Icon Badge & Standard Text */}
      <div className="flex items-center justify-between">
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs border ${getBadgeClass(item.key)}`}>
          {item.key === 'ph' && 'pH'}
          {item.key === 'dissolved_oxygen' && 'O₂'}
          {item.key === 'turbidity' && 'NTU'}
          {item.key === 'temperature' && '°C'}
        </div>
        <span className="text-[11px] text-slate-400 font-medium">
          {item.standard}
        </span>
      </div>

      {/* Center: Metric Name & Value */}
      <div className="my-2">
        <div className="text-xs text-slate-500 font-medium mb-0.5">{item.name}</div>
        <div className="flex items-baseline space-x-1">
          <span className="text-2xl font-bold text-slate-800 tracking-tight">
            {animatedValue.toString().replace('.', ',')}
          </span>
          {item.unit && (
            <span className="text-xs text-slate-400 font-normal">{item.unit}</span>
          )}
        </div>
      </div>

      {/* Bottom Row: Trend Pill & Mini Sparkline */}
      <div className="flex items-center justify-between mt-1">
        <div
          className={`flex items-center space-x-0.5 px-2 py-0.5 rounded text-[11px] font-semibold ${
            isNegativeTrend
              ? 'bg-rose-50 text-rose-600'
              : 'bg-emerald-50 text-emerald-600'
          }`}
        >
          {isNegativeTrend ? (
            <TrendingDown className="w-3 h-3 stroke-[2.5]" />
          ) : (
            <TrendingUp className="w-3 h-3 stroke-[2.5]" />
          )}
          <span>{Math.abs(item.trend).toString().replace('.', ',')}</span>
        </div>

        {/* Mini Sparkline Chart */}
        <div>{renderSparkline(item.sparkline)}</div>
      </div>
    </div>
  );
};
