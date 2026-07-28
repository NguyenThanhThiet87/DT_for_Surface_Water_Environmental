import { useState, useEffect } from 'react';

/**
 * Animated Counter Hook for smooth telemetry number transitions
 */
export function useAnimatedNumber(targetValue: number, duration: number = 600): number {
  const [displayValue, setDisplayValue] = useState<number>(targetValue);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const initialValue = displayValue;
    const diff = targetValue - initialValue;

    if (Math.abs(diff) < 0.001) {
      setDisplayValue(targetValue);
      return;
    }

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const currentValue = +(initialValue + diff * progress).toFixed(2);

      setDisplayValue(currentValue);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    const animId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animId);
  }, [targetValue, duration]);

  return displayValue;
}

/**
 * WQI Threshold Color Mapping Utilities
 */
export function getWqiThresholdStyle(score: number): {
  badgeBg: string;
  textColor: string;
  glowClass: string;
  textGlowClass: string;
  borderColor: string;
  label: 'Tốt' | 'Khá' | 'Trung bình' | 'Kém' | 'Ô nhiễm nặng';
} {
  if (score >= 90) {
    return {
      badgeBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
      textColor: 'text-emerald-400',
      glowClass: 'glow-emerald',
      textGlowClass: 'text-glow-emerald',
      borderColor: 'border-emerald-500/40',
      label: 'Tốt',
    };
  } else if (score >= 76) {
    return {
      badgeBg: 'bg-teal-500/20 text-teal-300 border-teal-500/40',
      textColor: 'text-teal-400',
      glowClass: 'glow-cyan',
      textGlowClass: 'text-glow-cyan',
      borderColor: 'border-teal-500/40',
      label: 'Khá',
    };
  } else if (score >= 50) {
    return {
      badgeBg: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
      textColor: 'text-amber-400',
      glowClass: 'glow-amber',
      textGlowClass: 'text-amber-400',
      borderColor: 'border-amber-500/40',
      label: 'Trung bình',
    };
  } else {
    return {
      badgeBg: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
      textColor: 'text-rose-400',
      glowClass: 'glow-rose',
      textGlowClass: 'text-glow-rose',
      borderColor: 'border-rose-500/40',
      label: 'Ô nhiễm nặng',
    };
  }
}
