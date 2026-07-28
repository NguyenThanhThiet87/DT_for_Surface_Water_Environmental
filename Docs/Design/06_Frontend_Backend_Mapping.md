# TÀI LIỆU 06: ĐẶC TẢ ĐỒNG BỘ DỮ LIỆU FRONTEND – BACKEND VÀ MAPPING PROTOTYPE TWIN WATER MVP

> **Phiên bản:** 2.0  
> **Ngày:** 25/07/2026  
> **Tác giả:** Lead System Analyst & Frontend Architect  
> **Trạng thái:** [Đặc tả Tích hợp Giao diện tương lai]  

---

> [!IMPORTANT]
> **DISCLAIMER BẮT BUỘC VỀ FRONTEND DEMO PROTOTYPE:**
> Link frontend `https://twinwater-monitor-2026.tahis-december9759.chatgpt.site/` hiện tại là **Prototype do BA xây dựng** nhằm minh họa ý tưởng giao diện và luồng tương tác nghiệp vụ dự kiến.  
> **Đội phát triển chưa bắt đầu triển khai codebase Frontend chính thức.**  
> Tài liệu này sử dụng prototype của BA làm nguồn tham khảo UI/UX để định nghĩa các yêu cầu component, thuộc tính dữ liệu và API tương ứng mà đội Frontend chính thức sẽ cần xây dựng trong tương lai; **tuyệt đối không xem prototype là source code sản phẩm hay codebase cần sửa chữa lỗi.**

---

## 1. BẢNG MAPPING PROTOTYPE WIDGET VỚI BACKEND REST API

Dưới đây là bảng đặc tả các component mà **đội Frontend chính thức sẽ xây dựng**, mapping tương ứng với thông tin trên BA Prototype và API của FastAPI Backend:

| Gợi ý UI từ BA Prototype | Ý nghĩa nghiệp vụ | Frontend Component chính thức cần xây | API Backend tương ứng | Thuộc tính Response (JSON Field) | Tần suất Refresh |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Topbar - Live Clock** | Thời gian thực hệ thống | `HeaderClock` | Không gọi API | Native JavaScript `new Date()` | 1 giây (Client-side) |
| **Topbar - User Profile** | Tên & Role người dùng | `UserProfileWidget` | `GET /api/v1/auth/me` | `data.user.full_name`, `role` | Load 1 lần sau Đăng nhập |
| **Control Strip - Filter Select** | Dropdown chọn trạm | `StationSelectFilter` | `GET /api/v1/stations` | Mảng `data[].station_id`, `name`, `code` | Load 1 lần khi truy cập trang |
| **Control Strip - Station Meta** | Trạng thái trạm & Mới dữ liệu | `StationMetaBar` | `GET /api/v1/stations/{id}/measurements/latest` | `data.status`, `data.measured_at` | Polling mỗi 10s |
| **Overview Card - WQI Gauge** | Điểm số WQI & Trạng thái | `WQIGaugeCard` | `GET /api/v1/stations/{id}/measurements/latest` | `data.wqi_score`, `data.wqi_status` | Polling mỗi 10s |
| **4 Metric Cards (pH, DO, Turb, Temp)** | Trị số 4 thông số chính | `MetricCardsGrid` | `GET /api/v1/stations/{id}/measurements/latest` | `data.metrics.ph.value`, `data.metrics.dissolved_oxygen.value`... | Polling mỗi 10s |
| **AI Decision - Horizon Tabs** | Chọn mốc thời gian dự báo | `ForecastHorizonTabs` | `GET /api/v1/stations/{id}/forecast` | Query `horizon_minutes=15\|30\|60` | On-click đổi tab |
| **AI Decision - Trajectory** | Xu hướng 4 mốc thời gian | `TrajectoryChartWidget` | `GET /api/v1/stations/{id}/forecast` | Mảng `data.trajectory[]` | Theo Horizon / Polling 10s |
| **AI Decision - Recommendation** | Đề xuất khuyến nghị AI | `AIRecommendationCard` | `GET /api/v1/stations/{id}/forecast` | `data.recommendation.title`, `description` | Theo Horizon / Polling 10s |
| **Trend Panel - Biểu đồ chính** | Biểu đồ SVG 36 bản ghi | `TrendLineChart` | `GET /api/v1/stations/{id}/measurements/history` | Mảng `data.points[]` (`measured_at`, `value`) | On-click đổi tab thông số |
| **Alerts Panel - Recent Alerts** | Danh sách Cảnh báo gần đây | `RecentAlertsList` | `GET /api/v1/alerts` | Mảng `data[]` (`alert_id`, `risk_level`, `created_at`...) | Polling mỗi 15s |
| **Station Panel - Pilot Network** | Danh sách 5 trạm & WQI | `PilotStationList` | `GET /api/v1/stations` | Mảng `data[].wqi_score` | Load cùng danh sách trạm |
| **Secondary Panel - Metrics** | 4 thông số phụ (EC, TDS...) | `SecondaryMetricsGrid` | `GET /api/v1/stations/{id}/measurements/latest` | `data.metrics.conductivity.value`... | Polling mỗi 10s |

---

## 2. GHI NHẬN TỪ PROTOTYPE ĐỂ TRÁNH LỖI KHI XÂY DỰNG FRONTEND CHÍNH THỨC

Qua quan sát các tương tác trên BA Prototype, đội phát triển Frontend chính thức cần lưu ý **tránh lặp lại các vấn đề không đồng bộ** sau đây:

| STT | Quan sát từ BA Prototype (Prototype Observation) | Ý nghĩa nghiệp vụ | Yêu cầu đối với Codebase Frontend chính thức |
| -- | ----------------------------------------------- | ----------------- | -------------------------------------------- |
| **1** | **WQI chưa đồng bộ giữa các widget** | Khi bấm trigger bất thường, WQI ở Overview Card hạ xuống 58 nhưng ở Station Panel Cái Khế vẫn ghi điểm 91. | **Yêu cầu Frontend chính thức:** Tất cả các component hiển thị WQI của cùng một trạm bắt buộc phải binding chung vào 1 mảng State / Context nhận từ API `GET /api/v1/stations`. |
| **2** | **Biểu đồ SVG không vẽ lại khi đổi tab** | Bấm chọn tab DO hay Nhiệt độ thì đồ thị đường SVG vẫn giữ nguyên hình dạng mẫu của pH. | **Yêu cầu Frontend chính thức:** Viết hàm render lại đường `<polyline>` hoặc sử dụng thư viện Chart (Recharts/Chart.js) phản hồi linh hoạt với mảng `points` nhận từ API. |
| **3** | **Đổi trạm chưa trigger re-fetch** | Chọn trạm Ô Môn ở dropdown thì tiêu đề đổi nhưng biểu đồ bên dưới vẫn giữ mốc số liệu cũ. | **Yêu cầu Frontend chính thức:** Khi chọn trạm mới, hệ thống phải tự động kích hoạt re-fetch cho cả 3 API (`latest`, `history`, `forecast`). |
| **4** | **Nút "Ghi nhận khuyến nghị" chưa gửi API** | Bấm nút chỉ làm đổi nhãn bằng state tạm tại client. | **Yêu cầu Frontend chính thức:** Khi click nút này, Frontend phải gửi request `POST /api/v1/alerts/{id}/verify` để ghi nhận vào MongoDB. |
| **5** | **Thiếu Modal Xác minh & Phát hành** | Prototype mới chỉ có nút bấm tĩnh, chưa có form nhập lý do Bác bỏ hay form phát hành thông báo. | **Yêu cầu Frontend chính thức:** Xây dựng Modal Popup tương tác hoàn chỉnh cho luồng Xác minh Cảnh báo & Phát hành Thông báo mô phỏng theo chuẩn BRD. |

---

## 3. LỘ TRÌNH TÍCH HỢP CHO ĐỘI FRONTEND TƯƠNG LAI

```mermaid
gantt
    title Lộ trình Xây dựng Frontend Chính thức dựa trên FastAPI Contract
    dateFormat  YYYY-MM-DD
    section Phase 1: Setup & Core
    Khởi tạo Codebase Frontend mới (React/Vite) :fe_1, 2026-08-05, 2d
    Tích hợp Auth & Base Layout                :fe_2, after fe_1, 2d
    Tích hợp Station Select & Metric Cards      :fe_3, after fe_2, 3d
    section Phase 2: Dynamic Views
    Tích hợp Dynamic SVG Trend Chart (36 points):fe_4, after fe_3, 3d
    Tích hợp Widget AI Forecast & Trajectories  :fe_5, after fe_4, 2d
    section Phase 3: Workflows
    Tích hợp Alerts List & Trigger Anomaly      :fe_6, after fe_5, 3d
    Xây dựng Modal Verify & Notification Form   :fe_7, after fe_6, 4d
```
