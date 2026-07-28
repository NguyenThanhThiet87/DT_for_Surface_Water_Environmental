import React, { useState } from 'react';
import { useWater } from '../../store/waterContext';
import { X, Check } from 'lucide-react';

export const DataEntryModal: React.FC = () => {
  const { isDataModalOpen, closeDataModal, addManualTelemetry, selectedStation } = useWater();

  const [ph, setPh] = useState<number>(7.38);
  const [doVal, setDoVal] = useState<number>(6.07);
  const [turb, setTurb] = useState<number>(24.1);
  const [temp, setTemp] = useState<number>(29.9);

  if (!isDataModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addManualTelemetry({ ph, doVal, turb, temp });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-800">Nhập dữ liệu quan trắc</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Trạm: <strong className="text-teal-700">{selectedStation.name}</strong> ({selectedStation.code})
            </p>
          </div>
          <button
            onClick={closeDataModal}
            className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              pH (Standard: 6.5 – 8.5)
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              max="14"
              value={ph}
              onChange={(e) => setPh(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-teal-500"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Oxy hòa tan DO (mg/L, Standard &gt; 5.0)
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              max="20"
              value={doVal}
              onChange={(e) => setDoVal(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-teal-500"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Độ đục Turbidity (NTU, Standard &lt; 50)
            </label>
            <input
              type="number"
              step="0.1"
              min="0"
              max="300"
              value={turb}
              onChange={(e) => setTurb(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-teal-500"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Nhiệt độ (°C, Standard 25 – 32)
            </label>
            <input
              type="number"
              step="0.1"
              min="0"
              max="60"
              value={temp}
              onChange={(e) => setTemp(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-teal-500"
              required
            />
          </div>

          {/* Action Footer */}
          <div className="flex items-center justify-end space-x-3 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={closeDataModal}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg transition"
            >
              Hủy bỏ
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-[#008779] hover:bg-[#007367] text-white text-xs font-semibold rounded-lg shadow-xs transition flex items-center space-x-1.5"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Ghi nhận dữ liệu</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
