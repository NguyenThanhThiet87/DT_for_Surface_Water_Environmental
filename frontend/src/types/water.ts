export type StationStatus = 'active' | 'warning' | 'offline';

export interface WaterStation {
  id: string;
  code: string;
  name: string;
  area: string;
  statusText: string;
  status: StationStatus;
  wqiScore: number;
  wqiLabel: 'Tốt' | 'Khá' | 'Trung bình' | 'Kém' | 'Ô nhiễm nặng';
  lastUpdated: string;
  lat: number;
  lng: number;
  position3D: [number, number, number];
}

export interface MetricItem {
  key: 'ph' | 'dissolved_oxygen' | 'turbidity' | 'temperature';
  name: string;
  unit?: string;
  value: number;
  standard: string;
  trend: number;
  sparkline: number[];
}

export interface SecondaryMetricItem {
  key: string;
  name: string;
  value: number;
  unit: string;
  standard: string;
}

export interface TelemetryPoint {
  time: string;
  ph: number;
  dissolved_oxygen: number;
  turbidity: number;
  temperature: number;
}

export interface ForecastTrajectoryPoint {
  timeLabel: string;
  value: number;
}

export interface ParameterEstimate {
  paramKey: string;
  name: string;
  confidence: number; // e.g. 88%
  currentValue: number;
  forecastValue: number;
  delta: number;
  unit?: string;
}

export interface AIRecommendation {
  title: string;
  description: string[];
  actionVerified: boolean;
  isAutoTracking: boolean;
  statusText: string;
}

export interface ForecastData {
  riskScore: number;
  riskStatus: string;
  riskDescription: string;
  horizonMinutes: 15 | 30 | 60;
  trajectory: ForecastTrajectoryPoint[];
  estimates: ParameterEstimate[];
  recommendation: AIRecommendation;
}

export interface AlertItem {
  id: string;
  timestamp: string;
  title: string;
  subtitle: string;
  severity: 'info' | 'warning' | 'critical';
}
