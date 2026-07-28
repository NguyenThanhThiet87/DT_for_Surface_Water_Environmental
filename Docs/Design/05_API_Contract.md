# TÀI LIỆU 05: THIẾT KẾ API CONTRACT CHI TIẾT TWIN WATER MVP (FASTAPI & MONGODB)

> **Phiên bản:** 2.0  
> **Ngày:** 25/07/2026  
> **Tác giả:** FastAPI Backend Technical Lead  
> **Trạng thái:** [Đặc tả API Contract Baseline]  

---

## 1. QUY CHUẨN KỸ THUẬT CHUNG (API CONVENTIONS)

* **Framework:** Python FastAPI (`pydantic.BaseModel` v2)
* **Base Path:** `/api/v1`
* **Định dạng truyền nhận:** `application/json`
* **Múi giờ Chuẩn hóa:** ISO 8601 UTC+7 (Định dạng: `YYYY-MM-DDTHH:mm:ss+07:00`)
* **Public ID Strategy:** Tất cả thuộc tính ID trả về client đều sử dụng dạng **String Readable ID** (e.g. `station_id: "st-01"`, `alert_id: "alt-caikhe-001"`). KHÔNG trả trực tiếp BSON `ObjectId` (`_id`) ra bên ngoài API.
* **Xác thực Authentication:** HTTP Header `Authorization: Bearer <JWT_ACCESS_TOKEN>`.
* **Response Envelope chuẩn:**
```json
{
  "success": true,
  "data": {},
  "error": null,
  "meta": {
    "timestamp": "2026-07-25T17:46:00+07:00"
  }
}
```
* **Error Response Envelope chuẩn (HTTP 4xx / 5xx):**
```json
{
  "success": false,
  "data": null,
  "error": {
    "code": "ALERT_ALREADY_VERIFIED",
    "message": "Cảnh báo này đã được xác minh trước đó.",
    "details": []
  },
  "meta": {
    "timestamp": "2026-07-25T17:46:00+07:00"
  }
}
```

---

## 2. DANH MỤC API INVENTORY

| API ID | Method | Path | Role yêu cầu | Mục đích nghiệp vụ |
| :--- | :--- | :--- | :--- | :--- |
| **API-AUTH-01** | `POST` | `/api/v1/auth/login` | Public | Đăng nhập hệ thống lấy JWT Access Token |
| **API-DASH-01** | `GET` | `/api/v1/dashboard/summary` | Cán bộ / Admin | Lấy tổng quan số liệu WQI, số trạm kết nối, đếm cảnh báo |
| **API-STAT-01** | `GET` | `/api/v1/stations` | Cán bộ / Admin | Lấy danh sách 5 trạm quan trắc thí điểm |
| **API-STAT-02** | `GET` | `/api/v1/stations/{id}` | Cán bộ / Admin | Lấy chi tiết thông tin 1 trạm |
| **API-MEAS-01** | `GET` | `/api/v1/stations/{id}/measurements/latest` | Cán bộ / Admin | Lấy bản ghi đo đạc mới nhất (8 thông số) |
| **API-MEAS-02** | `GET` | `/api/v1/stations/{id}/measurements/history` | Cán bộ / Admin | Lấy 36 bản ghi lịch sử phục vụ vẽ biểu đồ xu hướng |
| **API-FCST-01** | `GET` | `/api/v1/stations/{id}/forecast` | Cán bộ / Admin | Lấy thông tin dự báo sớm AI mô phỏng (Trajectory 15/30/60m) |
| **API-ALRT-01** | `GET` | `/api/v1/alerts` | Cán bộ / Admin | Lấy danh sách các cảnh báo gần đây từ MongoDB |
| **API-ALRT-02** | `GET` | `/api/v1/alerts/{id}` | Cán bộ / Admin | Lấy chi tiết hồ sơ bằng chứng của 1 cảnh báo |
| **API-VERF-01** | `POST` | `/api/v1/alerts/{id}/verify` | Cán bộ | Xác minh cảnh báo: Chọn Xác nhận (`CONFIRMED`) hoặc Bác bỏ (`REJECTED`) |
| **API-NOTF-01** | `POST` | `/api/v1/notifications` | Cán bộ | Soạn và Phát hành bản tin thông báo mô phỏng (`PUBLISHED`) |
| **API-NOTF-02** | `GET` | `/api/v1/notifications` | Cán bộ / Admin | Danh sách các bản tin thông báo mô phỏng đã phát hành |
| **API-MCK-01** | `POST` | `/api/v1/mock/trigger-anomaly` | Dev / Demo Key | Kích hoạt tình huống bất thường phục vụ demo |
| **API-MCK-02** | `POST` | `/api/v1/mock/reset` | Admin / Dev Key | Reset toàn bộ MongoDB về trạng thái Seed sạch |

---

## 3. PAYLOAD VÀ RESPONSE SCHEMAS MẪU

### 3.1. `GET /api/v1/stations/{id}/measurements/latest`
* **Response 200 OK:**
```json
{
  "success": true,
  "data": {
    "station_id": "st-01",
    "station_code": "CT-SW-01",
    "station_name": "Cái Khế",
    "measured_at": "2026-07-25T17:46:00+07:00",
    "status": "ONLINE",
    "wqi_score": 98,
    "wqi_status": "GOOD",
    "metrics": {
      "ph": { "value": 7.38, "unit": "", "status": "NORMAL", "safe_range": "6.5 - 8.5" },
      "dissolved_oxygen": { "value": 6.07, "unit": "mg/L", "status": "NORMAL", "safe_range": "> 5.0" },
      "turbidity": { "value": 24.1, "unit": "NTU", "status": "NORMAL", "safe_range": "< 50" },
      "temperature": { "value": 29.9, "unit": "°C", "status": "NORMAL", "safe_range": "25 - 32" },
      "conductivity": { "value": 728.0, "unit": "µS/cm", "status": "NORMAL", "safe_range": "< 1500" },
      "tds": { "value": 371.0, "unit": "mg/L", "status": "NORMAL", "safe_range": "< 1000" },
      "orp": { "value": 206.0, "unit": "mV", "status": "NORMAL", "safe_range": "150 - 300" },
      "water_level": { "value": 1.83, "unit": "m", "status": "NORMAL", "safe_range": "Theo trạm" }
    },
    "quality_flag": "VALID",
    "source_type": "MOCK"
  },
  "error": null,
  "meta": { "timestamp": "2026-07-25T17:46:05+07:00" }
}
```

---

### 3.2. `POST /api/v1/alerts/{id}/verify`
* **Request Body (Khi Bác bỏ):**
```json
{
  "action": "REJECT",
  "rejection_reason": "Cảm biến bị bám bẩn làm sai lệch kết quả đo, đã cho kiểm tra lại thực địa."
}
```
* **Request Body (Khi Xác nhận):**
```json
{
  "action": "CONFIRM",
  "conclusion": "Xác nhận hiện tượng ô nhiễm đục gia tăng do sạt lở bờ sông."
}
```
* **Response 200 OK:**
```json
{
  "success": true,
  "data": {
    "alert_id": "alt-caikhe-20260725-001",
    "status": "CONFIRMED",
    "assigned_officer_id": "usr-01",
    "conclusion": "Xác nhận hiện tượng ô nhiễm đục gia tăng...",
    "updated_at": "2026-07-25T17:48:00+07:00"
  },
  "error": null,
  "meta": { "timestamp": "2026-07-25T17:48:01+07:00" }
}
```
