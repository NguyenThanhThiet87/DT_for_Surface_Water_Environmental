import React from 'react';
import { useWater } from '../../store/waterContext';
import { Bot, Check, Sparkles } from 'lucide-react';

export const AIDecisionSection: React.FC = () => {
  const { forecastData, selectedHorizon, setHorizon, verifyRecommendation, toggleAutoTracking } = useWater();
  const { riskScore, riskStatus, riskDescription, trajectory, estimates, recommendation } = forecastData;

  const isHighRisk = riskScore > 50 || riskStatus === 'Nguy cơ cao';

  return (
    <div
      id="ai-decision-section"
      className={`bg-white rounded-2xl p-5 border shadow-xs mb-6 space-y-4 transition-all duration-300 ${
        isHighRisk ? 'border-rose-400 ring-2 ring-rose-500/30' : 'border-slate-200'
      }`}
    >
      {/* AI Header Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-[#08484B] text-teal-300 flex items-center justify-center shadow-xs">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-bold tracking-wider text-teal-700 uppercase">
                TRỢ LÝ RA QUYẾT ĐỊNH
              </span>
              {isHighRisk && (
                <span className="bg-rose-600 text-white text-[9px] font-bold px-2 py-0.5 rounded-full animate-pulse">
                  🚨 CẦN XỬ LÝ NGAY
                </span>
              )}
            </div>
            <h2 className="text-lg font-bold text-slate-800 tracking-tight">
              AI dự báo sớm chất lượng nước
            </h2>
            <p className="text-xs text-slate-500">
              Phân tích xu hướng dữ liệu mô phỏng và ước tính nguy cơ trước khi vượt ngưỡng.
            </p>
          </div>
        </div>

        {/* Horizon Filter Tabs */}
        <div className="flex items-center space-x-1.5 bg-slate-100 p-1 rounded-lg self-start md:self-auto text-xs font-semibold">
          <span className="px-2.5 py-1 text-slate-400 text-[11px] font-bold">AI MÔ PHỎNG</span>
          {([15, 30, 60] as const).map((mins) => (
            <button
              key={mins}
              onClick={() => setHorizon(mins)}
              className={`px-3 py-1 rounded-md transition ${
                selectedHorizon === mins
                  ? 'bg-white text-teal-700 shadow-xs font-bold'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {mins} phút
            </button>
          ))}
        </div>
      </div>

      {/* 3 Columns Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left Column: AI Risk Trajectory (Dark Teal Card) */}
        <div className="bg-[#0A383A] text-white rounded-xl p-4 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between text-[11px] text-teal-200 mb-2">
              <span>Dự báo lúc 15:30</span>
              <span className="bg-teal-900/80 px-2 py-0.5 rounded text-[10px] border border-teal-700">
                Tin cậy 88%
              </span>
            </div>

            {/* Score Ring */}
            <div className="flex items-center space-x-3 my-3">
              <div className="w-14 h-14 rounded-full border-4 border-teal-400/40 flex items-center justify-center bg-teal-950/40">
                <span className="text-xl font-extrabold">{riskScore}</span>
                <span className="text-[10px] text-teal-300">/100</span>
              </div>
              <div>
                <div className="text-[10px] text-teal-200 uppercase font-semibold">MỨC RỦI RO DỰ BÁO</div>
                <div className="text-base font-bold text-teal-100">{riskStatus}</div>
              </div>
            </div>

            <p className="text-xs text-teal-100/80 leading-snug">
              {riskDescription}
            </p>
          </div>

          {/* Milestone Stepper */}
          <div className="border-t border-teal-800/80 pt-3">
            <div className="grid grid-cols-4 gap-1 text-center">
              {trajectory.map((t, idx) => (
                <div key={idx} className="relative">
                  <div className="w-2.5 h-2.5 rounded-full bg-teal-400 mx-auto mb-1 border-2 border-[#0A383A]"></div>
                  <div className="text-sm font-bold text-white">{t.value.toString().replace('.', ',')}</div>
                  <div className="text-[10px] text-teal-300">{t.timeLabel}</div>
                </div>
              ))}
            </div>
            <div className="text-[9px] text-center text-teal-300/60 mt-2 italic">
              * Trend trajectory (Oxy hòa tan mg/L)
            </div>
          </div>
        </div>

        {/* Center Column: Parameter Estimates Table */}
        <div className="bg-slate-50/70 rounded-xl p-4 border border-slate-200/80 flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center justify-between mb-2">
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase">GIÁ TRỊ ƯỚC TÍNH</div>
                <h3 className="text-sm font-bold text-slate-800">Dự báo theo thông số</h3>
              </div>
              <span className="text-[10px] font-bold bg-slate-200 text-slate-600 px-2 py-0.5 rounded">
                +{selectedHorizon} phút
              </span>
            </div>

            <div className="space-y-2 mt-3">
              {estimates.map((est) => {
                const isNegative = est.delta < 0;
                return (
                  <div
                    key={est.paramKey}
                    className="flex items-center justify-between text-xs py-1.5 border-b border-slate-200/50 last:border-0"
                  >
                    <div>
                      <div className="font-bold text-slate-800">{est.name}</div>
                      <div className="text-[10px] text-slate-400">Tin cậy {est.confidence}%</div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-slate-500 font-medium">
                        {est.currentValue.toString().replace('.', ',')} &rarr;{' '}
                        <strong className="text-slate-800">{est.forecastValue.toString().replace('.', ',')}</strong>
                      </span>
                      <span
                        className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${
                          isNegative ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'
                        }`}
                      >
                        {est.delta > 0 ? `+${est.delta}` : est.delta}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: AI Priority Recommendation Card */}
        <div className="bg-slate-50/70 rounded-xl p-4 border border-slate-200/80 flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center justify-between mb-2">
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase">KHUYẾN NGHỊ ƯU TIÊN</div>
                <h3 className="text-sm font-bold text-slate-800">{recommendation.title}</h3>
              </div>
              <span className="text-[10px] font-bold bg-amber-100 text-amber-700 px-2 py-0.5 rounded">
                {recommendation.statusText}
              </span>
            </div>

            {/* Recommendation Box */}
            <div className="bg-white p-3 rounded-lg border border-slate-200/70 space-y-2 mt-2">
              <div className="flex items-start space-x-2">
                <div className="p-1 rounded bg-teal-50 text-teal-600 mt-0.5">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="font-bold text-slate-800 text-xs">
                    {recommendation.description[0]}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    Duy trì tần suất thao tác hiện tại và tiếp tục đối chiếu chuỗi dữ liệu mới.
                  </div>
                </div>
              </div>

              <ul className="text-[11px] text-slate-600 space-y-1 pl-6 list-disc">
                {recommendation.description.slice(1).map((desc, idx) => (
                  <li key={idx}>{desc}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Buttons */}
          <div className="space-y-2 pt-1">
            <div className="flex items-center space-x-2">
              <button
                onClick={verifyRecommendation}
                disabled={recommendation.actionVerified}
                className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold flex items-center justify-center space-x-1 transition ${
                  recommendation.actionVerified
                    ? 'bg-emerald-600 text-white cursor-default'
                    : 'bg-[#008779] hover:bg-[#007367] text-white shadow-xs'
                }`}
              >
                <Check className="w-3.5 h-3.5" />
                <span>{recommendation.actionVerified ? 'Đã ghi nhận' : 'Ghi nhận khuyến nghị'}</span>
              </button>

              <button
                onClick={toggleAutoTracking}
                className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold border transition ${
                  recommendation.isAutoTracking
                    ? 'border-slate-300 bg-slate-100 text-slate-700'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                <span>{recommendation.isAutoTracking ? 'Đang theo dõi tự động' : 'Theo dõi tự động'}</span>
              </button>
            </div>

            <div className="text-[9px] text-slate-400 text-center">
              Dự báo dùng dữ liệu giả lập, chỉ phục vụ thử nghiệm giao diện hỗ trợ quyết định.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
