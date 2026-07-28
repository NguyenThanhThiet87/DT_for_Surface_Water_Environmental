import React from 'react';
import { DigitalTwin3DCanvas } from '../../components/maps/DigitalTwin3DCanvas';
import { DigitalTwinHUD } from '../../components/maps/DigitalTwinHUD';
import { useWater } from '../../store/waterContext';
import { Waves, ShieldAlert, Activity } from 'lucide-react';

export const DigitalTwin3DView: React.FC = () => {
  const { selectedStation, forecastData } = useWater();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-4">
      {/* Top Banner Info */}
      <div className="bg-slate-900 text-white rounded-2xl p-4 border border-teal-500/30 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center shadow-lg shadow-teal-600/30">
            <Waves className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold uppercase text-teal-400 tracking-wider">
                MÔ PHỎNG 3D DIGITAL TWIN
              </span>
              <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-semibold px-2 py-0.5 rounded border border-emerald-500/40">
                REALTIME WEBGL
              </span>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white">
              Bản đồ 3D Không gian Quan trắc Môi trường Nước
            </h1>
          </div>
        </div>

        <div className="flex items-center space-x-4 text-xs text-slate-300">
          <div className="flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            <span>Trạm hiện tại: <strong className="text-white">{selectedStation.name}</strong></span>
          </div>
          <div className="flex items-center space-x-1.5">
            <Activity className="w-4 h-4 text-teal-400" />
            <span>Dự báo rủi ro AI: <strong className="text-teal-300">{forecastData.riskStatus} ({forecastData.riskScore}/100)</strong></span>
          </div>
        </div>
      </div>

      {/* 3D Canvas Viewport Container with HUD Overlay */}
      <div className="relative rounded-2xl overflow-hidden border border-slate-700/60 shadow-2xl bg-slate-950 min-h-[580px]">
        <DigitalTwin3DCanvas />
        <DigitalTwinHUD />
      </div>
    </div>
  );
};
