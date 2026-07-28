import React, { useState, useEffect } from 'react';
import { useWater } from '../../store/waterContext';
import { Waves, LayoutDashboard, Box } from 'lucide-react';

export const Header: React.FC = () => {
  const [timeStr, setTimeStr] = useState<string>('');
  const { activeView, setActiveView } = useWater();

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        weekday: 'short',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      };
      const formatted = now.toLocaleDateString('vi-VN', options);
      const timePart = now.toTimeString().split(' ')[0];
      const datePart = formatted.split(' ').slice(0, -1).join(' ');
      setTimeStr(`${timePart} ${datePart}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="bg-white border-b border-slate-200/80 px-6 py-3 flex items-center justify-between shadow-xs sticky top-0 z-40">
      {/* Brand Logo & View Switcher */}
      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-[#008779] flex items-center justify-center text-white shadow-md shadow-teal-600/20">
            <Waves className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-bold text-slate-800 text-lg tracking-tight">TwinWater</span>
            </div>
            <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
              Surface Water Digital Twin
            </p>
          </div>
        </div>

        {/* View Mode Switcher Tabs */}
        <div className="hidden md:flex items-center space-x-1 bg-slate-100 p-1 rounded-xl text-xs font-semibold border border-slate-200/60">
          <button
            onClick={() => setActiveView('dashboard')}
            className={`px-3 py-1.5 rounded-lg transition flex items-center space-x-1.5 ${
              activeView === 'dashboard'
                ? 'bg-white text-slate-800 shadow-sm font-bold'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5 text-teal-600" />
            <span>Dashboard Tổng quan</span>
          </button>

          <button
            onClick={() => setActiveView('digital_twin_3d')}
            className={`px-3 py-1.5 rounded-lg transition flex items-center space-x-1.5 ${
              activeView === 'digital_twin_3d'
                ? 'bg-[#008779] text-white shadow-sm font-bold'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Box className="w-3.5 h-3.5" />
            <span>Bản đồ 3D Digital Twin</span>
          </button>
        </div>
      </div>

      {/* Right controls: Online badge, Live Clock, User profile */}
      <div className="flex items-center space-x-6 text-sm">
        {/* Status Indicator */}
        <div className="flex items-center space-x-2 bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full border border-emerald-200/60 font-medium text-xs">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Hệ thống trực tuyến</span>
        </div>

        {/* Live Clock */}
        <div className="text-slate-600 font-medium text-xs hidden sm:block">
          {timeStr || '08:04:35 Thứ 3, 28/07/2026'}
        </div>

        {/* User Profile */}
        <div className="flex items-center space-x-2 border-l border-slate-200 pl-4">
          <div className="w-8 h-8 rounded-full bg-slate-800 text-white font-semibold text-xs flex items-center justify-center shadow-sm">
            TV
          </div>
        </div>
      </div>
    </header>
  );
};
