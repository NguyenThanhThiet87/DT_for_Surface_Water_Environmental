import React from 'react';
import { useWater } from '../../store/waterContext';

export const TrendChartPanel: React.FC = () => {
  const { historyPoints, selectedTrendMetric, setTrendMetric, selectedStation } = useWater();

  const getMetricData = (key: 'ph' | 'dissolved_oxygen' | 'turbidity' | 'temperature') => {
    return historyPoints.map((p) => ({
      time: p.time,
      val: p[key],
    }));
  };

  const data = getMetricData(selectedTrendMetric);
  const latestValue = data.length > 0 ? data[data.length - 1].val : 7.38;

  const getMetricTheme = (key: string) => {
    switch (key) {
      case 'ph':
        return { color: '#008779', label: 'pH', unit: '' };
      case 'dissolved_oxygen':
        return { color: '#2563EB', label: 'Oxy hòa tan', unit: 'mg/L' };
      case 'turbidity':
        return { color: '#9333EA', label: 'Độ đục', unit: 'NTU' };
      case 'temperature':
        return { color: '#D97706', label: 'Nhiệt độ', unit: '°C' };
      default:
        return { color: '#008779', label: 'pH', unit: '' };
    }
  };

  const theme = getMetricTheme(selectedTrendMetric);

  const svgWidth = 600;
  const svgHeight = 220;
  const padding = { top: 20, right: 30, bottom: 30, left: 45 };

  const values = data.map((d) => d.val);
  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  const valRange = maxVal - minVal === 0 ? 1 : maxVal - minVal;

  const chartW = svgWidth - padding.left - padding.right;
  const chartH = svgHeight - padding.top - padding.bottom;

  const pointsString = data
    .map((d, idx) => {
      const x = padding.left + (idx / (data.length - 1)) * chartW;
      const y = padding.top + chartH - ((d.val - minVal) / valRange) * chartH;
      return `${x},${y}`;
    })
    .join(' ');

  const lastX = padding.left + chartW;
  const lastY = padding.top + chartH - ((latestValue - minVal) / valRange) * chartH;

  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex flex-col justify-between h-full space-y-4">
      {/* Top Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="text-[10px] font-bold text-slate-400 uppercase">36 BẢN GHI GẦN NHẤT</div>
          <h2 className="text-lg font-bold text-slate-800 tracking-tight">
            Xu hướng quan trắc
          </h2>
        </div>

        {/* Metric Selector Tabs */}
        <div className="flex items-center space-x-1 bg-slate-100 p-1 rounded-lg text-xs font-semibold self-start sm:self-auto">
          {(
            [
              { key: 'ph', label: 'pH' },
              { key: 'dissolved_oxygen', label: 'Oxy hòa tan' },
              { key: 'turbidity', label: 'Độ đục' },
              { key: 'temperature', label: 'Nhiệt độ' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              onClick={() => setTrendMetric(tab.key)}
              className={`px-3 py-1 rounded-md transition ${
                selectedTrendMetric === tab.key
                  ? 'bg-white text-slate-800 shadow-xs font-bold'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Callout Value */}
      <div className="flex items-baseline space-x-2">
        <span className="text-3xl font-extrabold text-slate-800 tracking-tight">
          {latestValue.toString().replace('.', ',')}
        </span>
        <span className="text-xs text-slate-400">
          Giá trị hiện tại tại {selectedStation.name} {theme.unit}
        </span>
      </div>

      {/* Responsive SVG Line Chart */}
      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="w-full h-auto overflow-visible select-none"
        >
          {/* Grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((pct, i) => {
            const y = padding.top + chartH * pct;
            const valLabel = (maxVal - pct * valRange).toFixed(2);
            return (
              <g key={i}>
                <line
                  x1={padding.left}
                  y1={y}
                  x2={padding.left + chartH}
                  y2={y}
                  stroke="#F1F5F9"
                  strokeWidth="1"
                />
                <text
                  x={padding.left - 8}
                  y={y + 3}
                  fontSize="9"
                  fill="#94A3B8"
                  textAnchor="end"
                >
                  {valLabel}
                </text>
              </g>
            );
          })}

          {/* Time axis labels */}
          {data.length > 0 && (
            <>
              <text x={padding.left} y={svgHeight - 8} fontSize="9" fill="#94A3B8" textAnchor="start">
                {data[0].time}
              </text>
              <text x={padding.left + chartW * 0.33} y={svgHeight - 8} fontSize="9" fill="#94A3B8" textAnchor="middle">
                {data[Math.floor(data.length * 0.33)].time}
              </text>
              <text x={padding.left + chartW * 0.66} y={svgHeight - 8} fontSize="9" fill="#94A3B8" textAnchor="middle">
                {data[Math.floor(data.length * 0.66)].time}
              </text>
              <text x={padding.left + chartW} y={svgHeight - 8} fontSize="9" fill="#94A3B8" textAnchor="end">
                {data[data.length - 1].time}
              </text>
            </>
          )}

          {/* Polyline curve */}
          <polyline
            fill="none"
            stroke={theme.color}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={pointsString}
          />

          {/* Glowing dot for current latest record */}
          <circle cx={lastX} cy={lastY} r="5" fill={theme.color} />
          <circle cx={lastX} cy={lastY} r="9" fill={theme.color} opacity="0.2" className="animate-ping" />
        </svg>
      </div>
    </div>
  );
};
