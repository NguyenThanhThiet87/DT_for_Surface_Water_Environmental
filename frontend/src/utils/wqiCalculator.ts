import { MetricItem } from '../types/water';

export function calculateWQI(metrics: {
  ph: number;
  dissolved_oxygen: number;
  turbidity: number;
  temperature: number;
}): { score: number; label: 'Tốt' | 'Khá' | 'Trung bình' | 'Kém' | 'Ô nhiễm nặng' } {
  // Simplified WQI estimation algorithm for UI simulation
  let score = 100;

  // pH optimal range: 6.5 - 8.5
  if (metrics.ph < 6.5) {
    score -= (6.5 - metrics.ph) * 15;
  } else if (metrics.ph > 8.5) {
    score -= (metrics.ph - 8.5) * 15;
  }

  // DO optimal: > 5.0 mg/L
  if (metrics.dissolved_oxygen < 5.0) {
    score -= (5.0 - metrics.dissolved_oxygen) * 20;
  }

  // Turbidity optimal: < 50 NTU
  if (metrics.turbidity > 50) {
    score -= (metrics.turbidity - 50) * 0.5;
  }

  // Temperature optimal: 25 - 32 °C
  if (metrics.temperature < 25) {
    score -= (25 - metrics.temperature) * 2;
  } else if (metrics.temperature > 32) {
    score -= (metrics.temperature - 32) * 3;
  }

  const finalScore = Math.max(10, Math.min(100, Math.round(score)));

  let label: 'Tốt' | 'Khá' | 'Trung bình' | 'Kém' | 'Ô nhiễm nặng' = 'Tốt';
  if (finalScore >= 90) label = 'Tốt';
  else if (finalScore >= 76) label = 'Khá';
  else if (finalScore >= 50) label = 'Trung bình';
  else if (finalScore >= 26) label = 'Kém';
  else label = 'Ô nhiễm nặng';

  return { score: finalScore, label };
}
