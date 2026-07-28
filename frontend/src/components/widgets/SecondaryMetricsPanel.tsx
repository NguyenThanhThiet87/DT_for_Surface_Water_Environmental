import React from 'react';
import { useWater } from '../../store/waterContext';
import { RefreshCw } from 'lucide-react';
import { useAnimatedNumber } from '../../hooks/useStationTelemetry';

export const SecondaryMetricsPanel: React.FC = () => {
  const { secondaryMetrics, triggerRandomRecord } = useWater();

  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex flex-col justify-between h-full space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[10px] font-bold text-slate-400 uppercase">THÔNG SỐ BỔ SUNG</div>
          <h2 className="text-lg font-bold text-slate-800 tracking-tight">
            Chi tiết bản ghi mới nhất
          </h2>
        </div>
        <button
          onClick={triggerRandomRecord}
          className="text-[10px] font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 px-2.5 py-1 rounded transition flex items-center space-x-1"
        >
          <RefreshCw className="w-3 h-3 text-slate-500" />
          <span>RANDOM</span>
        </button>
      </div>

      {/* 2x2 Grid of cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {secondaryMetrics.map((sec) => (
          <SecondaryCardItem key={sec.key} sec={sec} />
        ))}
      </div>
    </div>
  );
};

const SecondaryCardItem: React.FC<{ sec: any }> = ({ sec }) => {
  const animatedVal = useAnimatedNumber(sec.value);

  return (
    <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-200/70 flex flex-col justify-between">
      <div>
        <div className="text-xs font-bold text-slate-700">{sec.name}</div>
        <div className="text-[10px] text-slate-400 mt-0.5">{sec.standard}</div>
      </div>
      <div className="flex items-baseline justify-end space-x-1 mt-3">
        <span className="text-xl font-bold text-slate-800 tracking-tight">
          {animatedVal.toString().replace('.', ',')}
        </span>
        <span className="text-xs text-slate-400 font-medium">{sec.unit}</span>
      </div>
    </div>
  );
};
