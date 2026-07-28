import React from 'react';
import { useWater } from '../../store/waterContext';
import { Plus, RefreshCw, Play, Pause, ChevronDown, MapPin, Clock } from 'lucide-react';

export const ControlBar: React.FC = () => {
  const {
    stations,
    selectedStation,
    selectStation,
    isAutoStreaming,
    toggleAutoStreaming,
    triggerRandomRecord,
    openDataModal,
  } = useWater();

  return (
    <div className="space-y-4 mb-6">
      {/* Top Header Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          {/* Breadcrumbs */}
          <div className="flex items-center space-x-2 text-xs text-slate-400 font-medium mb-1">
            <span>Digital Twin</span>
            <span>&rsaquo;</span>
            <span className="text-slate-600 font-semibold">Quan trắc nước mặt</span>
          </div>
          {/* Main Title */}
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
            Tổng quan chất lượng nước
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Theo dõi dữ liệu mô phỏng theo thời gian thực và thử các kịch bản cảnh báo.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-3">
          {/* Manual Entry Button */}
          <button
            onClick={openDataModal}
            className="flex items-center space-x-1.5 px-3.5 py-2 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-xl border border-slate-200 shadow-xs transition"
          >
            <Plus className="w-3.5 h-3.5 text-slate-500" />
            <span>+ Nhập dữ liệu</span>
          </button>

          {/* Random record trigger */}
          <button
            onClick={triggerRandomRecord}
            className="flex items-center space-x-1.5 px-3.5 py-2 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-xl border border-slate-200 shadow-xs transition"
          >
            <RefreshCw className="w-3.5 h-3.5 text-slate-500" />
            <span>🔄 Random một bản ghi</span>
          </button>

          {/* Auto Streaming Toggle */}
          <button
            onClick={toggleAutoStreaming}
            className={`flex items-center space-x-2 px-4 py-2 text-xs font-semibold rounded-xl shadow-xs transition ${
              isAutoStreaming
                ? 'bg-amber-500 hover:bg-amber-600 text-white'
                : 'bg-[#008779] hover:bg-[#007367] text-white'
            }`}
          >
            {isAutoStreaming ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span>Tạm dừng tự động</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>🟢 Phát dữ liệu tự động</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Filter Bar Strip */}
      <div className="bg-white rounded-2xl p-3.5 border border-slate-200/80 shadow-xs flex flex-wrap items-center justify-between gap-4 text-xs">
        {/* Left: Station Dropdown */}
        <div className="flex items-center space-x-4">
          <div className="relative">
            <label className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5 tracking-wider">
              TRẠM QUAN TRẮC
            </label>
            <div className="relative">
              <select
                value={selectedStation.id}
                onChange={(e) => selectStation(e.target.value)}
                className="appearance-none bg-slate-50 border border-slate-200 text-slate-800 font-bold py-1.5 pl-3 pr-8 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer text-xs shadow-xs"
              >
                {stations.map((st) => (
                  <option key={st.id} value={st.id}>
                    {st.code} - {st.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Center: Metadata Items */}
        <div className="flex items-center space-x-6 text-slate-600 font-medium">
          <div className="flex items-center space-x-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>{selectedStation.statusText}</span>
          </div>

          <div className="flex items-center space-x-1">
            <MapPin className="w-3.5 h-3.5 text-slate-400" />
            <span>Khu vực <strong className="text-slate-800 font-bold">{selectedStation.area}</strong></span>
          </div>

          <div className="flex items-center space-x-1">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span>Cập nhật <strong className="text-slate-800 font-bold">{selectedStation.lastUpdated}</strong></span>
          </div>
        </div>

        {/* Right: Simulation Tag */}
        <div>
          <span className="bg-amber-50 text-amber-700 text-[10px] font-bold px-3 py-1 rounded-lg border border-amber-200 tracking-wider">
            DỮ LIỆU MÔ PHỎNG
          </span>
        </div>
      </div>
    </div>
  );
};
