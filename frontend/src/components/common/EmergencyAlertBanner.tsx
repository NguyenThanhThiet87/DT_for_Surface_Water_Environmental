import React from 'react';
import { useWater } from '../../store/waterContext';
import { AlertOctagon, X, ShieldAlert, ArrowRight, Volume2, VolumeX } from 'lucide-react';

export const EmergencyAlertBanner: React.FC = () => {
  const { emergencyBanner, dismissEmergencyBanner, isAudioMuted, toggleAudioMute } = useWater();

  if (!emergencyBanner) return null;

  const scrollToAISection = () => {
    const aiElem = document.getElementById('ai-decision-section');
    if (aiElem) {
      aiElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-rose-900 text-white border-b-2 border-rose-600 px-6 py-3.5 shadow-xl relative z-30 animate-in slide-in-from-top duration-300">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Left Siren Icon & Details */}
        <div className="flex items-start space-x-3">
          <div className="w-9 h-9 rounded-xl bg-rose-700/80 border border-rose-500/50 text-white flex items-center justify-center shrink-0 animate-pulse">
            <AlertOctagon className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="bg-rose-600 text-white text-[10px] font-extrabold uppercase px-2 py-0.5 rounded tracking-wider border border-rose-400">
                🚨 CẦN XỬ LÝ NGAY
              </span>
              <span className="text-xs font-bold text-rose-200">
                Trạm {emergencyBanner.stationName} · {emergencyBanner.timestamp}
              </span>
              <span className="text-[10px] bg-rose-950/80 text-rose-300 px-2 py-0.5 rounded border border-rose-700 animate-pulse">
                {isAudioMuted ? '🔇 Đã tắt âm' : '🔊 Đang hú còi liên tục'}
              </span>
            </div>
            <h3 className="text-sm font-bold text-white mt-1">
              {emergencyBanner.title}: {emergencyBanner.subtitle}
            </h3>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2 self-end md:self-auto shrink-0">
          {/* Audio Mute/Unmute toggle */}
          <button
            onClick={toggleAudioMute}
            className={`p-1.5 rounded-lg text-xs font-bold transition border ${
              isAudioMuted
                ? 'bg-rose-950 border-rose-700 text-rose-300 hover:bg-rose-800'
                : 'bg-rose-800 border-rose-500 text-white hover:bg-rose-700'
            }`}
            title={isAudioMuted ? 'Bật chuông còi' : 'Tắt tiếng chuông'}
          >
            {isAudioMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button
            onClick={scrollToAISection}
            className="px-3.5 py-1.5 bg-white text-rose-900 hover:bg-rose-100 text-xs font-bold rounded-lg shadow-sm transition flex items-center space-x-1.5"
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Xem khuyến nghị AI</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={dismissEmergencyBanner}
            className="p-1.5 bg-rose-800/80 hover:bg-rose-700 text-rose-200 hover:text-white rounded-lg transition"
            title="Đóng cảnh báo"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
