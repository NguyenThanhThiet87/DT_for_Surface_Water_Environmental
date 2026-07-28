# TÀI LIỆU 03: THIẾT KẾ DOMAIN MODEL VÀ MONGODB DATABASE CHI TIẾT TWIN WATER MVP

> **Phiên bản:** 2.0 (Viết lại hoàn toàn cho MongoDB)  
> **Ngày:** 25/07/2026  
> **Tác giả:** MongoDB Database Architect & FastAPI Lead  
> **Trạng thái:** [Quyết định chính thức - MongoDB Schema]  

---

## 1. PHÂN TÍCH DOMAIN MODEL VÀ EMBEDDING VS REFERENCE STRATEGY

Hệ thống Twin Water MVP được thiết kế theo mô hình Document-Oriented của **MongoDB**, nhóm dữ liệu theo truy vấn đọc (Read-heavy Dashboard Query Pattern) nhằm tối ưu hiệu năng lấy dữ liệu trong 1 chuyến I/O.

### 1.1. Sơ đồ Thực thể và Quan hệ Document (Mermaid)

```mermaid
erDiagram
    users ||--o{ alert_events : "verifies"
    water_bodies ||--o{ monitoring_stations : "contains"
    monitoring_stations ||--o{ water_quality_measurements : "records"
    monitoring_stations ||--o{ threshold_configs : "has"
    monitoring_stations ||--o{ alert_events : "triggers"
    alert_events ||--o| notification_mocks : "generates"

    users {
        string _id PK
        string user_id "Public String ID"
        string username
        string role "OFFICER / ADMIN"
    }

    water_bodies {
        string _id PK
        string water_body_id "Public ID"
        string name
        string type
    }

    monitoring_stations {
        string _id PK
        string station_id "Public ID (st-01)"
        string code "CT-SW-01"
        string name "Cái Khế"
        string water_body_id FK
        object location "GeoJSON Point [lng, lat]"
        string status "ONLINE / OFFLINE"
    }

    water_quality_measurements {
        string _id PK
        string observation_id "obs-caikhe-001"
        string station_id FK
        datetime measured_at "UTC Timestamp"
        object metrics "Embedded 8 Parameters"
        int wqi_score
        string wqi_level
        string quality_flag "VALID / SUSPECT"
        string source_type "MOCK"
    }

    threshold_configs {
        string _id PK
        string station_id FK
        object parameters "Embedded Threshold Ranges"
    }

    alert_events {
        string _id PK
        string alert_id "alt-20260725-001"
        string incident_code
        string station_id FK
        string parameter_code
        string status "NEW / VERIFYING / CONFIRMED / REJECTED"
        object evidence_snapshot "Embedded AI Forecast & 7 Records"
        array status_history "Embedded Audit Array"
    }

    notification_mocks {
        string _id PK
        string notification_id "ntf-001"
        string alert_id FK
        string title
        string affected_area
        string status "DRAFT / PUBLISHED"
    }
```

### 1.2. Phân tích Quyết định Embedding vs Reference

| Thực thể liên quan | Quyết định Kỹ thuật | Lý do thiết kế MongoDB |
| :--- | :--- | :--- |
| **8 Thông số đo đạc (`metrics`)** | **EMBEDDED** trong `water_quality_measurements` | Cả 8 thông số được đo cùng một thời điểm tại trạm. Embedding cả 8 chỉ số vào 1 Document giúp lấy Snapshot tức thời cho Dashboard chỉ trong **1 query duy nhất**. |
| **Lịch sử đổi trạng thái Cảnh báo (`status_history`)** | **EMBEDDED** trong `alert_events` | Mỗi cảnh báo chỉ trải qua tối đa 4-5 lần đổi trạng thái trong vòng đời. Kích thước mảng rất nhỏ (< 1KB), nhúng trực tiếp vào Document `alert_events` giúp lấy trọn vẹn Audit Trail mà không cần `$lookup`. |
| **Bằng chứng dự báo AI (`evidence_snapshot`)** | **EMBEDDED** trong `alert_events` | Cố định bằng chứng dữ liệu lúc phát sinh cảnh báo để phục vụ Cán bộ thẩm định không bị thay đổi theo thời gian. |
| **Trạm quan trắc (`monitoring_stations`)** | **REFERENCE** qua `station_id` | Danh mục trạm có vòng đời độc lập, tần suất đọc cao. Không nhúng toàn bộ thông tin trạm vào hàng triệu document đo đạc để tránh lãng phí dung lượng. |
| **Bản tin thông báo (`notification_mocks`)** | **SEPARATE COLLECTION** (Reference `alert_id`) | Bản tin thông báo cho người dân chỉ tạo ra khi cảnh báo đã `CONFIRMED`. Tách collection giúp độc lập quy trình duyệt bản tin. |

---

## 2. DỰ BÁO VÀ THIẾT KẾ CẤU TRÚC MEASUREMENT MODEL

So sánh 2 phương án mô hình hóa dữ liệu đo đạc theo thời gian trong MongoDB:

* **Phương án A — Document chứa Snapshot đầy đủ (Full Snapshot Document):** Mỗi Document lưu 1 bản ghi đo tại một thời điểm gồm cả 8 thông số (`metrics: { ph: 7.38, dissolved_oxygen: 6.07, turbidity: 24.1... }`).
* **Phương án B — Document theo từng Parameter (Parameter-per-Document):** Mỗi Document chỉ lưu 1 giá trị của 1 thông số (Ví dụ: 1 doc cho pH, 1 doc cho DO).

> [!TIP]
> **Khuyên dùng cho Twin Water MVP (`[Confirmed Technical Decision]`):**  
> Chọn **Phương án A (Full Snapshot Document)**.  
> **Lý do:** Dashboard UDT cần hiển thị 8 thông số cùng lúc của trạm. Phương án A chỉ cần fetch 1 document mới nhất hoặc 36 documents lịch sử. Nếu chọn Phương án B sẽ tốn `36 x 8 = 288` documents và phải dùng Aggregation `$group` phức tạp để gom lại.

---

## 3. ĐẶC TẢ CHI TIẾT CÁC MONGODB COLLECTIONS

### 3.1. Collection `users`
Lưu trữ tài khoản người dùng đăng nhập hệ thống.

* **JSON Schema Validator đề xuất:**
```json
{
  "$jsonSchema": {
    "bsonType": "object",
    "required": ["user_id", "username", "password_hash", "full_name", "role"],
    "properties": {
      "user_id": { "bsonType": "string" },
      "username": { "bsonType": "string" },
      "password_hash": { "bsonType": "string" },
      "full_name": { "bsonType": "string" },
      "role": { "enum": ["OFFICER", "ADMIN"] }
    }
  }
}
```

### 3.2. Collection `monitoring_stations`
Danh mục 5 trạm quan trắc thí điểm tại ĐBSCL.

* **Document Sample:**
```json
{
  "_id": { "$oid": "66a21f8e1234567890abcdef" },
  "station_id": "st-01",
  "code": "CT-SW-01",
  "name": "Cái Khế",
  "water_body_id": "wb-01",
  "water_body_name": "Sông Hậu",
  "location": {
    "type": "Point",
    "coordinates": [105.7831, 100.0452] // [Longitude, Latitude]
  },
  "status": "ONLINE",
  "last_updated_at": { "$date": "2026-07-25T10:46:00Z" },
  "is_deleted": false
}
```

### 3.3. Collection `water_quality_measurements`
Collection chính lưu trữ chuỗi thời gian đo đạc mô phỏng (TimeSeries Data).

* **Document Sample:**
```json
{
  "_id": { "$oid": "66a21f8e1234567890abcdeg" },
  "observation_id": "obs-caikhe-20260725-174600",
  "station_id": "st-01",
  "station_code": "CT-SW-01",
  "measured_at": { "$date": "2026-07-25T10:46:00Z" },
  "source_type": "MOCK",
  "scenario_id": "SC-03",
  "metrics": {
    "ph": 6.88,
    "dissolved_oxygen": 4.51,
    "temperature": 29.7,
    "turbidity": 70.4,
    "conductivity": 921.0,
    "tds": 470.0,
    "orp": 179.0,
    "water_level": 1.81,
    "battery_voltage": 12.4
  },
  "quality_flag": "VALID",
  "wqi_score": 58,
  "wqi_level": "WARNING"
}
```

### 3.4. Collection `alert_events`
Lưu vết các sự cố Cảnh báo sớm, bằng chứng AI và vòng đời xác minh.

* **Document Sample:**
```json
{
  "_id": { "$oid": "66a21f8e1234567890abcdeh" },
  "alert_id": "alt-caikhe-20260725-001",
  "incident_code": "ALT-20260725-001",
  "station_id": "st-01",
  "station_name": "Cái Khế",
  "parameter_code": "dissolved_oxygen",
  "trigger_value": 4.51,
  "predicted_value": 3.36,
  "risk_score": 100,
  "confidence_percent": 73,
  "risk_level": "DANGER",
  "status": "CONFIRMED",
  "assigned_officer_id": "usr-01",
  "conclusion": "Xác nhận hiện tượng thiếu oxy cục bộ do ô nhiễm đục gia tăng.",
  "rejection_reason": null,
  "evidence_snapshot": {
    "trajectory": [
      { "time_offset": "+0m", "value": 4.51 },
      { "time_offset": "+10m", "value": 4.13 },
      { "time_offset": "+20m", "value": 3.74 },
      { "time_offset": "+30m", "value": 3.36 }
    ],
    "recent_7_readings_avg_do": 4.85
  },
  "status_history": [
    {
      "old_status": null,
      "new_status": "NEW",
      "actor_id": "SYSTEM_ALERT_ENGINE",
      "changed_at": { "$date": "2026-07-25T10:46:05Z" },
      "note": "Tự động phát hiện DO giảm sâu dưới ngưỡng 5.0 mg/L"
    },
    {
      "old_status": "NEW",
      "new_status": "CONFIRMED",
      "actor_id": "usr-01",
      "changed_at": { "$date": "2026-07-25T10:48:12Z" },
      "note": "Cán bộ Nguyễn Văn A đã xác nhận cảnh báo"
    }
  ],
  "created_at": { "$date": "2026-07-25T10:46:05Z" }
}
```

### 3.5. Collection `notification_mocks`
Lưu trữ các bản tin thông báo người dân mô phỏng.

* **Document Sample:**
```json
{
  "_id": { "$oid": "66a21f8e1234567890abcdei" },
  "notification_id": "ntf-caikhe-001",
  "alert_id": "alt-caikhe-20260725-001",
  "title": "Thông báo cảnh báo sớm chất lượng nước mặt tại phường Cái Khế",
  "affected_area": "Khu vực Sông Hậu đoạn qua phường Cái Khế",
  "description": "Nồng độ Oxy hòa tan hạ thấp xuống 4.51 mg/L và có xu hướng tiếp tục giảm.",
  "recommendations": "Các hộ nuôi trồng thủy sản tạm thời tăng cường quạt nước tạo oxy.",
  "status": "PUBLISHED",
  "publisher_id": "usr-01",
  "published_at": { "$date": "2026-07-25T10:50:00Z" }
}
```

---

## 4. CHIẾN LƯỢC TỐI ƯU INDEX (INDEX STRATEGY)

Để đảm bảo các truy vấn Dashboard và Cảnh báo đạt thời gian phản hồi `< 50ms`, các Index sau được bắt buộc thiết lập:

```python
# 1. Measurements: Tối ưu cho truy vấn 36 bản ghi biểu đồ theo trạm
db.water_quality_measurements.create_index(
    [("station_id", 1), ("measured_at", -1)],
    name="idx_station_measured_desc"
)

# 2. Measurements: Tối ưu cho truy vấn bản ghi mới nhất (Latest Snapshot)
db.water_quality_measurements.create_index(
    [("station_id", 1), ("quality_flag", 1), ("measured_at", -1)],
    name="idx_latest_valid_measurement"
)

# 3. Stations: Tìm trạm theo code hoặc trạng thái
db.monitoring_stations.create_index([("code", 1)], unique=True)
db.monitoring_stations.create_index([("location", "2dsphere")]) # Hỗ trợ GeoJSON

# 4. Alerts: Tối ưu lọc danh sách cảnh báo theo trạng thái và thời gian
db.alert_events.create_index(
    [("status", 1), ("created_at", -1)],
    name="idx_alerts_status_created"
)
db.alert_events.create_index([("station_id", 1), ("status", 1)])

# 5. Notifications: Tìm bản tin phát hành theo alert_id
db.notification_mocks.create_index([("alert_id", 1)], unique=True)
```

---

## 5. STRATEGY ĐỊNH DANH (IDENTIFIER STRATEGY)

* **Document Internal Key (`_id`):** Sử dụng chuẩn MongoDB BSON `ObjectId`.
* **Public Business ID (`station_id`, `alert_id`, `observation_id`):** Dùng định dạng **String Readable ID** (Ví dụ: `st-01`, `alt-caikhe-001`, `obs-20260725-001`).
* **Lý do:** Giúp API Response đẹp, dễ đọc trên Frontend, tránh phụ thuộc cứng vào định dạng ObjectId BSON của MongoDB khi giao tiếp với Client.
