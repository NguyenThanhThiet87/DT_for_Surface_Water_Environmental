export type Language = 'vi' | 'en';

export const translations = {
  vi: {
    // Header
    systemName: 'TwinWater',
    systemSubtitle: 'Quan trắc môi trường nước mặt Digital Twin',
    dashboardView: 'Dashboard Tổng quan',
    map3DView: 'Bản đồ 2.5D Digital Twin',
    onlineStatus: 'Hệ thống trực tuyến',

    // ControlBar
    breadcrumbMain: 'Digital Twin',
    breadcrumbSub: 'Quan trắc nước mặt',
    mainTitle: 'Tổng quan chất lượng nước',
    mainSubtitle: 'Theo dõi dữ liệu mô phỏng theo thời gian thực và thử các kịch bản cảnh báo.',
    addManualData: '+ Nhập dữ liệu',
    randomRecord: '🔄 Random một bản ghi',
    startAutoStream: '🟢 Phát dữ liệu tự động',
    pauseAutoStream: 'Tạm dừng tự động',
    selectStationLabel: 'TRẠM QUAN TRẮC',
    areaLabel: 'Khu vực',
    lastUpdatedLabel: 'Cập nhật',
    simulationDataTag: 'DỮ LIỆU MÔ PHỎNG',

    // Hero WQI Card
    wqiTitle: 'Chất lượng nước',
    wqiSub: 'CHỈ SỐ TỔNG HỢP',
    wqiDesc: 'Điểm số mô phỏng từ các thông số tức thời, chỉ dùng để thử nghiệm giao diện.',
    good: 'Tốt',
    moderate: 'Trung bình',
    poor: 'Kém / Ô nhiễm',

    // Metrics
    phName: 'Độ pH mặt nước',
    doName: 'Oxy hòa tan (DO)',
    turbName: 'Độ đục (Turbidity)',
    tempName: 'Nhiệt độ nước',

    // AI Section
    aiTitle: 'Trợ lý ra quyết định AI',
    aiSub: 'TRỢ LÝ RA QUYẾT ĐỊNH',
    aiDesc: 'Phân tích xu hướng dữ liệu mô phỏng và ước tính nguy cơ trước khi vượt ngưỡng.',
    aiHorizonLabel: 'AI MÔ PHỎNG',
    mins: 'phút',
    riskScoreLabel: 'MỨC RỦI RO DỰ BÁO',
    forecastEstTitle: 'Dự báo theo thông số',
    estimatesLabel: 'GIÁ TRỊ ƯỚC TÍNH',
    recTitle: 'KHUYẾN NGHỊ ƯU TIÊN',
    actionVerified: 'Đã ghi nhận',
    verifyAction: 'Ghi nhận khuyến nghị',
    autoTrackingActive: 'Đang theo dõi tự động',
    autoTrackingInactive: 'Theo dõi tự động',

    // Trend Chart
    trendTitle: 'Xu hướng quan trắc',
    trendSub: '36 BẢN GHI GẦN NHẤT',
    currentValueAt: 'Giá trị hiện tại tại',

    // Alerts
    alertsTitle: 'Cảnh báo gần đây',
    alertsSub: 'THEO THỜI GIAN THỰC',
    triggerAnomalyBtn: 'Tạo một tình huống bất thường',

    // Station Network
    stationNetTitle: 'Tình trạng các trạm',
    stationNetSub: 'MẠNG LƯỚI THÍ ĐIỂM',
    connected: 'đang kết nối',

    // Secondary Metrics
    secondaryTitle: 'Chi tiết bản ghi mới nhất',
    secondarySub: 'THÔNG SỐ BỔ SUNG',

    // Map HUD
    hudSelectStation: 'GOOGLE MAPS 2.5D ISOMETRIC · CHỌN TRẠM',
    hudHint: 'Góc nhìn 2.5D Isometric Aerial Bản đồ Dòng sông kiểu Google Maps',
    cruiseStart: '▶ Bay Dọc Sông Hậu',
    cruisePause: 'Tạm dừng Bay River Cruise',
    isometric2D: '2.5D Isometric',
    nav3D: 'Dẫn đường 3D',
    stationFocus: 'Cận cảnh trạm',
    auraRings: 'Vòng Aura 3D',
    zoomIn: 'Phóng to (+)',
    zoomOut: 'Thu nhỏ (-)',
    resetCompass: 'Đặt lại la bàn',

    // Data Modal
    modalTitle: 'Nhập dữ liệu quan trắc',
    cancel: 'Hủy bỏ',
    submit: 'Ghi nhận dữ liệu',
  },
  en: {
    // Header
    systemName: 'TwinWater',
    systemSubtitle: 'Surface Water Digital Twin Monitoring',
    dashboardView: 'Dashboard Overview',
    map3DView: '2.5D Digital Twin Map',
    onlineStatus: 'System Online',

    // ControlBar
    breadcrumbMain: 'Digital Twin',
    breadcrumbSub: 'Surface Water Monitoring',
    mainTitle: 'Water Quality Overview',
    mainSubtitle: 'Monitor real-time simulated data and experiment with alert scenarios.',
    addManualData: '+ Enter Telemetry',
    randomRecord: '🔄 Randomize Record',
    startAutoStream: '🟢 Start Auto Streaming',
    pauseAutoStream: 'Pause Streaming',
    selectStationLabel: 'MONITORING STATION',
    areaLabel: 'Area',
    lastUpdatedLabel: 'Updated',
    simulationDataTag: 'SIMULATION DATA',

    // Hero WQI Card
    wqiTitle: 'Water Quality Index',
    wqiSub: 'COMPOSITE INDEX',
    wqiDesc: 'Simulated score calculated from instantaneous sensor parameters.',
    good: 'Good',
    moderate: 'Moderate',
    poor: 'Poor / Polluted',

    // Metrics
    phName: 'Surface Water pH',
    doName: 'Dissolved Oxygen (DO)',
    turbName: 'Turbidity',
    tempName: 'Water Temperature',

    // AI Section
    aiTitle: 'AI Decision Support System',
    aiSub: 'DECISION SUPPORT',
    aiDesc: 'Analyze simulation data trends and estimate risks prior to threshold breaches.',
    aiHorizonLabel: 'AI SIMULATION',
    mins: 'mins',
    riskScoreLabel: 'FORECAST RISK LEVEL',
    forecastEstTitle: 'Parameter Forecast Estimates',
    estimatesLabel: 'ESTIMATED VALUES',
    recTitle: 'PRIORITY RECOMMENDATION',
    actionVerified: 'Acknowledged',
    verifyAction: 'Acknowledge Recommendation',
    autoTrackingActive: 'Auto Tracking Active',
    autoTrackingInactive: 'Enable Auto Tracking',

    // Trend Chart
    trendTitle: 'Telemetry Trends',
    trendSub: 'LAST 36 RECORDS',
    currentValueAt: 'Current value at',

    // Alerts
    alertsTitle: 'Recent Alerts',
    alertsSub: 'REALTIME FEED',
    triggerAnomalyBtn: 'Simulate Anomaly Scenario',

    // Station Network
    stationNetTitle: 'Station Network Status',
    stationNetSub: 'PILOT NETWORK',
    connected: 'connected',

    // Secondary Metrics
    secondaryTitle: 'Latest Record Details',
    secondarySub: 'SUPPLEMENTARY METRICS',

    // Map HUD
    hudSelectStation: 'GOOGLE MAPS 2.5D ISOMETRIC · SELECT STATION',
    hudHint: '2.5D Isometric Aerial Google Maps River View',
    cruiseStart: '▶ Cruise Sông Hậu',
    cruisePause: 'Pause River Cruise',
    isometric2D: '2.5D Isometric',
    nav3D: '3D Navigation',
    stationFocus: 'Station Zoom',
    auraRings: '3D Aura Rings',
    zoomIn: 'Zoom In (+)',
    zoomOut: 'Zoom Out (-)',
    resetCompass: 'Reset Compass',

    // Data Modal
    modalTitle: 'Manual Data Entry',
    cancel: 'Cancel',
    submit: 'Submit Telemetry',
  },
};
