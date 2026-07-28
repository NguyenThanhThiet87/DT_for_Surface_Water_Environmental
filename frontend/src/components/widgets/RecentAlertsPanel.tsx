import React from 'react';
import { useWater } from '../../store/waterContext';
import { AlertCircle, AlertTriangle, CheckCircle2, Zap } from 'lucide-react';

export const RecentAlertsPanel: React.FC = () => {
  const { alerts, triggerAnomaly } = useWater();

  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex flex-col justify-between h-full space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[10px] font-bold text-slate-400 uppercase">THEO THỜI GIAN THỰC</div>
          <h2 className="text-lg font-bold text-slate-800 tracking-tight">
            Cảnh báo gần đây
          </h2>
        </div>
        <span className="w-6 h-6 rounded-full bg-rose-100 text-rose-600 text-xs font-bold flex items-center justify-center">
          {alerts.length}
        </span>
      </div>

      {/* Alert Feed List */}
      <div className="space-y-3 flex-1 overflow-y-auto max-h-[220px] pr-1">
        {alerts.map((alt) => {
          return (
            <div
              key={alt.id}
              className="flex items-start justify-between p-3 rounded-xl bg-slate-50/80 border border-slate-200/60 hover:bg-slate-100/60 transition"
            >
              <div className="flex items-start space-x-2.5">
                <div className="mt-0.5">
                  {alt.severity === 'critical' && (
                    <div className="p-1 rounded bg-rose-100 text-rose-600">
                      <AlertCircle className="w-3.5 h-3.5" />
                    </div>
                  )}
                  {alt.severity === 'warning' && (
                    <div className="p-1 rounded bg-amber-100 text-amber-600">
                      <AlertTriangle className="w-3.5 h-3.5" />
                    </div>
                  )}
                  {alt.severity === 'info' && (
                    <div className="p-1 rounded bg-blue-100 text-blue-600">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-800">{alt.title}</div>
                  <div className="text-[11px] text-slate-500">{alt.subtitle}</div>
                </div>
              </div>
              <span className="text-[10px] text-slate-400 font-medium whitespace-nowrap pl-2">
                {alt.timestamp}
              </span>
            </div>
          );
        })}
      </div>

      {/* Bottom Button: Anomaly Trigger */}
      <button
        onClick={triggerAnomaly}
        className="w-full py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl border border-slate-200 transition flex items-center justify-center space-x-1.5 shadow-xs"
      >
        <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
        <span>Tạo một tình huống bất thường</span>
      </button>
    </div>
  );
};
