import React from 'react';
import { useWater } from '../../store/waterContext';
import {
  Compass,
  Layers,
  MapPin,
  Plus,
  Minus,
  Radio,
  Sparkles,
  Zap,
  LocateFixed,
  Globe,
  Map as MapIcon,
  Moon,
} from 'lucide-react';

export const DigitalTwinHUD: React.FC = () => {
  const {
    stations,
    selectedStation,
    selectStation,
    metrics,
    mapTileStyle,
    setMapTileStyle,
    showAuraRings,
    toggleAuraRings,
    zoomIn,
    zoomOut,
    resetCompass,
    triggerRandomRecord,
    triggerAnomaly,
  } = useWater();

  return (
    <div className="absolute inset-0 pointer-events-none p-6 flex flex-col justify-between z-30 select-none">
      {/* Top HUD Row */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pointer-events-auto">
        {/* Top Left: Real GIS Station Selector Bar */}
        <div className="bg-white/95 backdrop-blur-md text-slate-800 p-3 rounded-2xl border border-slate-200 shadow-2xl flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-[#008779] text-white flex items-center justify-center font-bold shadow-md shadow-teal-600/30">
            <Radio className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="text-[9px] font-extrabold uppercase text-teal-700 tracking-wider">
              REAL GIS MAP CẦN THƠ · CHỌN TRẠM
            </div>
            <select
              value={selectedStation.id}
              onChange={(e) => selectStation(e.target.value)}
              className="bg-slate-50 text-slate-800 font-bold text-xs py-1.5 px-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer"
            >
              {stations.map((st) => (
                <option key={st.id} value={st.id}>
                  {st.code} · {st.name} ({st.wqiScore} WQI)
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Top Center: Real GIS Layer Switcher Pills (Vector Light, Esri Satellite, Dark) */}
        <div className="bg-white/95 backdrop-blur-md p-1.5 rounded-2xl border border-slate-200 shadow-2xl flex items-center space-x-1 text-xs font-semibold">
          <button
            onClick={() => setMapTileStyle('vector')}
            className={`px-3 py-1.5 rounded-xl transition flex items-center space-x-1.5 ${
              mapTileStyle === 'vector'
                ? 'bg-[#008779] text-white font-bold shadow-md'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <MapIcon className="w-3.5 h-3.5" />
            <span>🗺️ Vector Sáng</span>
          </button>

          <button
            onClick={() => setMapTileStyle('satellite')}
            className={`px-3 py-1.5 rounded-xl transition flex items-center space-x-1.5 ${
              mapTileStyle === 'satellite'
                ? 'bg-[#008779] text-white font-bold shadow-md'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>🛰️ Vệ Tinh Esri</span>
          </button>

          <button
            onClick={() => setMapTileStyle('dark')}
            className={`px-3 py-1.5 rounded-xl transition flex items-center space-x-1.5 ${
              mapTileStyle === 'dark'
                ? 'bg-[#008779] text-white font-bold shadow-md'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Moon className="w-3.5 h-3.5" />
            <span>🌌 Dark Command</span>
          </button>
        </div>

        {/* Top Right: Address Breadcrumb Pill */}
        <div className="hidden lg:flex items-center space-x-2 bg-white/95 backdrop-blur-md px-4 py-2 rounded-2xl border border-slate-200 shadow-2xl text-xs font-semibold text-slate-700">
          <span>Việt Nam</span>
          <span>&rsaquo;</span>
          <span>Cần Thơ</span>
          <span>&rsaquo;</span>
          <span className="font-bold text-slate-900">Sông Hậu & Sông Cần Thơ</span>
        </div>
      </div>

      {/* Right Floating Navigation Controls Bar */}
      <div className="absolute right-6 top-24 pointer-events-auto flex flex-col items-center space-y-2">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl p-1.5 flex flex-col items-center space-y-1 text-slate-700">
          {/* Aura Rings Toggle */}
          <button
            onClick={toggleAuraRings}
            title="Bật/Tắt Vòng WQI Aura"
            className={`p-2 rounded-xl transition ${
              showAuraRings ? 'bg-teal-50 text-teal-700 font-bold' : 'hover:bg-slate-100 text-slate-600'
            }`}
          >
            <Layers className="w-5 h-5" />
          </button>

          {/* Compass button */}
          <button
            onClick={resetCompass}
            title="Đặt lại góc nhìn"
            className="p-2 rounded-xl hover:bg-slate-100 text-slate-600 transition"
          >
            <Compass className="w-5 h-5 text-rose-500" />
          </button>

          {/* GPS Location Focus button */}
          <button
            onClick={() => selectStation(selectedStation.id)}
            title="Định vị trạm quan trắc"
            className="p-2 rounded-xl hover:bg-slate-100 text-slate-600 transition"
          >
            <LocateFixed className="w-5 h-5 text-teal-600" />
          </button>

          <div className="w-6 h-px bg-slate-200 my-1" />

          {/* Zoom In button */}
          <button
            onClick={zoomIn}
            title="Phóng to (+)"
            className="p-2 rounded-xl hover:bg-slate-100 text-slate-700 font-bold transition"
          >
            <Plus className="w-5 h-5" />
          </button>

          {/* Zoom Out button */}
          <button
            onClick={zoomOut}
            title="Thu nhỏ (-)"
            className="p-2 rounded-xl hover:bg-slate-100 text-slate-700 font-bold transition"
          >
            <Minus className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Bottom Right Scale Bar */}
      <div className="absolute right-6 bottom-6 pointer-events-auto bg-white/90 backdrop-blur-xs px-3 py-1 rounded-lg border border-slate-200 text-[10px] font-bold text-slate-600 shadow-sm flex items-center space-x-2">
        <span>1000 m</span>
        <span className="w-12 h-1 bg-slate-400 inline-block rounded"></span>
        <span>OpenStreetMap / Esri</span>
      </div>

      {/* Bottom Center Toolbar & Telemetry Cards */}
      <div className="flex flex-col items-center space-y-3 pointer-events-auto">
        {/* Real-time Telemetry Metrics Pill Box */}
        <div className="bg-white/95 backdrop-blur-md text-slate-800 px-5 py-3 rounded-2xl border border-slate-200 shadow-2xl max-w-2xl w-full flex items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center">
              <MapPin className="w-4 h-4 text-rose-500 fill-current" />
            </div>
            <div>
              <div className="font-extrabold text-sm text-slate-800">
                {selectedStation.name} <span className="text-xs text-slate-400 font-normal">({selectedStation.code})</span>
              </div>
              <div className="text-[10px] text-slate-500 font-medium">
                GPS: {selectedStation.lat}° N, {selectedStation.lng}° E · WQI: <strong className="text-teal-700">{selectedStation.wqiScore}/100</strong> ({selectedStation.wqiLabel})
              </div>
            </div>
          </div>

          {/* Telemetry Metrics Inline */}
          <div className="hidden sm:flex items-center space-x-4 text-xs font-semibold text-slate-700">
            {metrics.map((m) => (
              <div key={m.key} className="text-center">
                <div className="text-[9px] text-slate-400 uppercase font-bold">{m.name}</div>
                <div className="text-xs font-extrabold text-slate-800">{m.value} {m.unit}</div>
              </div>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex items-center space-x-2">
            <button
              onClick={triggerRandomRecord}
              className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition"
            >
              <Sparkles className="w-4 h-4 text-teal-600" />
            </button>
            <button
              onClick={triggerAnomaly}
              className="p-2 bg-rose-100 hover:bg-rose-200 text-rose-700 rounded-xl text-xs font-bold transition"
            >
              <Zap className="w-4 h-4 text-rose-600 fill-current" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
