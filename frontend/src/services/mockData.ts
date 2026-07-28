import {
  WaterStation,
  MetricItem,
  SecondaryMetricItem,
  TelemetryPoint,
  ForecastData,
  AlertItem,
} from '../types/water';

export const INITIAL_STATIONS: WaterStation[] = [
  {
    id: 'st-01',
    code: 'CT-SW-01',
    name: 'Cái Khế',
    area: 'Mặt nước Sông Hậu (Cụm Cái Khế)',
    statusText: 'Phao quan trắc mặt nước',
    status: 'active',
    wqiScore: 98,
    wqiLabel: 'Tốt',
    lastUpdated: '15:00',
    lat: 10.0465, // Exact match confirmed by user!
    lng: 105.7872,
    position3D: [10, 0, -5],
  },
  {
    id: 'st-02',
    code: 'CT-SW-02',
    name: 'Ninh Kiều',
    area: 'Mặt nước Ngã 3 Bến Ninh Kiều',
    statusText: 'Phao quan trắc mặt nước',
    status: 'active',
    wqiScore: 84,
    wqiLabel: 'Khá',
    lastUpdated: '14:58',
    lat: 10.0335, // Exact mid-river water at Bến Ninh Kiều river mouth
    lng: 105.7865,
    position3D: [2, 0, 10],
  },
  {
    id: 'st-03',
    code: 'CT-SW-03',
    name: 'Hưng Lợi',
    area: 'Mặt nước Sông Cần Thơ (Cầu Hưng Lợi)',
    statusText: 'Cảnh báo chỉ số',
    status: 'warning',
    wqiScore: 72,
    wqiLabel: 'Trung bình',
    lastUpdated: '14:55',
    lat: 10.0165, // Exact mid-river blue water under Cầu Hưng Lợi
    lng: 105.7680,
    position3D: [-18, 0, 28],
  },
  {
    id: 'st-04',
    code: 'CT-SW-04',
    name: 'Cái Răng',
    area: 'Mặt nước Sông Cần Thơ (Chợ nổi Cái Răng)',
    statusText: 'Phao quan trắc mặt nước',
    status: 'active',
    wqiScore: 88,
    wqiLabel: 'Tốt',
    lastUpdated: '14:52',
    lat: 10.0015, // Exact mid-river blue water at Cầu Cái Răng / Chợ nổi Cái Răng
    lng: 105.7485,
    position3D: [-38, 0, 50],
  },
  {
    id: 'st-05',
    code: 'CT-SW-05',
    name: 'Ô Môn',
    area: 'Mặt nước Sông Hậu Thượng lưu',
    statusText: 'Phao quan trắc mặt nước',
    status: 'active',
    wqiScore: 91,
    wqiLabel: 'Tốt',
    lastUpdated: '14:50',
    lat: 10.1145, // Exact mid-river Sông Hậu big blue water channel at Ô Môn
    lng: 105.6360,
    position3D: [65, 0, -55],
  },
];

export const getInitialMetrics = (stationId: string): MetricItem[] => {
  const baseMap: { [id: string]: { ph: number; doVal: number; turb: number; temp: number } } = {
    'st-01': { ph: 7.38, doVal: 6.07, turb: 24.1, temp: 29.9 },
    'st-02': { ph: 7.15, doVal: 5.65, turb: 31.2, temp: 30.1 },
    'st-03': { ph: 6.85, doVal: 4.82, turb: 44.8, temp: 30.8 },
    'st-04': { ph: 7.22, doVal: 5.92, turb: 28.5, temp: 29.7 },
    'st-05': { ph: 7.45, doVal: 6.25, turb: 21.0, temp: 29.4 },
  };

  const curr = baseMap[stationId] || baseMap['st-01'];

  return [
    {
      key: 'ph',
      name: 'pH',
      value: curr.ph,
      unit: '',
      standard: 'QCVN 08-MT:2015 (6.5 – 8.5)',
      trend: -0.03,
      sparkline: [7.42, 7.41, 7.4, 7.39, 7.38],
    },
    {
      key: 'dissolved_oxygen',
      name: 'DO (Oxy hòa tan)',
      value: curr.doVal,
      unit: 'mg/L',
      standard: 'Mức B1 ≥ 5.0 mg/L',
      trend: -0.15,
      sparkline: [6.32, 6.25, 6.18, 6.12, curr.doVal],
    },
    {
      key: 'turbidity',
      name: 'Độ đục',
      value: curr.turb,
      unit: 'NTU',
      standard: 'Mức B1 ≤ 50 NTU',
      trend: 1.2,
      sparkline: [21.5, 22.1, 23.0, 23.8, curr.turb],
    },
    {
      key: 'temperature',
      name: 'Nhiệt độ',
      value: curr.temp,
      unit: '°C',
      standard: 'Khí hậu nhiệt đới 25 – 32 °C',
      trend: 0.2,
      sparkline: [29.2, 29.4, 29.6, 29.7, curr.temp],
    },
  ];
};

export const getSecondaryMetrics = (stationId: string): SecondaryMetricItem[] => {
  return [
    { key: 'bod5', name: 'BOD5', value: 8.4, unit: 'mg/L', standard: 'QCVN ≤ 15 mg/L' },
    { key: 'cod', name: 'COD', value: 18.2, unit: 'mg/L', standard: 'QCVN ≤ 30 mg/L' },
    { key: 'tss', name: 'TSS', value: 34.0, unit: 'mg/L', standard: 'QCVN ≤ 50 mg/L' },
    { key: 'nh4', name: 'Ammonium (NH4+)', value: 0.42, unit: 'mg/L', standard: 'QCVN ≤ 0.9 mg/L' },
  ];
};

export const generate36Points = (metricKey: string): TelemetryPoint[] => {
  const points: TelemetryPoint[] = [];
  const now = new Date();

  for (let i = 35; i >= 0; i--) {
    const t = new Date(now.getTime() - i * 15 * 60 * 1000);
    const timeStr = `${t.getHours().toString().padStart(2, '0')}:${t.getMinutes().toString().padStart(2, '0')}`;
    const basePh = 7.35 + Math.sin(i * 0.3) * 0.15;
    const baseDo = 6.1 - Math.cos(i * 0.2) * 0.3;
    const baseTurb = 24.0 + Math.sin(i * 0.4) * 3.5;
    const baseTemp = 29.8 + Math.cos(i * 0.1) * 0.6;

    points.push({
      time: timeStr,
      ph: +basePh.toFixed(2),
      dissolved_oxygen: +baseDo.toFixed(2),
      turbidity: +baseTurb.toFixed(1),
      temperature: +baseTemp.toFixed(1),
    });
  }

  return points;
};

export const getInitialForecast = (horizonMinutes: 15 | 30 | 60): ForecastData => {
  const horizonFactor = horizonMinutes / 30;

  return {
    horizonMinutes,
    riskScore: Math.round(18 * horizonFactor),
    riskStatus: 'An toàn',
    riskDescription: `Trong ${horizonMinutes} phút tới, chất lượng nước tại Trạm Cái Khế dự báo duy trì ổn định trong ngưỡng cho phép (QCVN 08-MT:2015/BTNMT).`,
    trajectory: [
      { timeLabel: 'Hiện tại', value: 6.07 },
      { timeLabel: `+${Math.round(horizonMinutes * 0.33)}p`, value: 5.98 },
      { timeLabel: `+${Math.round(horizonMinutes * 0.66)}p`, value: 5.88 },
      { timeLabel: `+${horizonMinutes}p`, value: 5.79 },
    ],
    estimates: [
      { paramKey: 'ph', name: 'pH', forecastValue: 7.35, currentValue: 7.38, delta: -0.03, confidence: 92 },
      { paramKey: 'do', name: 'DO (mg/L)', forecastValue: 5.79, currentValue: 6.07, delta: -0.28, confidence: 88 },
      { paramKey: 'turbidity', name: 'Độ đục (NTU)', forecastValue: 26.5, currentValue: 24.1, delta: 2.4, confidence: 85 },
      { paramKey: 'temperature', name: 'Nhiệt độ (°C)', forecastValue: 30.2, currentValue: 29.9, delta: 0.3, confidence: 94 },
    ],
    recommendation: {
      title: 'Khuyến nghị vận hành chuẩn',
      statusText: 'Khuyên dùng',
      description: [
        'Duy trì tần suất sục khí oxy tự động tại Trạm Cái Khế.',
        'Tiếp tục theo dõi biến động độ đục do dòng triều Sông Hậu.',
        'Sẵn sàng kích hoạt kịch bản ứng phó nếu DO sụt dưới 5.0 mg/L.',
      ],
      actionVerified: false,
      isAutoTracking: true,
    },
  };
};

export const INITIAL_ALERTS: AlertItem[] = [
  {
    id: 'alt-01',
    timestamp: '14:45',
    title: 'Biến động nhẹ độ đục',
    subtitle: 'Trạm Hưng Lợi · Độ đục đạt 44.8 NTU do triều cường dâng',
    severity: 'warning',
  },
  {
    id: 'alt-02',
    timestamp: '14:30',
    title: 'Kiểm tra định kỳ cảm biến DO',
    subtitle: 'Trạm Ninh Kiều · Đạt chuẩn hiệu chuẩn tự động',
    severity: 'info',
  },
  {
    id: 'alt-03',
    timestamp: '13:15',
    title: 'Cập nhật thông số thủy văn',
    subtitle: 'Trạm Cái Khế · Tốc độ dòng chảy 0.45 m/s',
    severity: 'info',
  },
];
