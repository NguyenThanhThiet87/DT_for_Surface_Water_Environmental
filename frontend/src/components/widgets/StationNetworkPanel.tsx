import React from 'react';
import { useWater } from '../../store/waterContext';

export const StationNetworkPanel: React.FC = () => {
  const { stations, selectedStation, selectStation } = useWater();

  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex flex-col justify-between h-full space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[10px] font-bold text-slate-400 uppercase">MẠNG LƯỚI THÍ ĐIỂM</div>
          <h2 className="text-lg font-bold text-slate-800 tracking-tight">
            Tình trạng các trạm
          </h2>
        </div>
        <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded">
          {stations.length}/{stations.length} đang kết nối
        </span>
      </div>

      {/* Station Items */}
      <div className="space-y-3">
        {stations.map((st, idx) => {
          const isSelected = st.id === selectedStation.id;
          const idxStr = (idx + 1).toString().padStart(2, '0');

          let barColor = 'bg-teal-500';
          if (st.wqiScore < 75) barColor = 'bg-amber-500';
          if (st.wqiScore < 50) barColor = 'bg-rose-500';

          return (
            <div
              key={st.id}
              onClick={() => selectStation(st.id)}
              className={`p-2.5 rounded-xl border transition cursor-pointer flex items-center justify-between gap-3 ${
                isSelected
                  ? 'bg-teal-50/60 border-teal-300 ring-1 ring-teal-400'
                  : 'bg-white border-slate-100 hover:bg-slate-50'
              }`}
            >
              {/* Left number badge */}
              <div className="w-7 h-7 rounded-lg bg-slate-100 text-slate-500 font-bold text-xs flex items-center justify-center shrink-0">
                {idxStr}
              </div>

              {/* Station Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between text-xs mb-1">
                  <div className="font-bold text-slate-800 truncate">
                    {st.name} <span className="text-[10px] text-slate-400 font-normal ml-1">CT-SW-{idxStr} · {st.area}</span>
                  </div>
                  <div className="font-extrabold text-slate-800 text-xs ml-2">{st.wqiScore}</div>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${barColor} rounded-full transition-all duration-500`}
                    style={{ width: `${st.wqiScore}%` }}
                  ></div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
