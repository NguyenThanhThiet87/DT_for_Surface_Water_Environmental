import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  WaterStation,
  MetricItem,
  SecondaryMetricItem,
  TelemetryPoint,
  ForecastData,
  AlertItem,
} from '../types/water';
import {
  INITIAL_STATIONS,
  getInitialMetrics,
  getSecondaryMetrics,
  generate36Points,
  getInitialForecast,
  INITIAL_ALERTS,
} from '../services/mockData';
import { calculateWQI } from '../utils/wqiCalculator';

export interface EmergencyBannerState {
  isEmergency: boolean;
  stationName: string;
  title: string;
  subtitle: string;
  timestamp: string;
}

export type ViewMode = 'dashboard' | 'digital_twin_3d';
export type CameraPreset = 'isometric_2d' | 'overview' | 'station_focus' | 'top_down' | 'nav_follow';
export type MapTileStyle = 'vector' | 'satellite' | 'dark';

interface WaterContextType {
  stations: WaterStation[];
  selectedStation: WaterStation;
  metrics: MetricItem[];
  secondaryMetrics: SecondaryMetricItem[];
  historyPoints: TelemetryPoint[];
  forecastData: ForecastData;
  alerts: AlertItem[];
  isAutoStreaming: boolean;
  selectedHorizon: 15 | 30 | 60;
  selectedTrendMetric: 'ph' | 'dissolved_oxygen' | 'turbidity' | 'temperature';
  isDataModalOpen: boolean;
  emergencyBanner: EmergencyBannerState | null;
  isAudioMuted: boolean;
  activeView: ViewMode;
  cameraPreset: CameraPreset;
  showAuraRings: boolean;
  isCruising: boolean;
  zoomLevel: number;
  mapTileStyle: MapTileStyle;

  // Actions
  setActiveView: (view: ViewMode) => void;
  setCameraPreset: (preset: CameraPreset) => void;
  setMapTileStyle: (style: MapTileStyle) => void;
  toggleAuraRings: () => void;
  toggleCruising: () => void;
  zoomIn: () => void;
  zoomOut: () => void;
  resetCompass: () => void;
  selectStation: (stationId: string) => void;
  toggleAutoStreaming: () => void;
  triggerRandomRecord: () => void;
  triggerAnomaly: () => void;
  dismissEmergencyBanner: () => void;
  toggleAudioMute: () => void;
  setHorizon: (horizon: 15 | 30 | 60) => void;
  setTrendMetric: (metricKey: 'ph' | 'dissolved_oxygen' | 'turbidity' | 'temperature') => void;
  verifyRecommendation: () => void;
  toggleAutoTracking: () => void;
  openDataModal: () => void;
  closeDataModal: () => void;
  addManualTelemetry: (values: { ph: number; doVal: number; turb: number; temp: number }) => void;
}

const WaterContext = createContext<WaterContextType | undefined>(undefined);

// Web Audio API Repeating Emergency Alarm Siren
function playEmergencyChimeSequence() {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();

    const playBeep = (freq: number, startTime: number, duration: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + startTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.7, ctx.currentTime + startTime + duration);

      gain.gain.setValueAtTime(0.2, ctx.currentTime + startTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + startTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(ctx.currentTime + startTime);
      osc.stop(ctx.currentTime + startTime + duration);
    };

    playBeep(932.33, 0, 0.25);
    playBeep(783.99, 0.28, 0.35);
  } catch {
    // Autoplay policy fallback
  }
}

export const WaterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [stations, setStations] = useState<WaterStation[]>(INITIAL_STATIONS);
  const [selectedStationId, setSelectedStationId] = useState<string>('st-01');
  const [metrics, setMetrics] = useState<MetricItem[]>(() => getInitialMetrics('st-01'));
  const [secondaryMetrics, setSecondaryMetrics] = useState<SecondaryMetricItem[]>(() => getSecondaryMetrics('st-01'));
  const [historyPoints, setHistoryPoints] = useState<TelemetryPoint[]>(() => generate36Points('ph'));
  const [selectedHorizon, setSelectedHorizon] = useState<15 | 30 | 60>(30);
  const [forecastData, setForecastData] = useState<ForecastData>(() => getInitialForecast(30));
  const [alerts, setAlerts] = useState<AlertItem[]>(INITIAL_ALERTS);
  const [isAutoStreaming, setIsAutoStreaming] = useState<boolean>(false);
  const [selectedTrendMetric, setSelectedTrendMetric] = useState<'ph' | 'dissolved_oxygen' | 'turbidity' | 'temperature'>('ph');
  const [isDataModalOpen, setIsDataModalOpen] = useState<boolean>(false);
  const [emergencyBanner, setEmergencyBanner] = useState<EmergencyBannerState | null>(null);
  const [isAudioMuted, setIsAudioMuted] = useState<boolean>(false);
  const [activeView, setActiveView] = useState<ViewMode>('dashboard');
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('isometric_2d');
  const [showAuraRings, setShowAuraRings] = useState<boolean>(true);
  const [isCruising, setIsCruising] = useState<boolean>(false);
  const [zoomLevel, setZoomLevel] = useState<number>(13.5);
  const [mapTileStyle, setMapTileStyle] = useState<MapTileStyle>('vector');

  const selectedStation = stations.find((s) => s.id === selectedStationId) || stations[0];

  // Synchronously switch station
  const selectStation = useCallback((stationId: string) => {
    setSelectedStationId(stationId);
    setCameraPreset('station_focus');
    setIsCruising(false);
    const newMetrics = getInitialMetrics(stationId);
    setMetrics(newMetrics);
    setSecondaryMetrics(getSecondaryMetrics(stationId));

    const currentMetricObj = {
      ph: newMetrics.find((m) => m.key === 'ph')?.value || 7.38,
      dissolved_oxygen: newMetrics.find((m) => m.key === 'dissolved_oxygen')?.value || 6.07,
      turbidity: newMetrics.find((m) => m.key === 'turbidity')?.value || 24.1,
      temperature: newMetrics.find((m) => m.key === 'temperature')?.value || 29.9,
    };
    const { score, label } = calculateWQI(currentMetricObj);

    setStations((prev) =>
      prev.map((st) => (st.id === stationId ? { ...st, wqiScore: score, wqiLabel: label } : st))
    );
  }, []);

  const applyNewTelemetry = useCallback((ph: number, doVal: number, turb: number, temp: number) => {
    const { score, label } = calculateWQI({ ph, dissolved_oxygen: doVal, turbidity: turb, temperature: temp });

    setStations((prev) =>
      prev.map((st) =>
        st.id === selectedStationId
          ? {
              ...st,
              wqiScore: score,
              wqiLabel: label,
              lastUpdated: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
            }
          : st
      )
    );

    setMetrics((prev) =>
      prev.map((m) => {
        let newVal = m.value;
        let delta = m.trend;
        if (m.key === 'ph') {
          delta = +(ph - m.value).toFixed(2);
          newVal = ph;
        } else if (m.key === 'dissolved_oxygen') {
          delta = +(doVal - m.value).toFixed(2);
          newVal = doVal;
        } else if (m.key === 'turbidity') {
          delta = +(turb - m.value).toFixed(1);
          newVal = turb;
        } else if (m.key === 'temperature') {
          delta = +(temp - m.value).toFixed(1);
          newVal = temp;
        }
        const updatedSpark = [...m.sparkline.slice(1), newVal];
        return { ...m, value: newVal, trend: delta, sparkline: updatedSpark };
      })
    );

    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    const newPoint: TelemetryPoint = {
      time: timeStr,
      ph,
      dissolved_oxygen: doVal,
      turbidity: turb,
      temperature: temp,
    };
    setHistoryPoints((prev) => [...prev.slice(1), newPoint]);
  }, [selectedStationId]);

  const triggerRandomRecord = useCallback(() => {
    const randomPh = +(7.2 + (Math.random() - 0.5) * 0.4).toFixed(2);
    const randomDo = +(5.8 + (Math.random() - 0.5) * 0.6).toFixed(2);
    const randomTurb = +(22 + (Math.random() - 0.5) * 4).toFixed(1);
    const randomTemp = +(29.5 + (Math.random() - 0.5) * 1).toFixed(1);

    applyNewTelemetry(randomPh, randomDo, randomTurb, randomTemp);
  }, [applyNewTelemetry]);

  const triggerAnomaly = useCallback(() => {
    const anomalyDo = 4.25;
    const anomalyTurb = 55.4;

    applyNewTelemetry(7.10, anomalyDo, anomalyTurb, 30.8);

    setForecastData((prev) => ({
      ...prev,
      riskScore: 78,
      riskStatus: 'Nguy cơ cao',
      riskDescription: `Phát hiện dị thường: Oxy hòa tan sụt giảm còn ${anomalyDo} mg/L, Độ đục vượt ngưỡng ${anomalyTurb} NTU.`,
      recommendation: {
        ...prev.recommendation,
        title: 'Cảnh báo dị thường khẩn cấp',
        statusText: 'Cần xử lý ngay',
        description: [
          'Kích hoạt bơm tuần hoàn tăng cường sục khí tại Trạm Cái Khế.',
          'Cử cán bộ chuyên trách lấy mẫu đối chứng trực tiếp.',
          'Phát thông báo cảnh báo ô nhiễm nguồn nước mặt khu vực hạ lưu.',
        ],
      },
    }));

    const nowStr = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
    
    const newAlert: AlertItem = {
      id: `alt-${Date.now()}`,
      timestamp: nowStr,
      title: 'Phát hiện sự cố chất lượng nước',
      subtitle: `Trạm ${selectedStation.name} · DO: ${anomalyDo} mg/L, Độ đục: ${anomalyTurb} NTU`,
      severity: 'critical',
    };
    setAlerts((prev) => [newAlert, ...prev]);

    setEmergencyBanner({
      isEmergency: true,
      stationName: selectedStation.name,
      title: 'CẢNH BÁO DỊ THƯỜNG KHẨN CẤP',
      subtitle: `Oxy hòa tan sụt giảm còn ${anomalyDo} mg/L (Dưới ngưỡng 5.0) & Độ đục đạt ${anomalyTurb} NTU tại Trạm ${selectedStation.name}.`,
      timestamp: nowStr,
    });
  }, [applyNewTelemetry, selectedStation.name]);

  const dismissEmergencyBanner = () => {
    setEmergencyBanner(null);
  };

  const toggleAudioMute = () => {
    setIsAudioMuted((prev) => !prev);
  };

  const zoomIn = () => {
    setZoomLevel((prev) => Math.min(18, prev + 1));
  };

  const zoomOut = () => {
    setZoomLevel((prev) => Math.max(10, prev - 1));
  };

  const resetCompass = () => {
    setCameraPreset('isometric_2d');
  };

  useEffect(() => {
    let interval: NodeJS.Timeout | undefined;
    if (emergencyBanner && !isAudioMuted) {
      playEmergencyChimeSequence();
      interval = setInterval(() => {
        playEmergencyChimeSequence();
      }, 2500);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [emergencyBanner, isAudioMuted]);

  useEffect(() => {
    let interval: NodeJS.Timeout | undefined;
    if (isAutoStreaming) {
      interval = setInterval(() => {
        triggerRandomRecord();
      }, 3000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isAutoStreaming, triggerRandomRecord]);

  const toggleAutoStreaming = () => setIsAutoStreaming((prev) => !prev);

  const setHorizon = (horizon: 15 | 30 | 60) => {
    setSelectedHorizon(horizon);
    setForecastData((prev) => getInitialForecast(horizon));
  };

  const verifyRecommendation = () => {
    setForecastData((prev) => ({
      ...prev,
      recommendation: {
        ...prev.recommendation,
        actionVerified: true,
        statusText: 'Đã xác nhận',
      },
    }));
  };

  const toggleAutoTracking = () => {
    setForecastData((prev) => ({
      ...prev,
      recommendation: {
        ...prev.recommendation,
        isAutoTracking: !prev.recommendation.isAutoTracking,
      },
    }));
  };

  const addManualTelemetry = (values: { ph: number; doVal: number; turb: number; temp: number }) => {
    applyNewTelemetry(values.ph, values.doVal, values.turb, values.temp);
    setIsDataModalOpen(false);
  };

  return (
    <WaterContext.Provider
      value={{
        stations,
        selectedStation,
        metrics,
        secondaryMetrics,
        historyPoints,
        forecastData,
        alerts,
        isAutoStreaming,
        selectedHorizon,
        selectedTrendMetric,
        isDataModalOpen,
        emergencyBanner,
        isAudioMuted,
        activeView,
        cameraPreset,
        showAuraRings,
        isCruising,
        zoomLevel,
        mapTileStyle,

        setActiveView,
        setCameraPreset,
        setMapTileStyle,
        toggleAuraRings: () => setShowAuraRings((prev) => !prev),
        toggleCruising: () => setIsCruising((prev) => !prev),
        zoomIn,
        zoomOut,
        resetCompass,
        selectStation,
        toggleAutoStreaming,
        triggerRandomRecord,
        triggerAnomaly,
        dismissEmergencyBanner,
        toggleAudioMute,
        setHorizon,
        setTrendMetric: setSelectedTrendMetric,
        verifyRecommendation,
        toggleAutoTracking,
        openDataModal: () => setIsDataModalOpen(true),
        closeDataModal: () => setIsDataModalOpen(false),
        addManualTelemetry,
      }}
    >
      {children}
    </WaterContext.Provider>
  );
};

export const useWater = () => {
  const context = useContext(WaterContext);
  if (!context) {
    throw new Error('useWater must be used within a WaterProvider');
  }
  return context;
};
