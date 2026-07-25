# TÀI LIỆU 04: ĐẶC TẢ HỆ THỐNG MOCK DATA VÀ SCRIPT MONGODB TWIN WATER MVP

> **Phiên bản:** 2.0 (Cập nhật cho Python/FastAPI & MongoDB)  
> **Ngày:** 25/07/2026  
> **Tác giả:** Backend Technical Lead  
> **Trạng thái:** [Đặc tả Kịch bản Mock & Seed Scripts]  

---

## 1. CHIẾN LƯỢC MOCK DATA (STATIC VS SIMULATED STRATEGY)

Hệ thống Twin Water MVP kết hợp giữa **Dữ liệu Seed Tĩnh (Historical Fixtures)** và **Dữ liệu Mô phỏng Theo Thời Gian Thực (Time-based Simulation)**:

```mermaid
flowchart TD
    A[Khởi động FastAPI Backend] --> B[Chạy scripts/seed_data.py]
    B --> C[Nạp Data Tĩnh từ scripts/fixtures/*.json vào MongoDB]
    C --> D{Chế độ Vận hành Demo}
    D -->|Mặc định| E[PA 1: Dữ liệu Tĩnh & Chờ Trigger Scenario]
    D -->|Tùy chọn Bật| F[PA 2: PyMongo Async Scheduler phát 30s/lần]
    
    E --> G[User Bấm Nút 'Tạo Tình huống Bất thường']
    G --> H[FastAPI gọi endpoint /api/v1/mock/trigger-anomaly]
    H --> I[Chèn 1 Document Đo vọt Ngưỡng vào MongoDB]
    I --> J[Alert Engine tạo 1 Document alert_events status NEW]
    J --> K[Dashboard Frontend tự động cập nhật]
```

* **Data Fixtures Tĩnh:** Khi kho dữ liệu rỗng, chạy script `python -m scripts.seed_data` để nạp 5 trạm, tài khoản Cán bộ trực và 36 bản ghi đo đạc lịch sử gần nhất cho mỗi trạm vào MongoDB.
* **On-Demand Scenario Trigger:** Khi người dùng tương tác trên màn hình demo (bấm nút "Tạo tình huống bất thường"), Frontend gọi API `POST /api/v1/mock/trigger-anomaly`. FastAPI Backend sẽ ghi trực tiếp 1 Document đo đạc bất thường vào MongoDB collection `water_quality_measurements` và khởi tạo 1 Document cảnh báo mới vào `alert_events`.

---

## 2. DỰ KIẾN CẤU TRÚC THƯ MỤC SCRIPTS VÀ FIXTURES

Cấu trúc thiết kế quản lý dữ liệu mẫu (dự kiến xây dựng trong dự án FastAPI):

```text
Twin_Water_Backend/
├── scripts/
│   ├── seed_data.py           # Script nạp dữ liệu mẫu ban đầu vào MongoDB
│   ├── reset_demo_data.py     # Script xóa và nạp lại trạng thái sạch cho demo
│   ├── generate_history.py    # Helper sinh 36 bản ghi thời gian mượt mà
│   └── fixtures/
│       ├── users.json         # Danh sách 2 tài khoản mẫu (Officer, Admin)
│       ├── water_bodies.json  # Danh sách 5 sông/kênh/rạch
│       ├── stations.json      # Danh sách 5 trạm quan trắc
│       ├── thresholds.json    # Cấu hình dải chuẩn thử nghiệm cho các trạm
│       └── scenarios.json     # Định nghĩa 5 kịch bản ô nhiễm giả lập
```

---

## 3. DANH MỤC KỊCH BẢN MÔ PHỎNG (SCENARIO CATALOGUE)

| Scenario ID | Tên kịch bản | Trạm ảnh hưởng | Thông số biến động | Dữ liệu đầu vào giả lập | Cảnh báo mong đợi trong MongoDB | Cách thức Reset |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **SC-01** | `NORMAL` | Tất cả 5 trạm | Tất cả 8 thông số | pH: 7.2 - 7.5<br>DO: 5.8 - 6.2 mg/L<br>Độ đục: 20 - 25 NTU<br>Nhiệt độ: 28 - 30°C | Điểm WQI: 90 - 98 (Tốt). Không có cảnh báo mới phát sinh. | Mặc định khi khởi tạo Seed |
| **SC-02** | `TURBIDITY_SURGE` | Cái Khế (`st-01`) | Độ đục (Turbidity) | Độ đục tăng vọt từ 24.1 NTU lên **70.4 NTU** trong 1 chu kỳ. | Cảnh báo mức **WARNING**: `"Độ đục tăng nhanh tại trạm Cái Khế (vượt 40%)"`. WQI giảm xuống ~70. | Gọi API `/mock/reset` |
| **SC-03** | `DO_DROP_CRITICAL` | Hưng Lợi (`st-03`) | Oxy hòa tan (DO) | DO giảm sâu từ 6.07 mg/L xuống **4.51 mg/L**, dự báo hạ xuống **3.36 mg/L** trong 30p. | Cảnh báo mức **DANGER**: `"DO dưới ngưỡng theo dõi tại trạm Hưng Lợi (4.51 mg/L)"`. WQI giảm xuống 58. | Gọi API `/mock/reset` |
| **SC-04** | `MULTIPLE_ABNORMAL` | Ô Môn (`st-05`) | DO & Độ đục | DO giảm xuống 4.2 mg/L, Độ đục tăng lên 85 NTU, TDS tăng lên 850 mg/L. | Cảnh báo mức **DANGER**: `"Cảnh báo đa thông số vượt ngưỡng tại Ô Môn"`. AI báo risk score 100/100. | Gọi API `/mock/reset` |
| **SC-05** | `STALE_STATION` | Ninh Kiều (`st-02`)| Không có bản ghi mới | Dừng sinh dữ liệu cho trạm Ninh Kiều quá 60 phút. | Trạng thái trạm đổi sang `OFFLINE`. Hiển thị nhãn `"Dữ liệu chưa cập nhật"`. | Khởi động lại Seed Script |

---

## 4. BẢO MẬT BỘ API MOCK TRONG FASTAPI (SECURITY & FEATURE FLAG)

> [!WARNING]
> Các endpoint sinh dữ liệu mock và reset database nếu để mở tự do trên môi trường thật có thể gây mất an toàn dữ liệu.

1. **Feature Flag Control:** Bộ Router `/api/v1/mock/*` được kiểm soát bởi cấu hình Pydantic Settings `ENABLE_MOCK_ENDPOINTS: bool = False`. Nếu thiết lập `False` (Production), FastAPI sẽ không mount router này hoặc trả về lỗi `HTTP 404 Not Found`.
2. **Xác thực truy cập:** Thao tác gọi API Trigger bất thường hoặc Reset dữ liệu yêu cầu gửi kèm HTTP Header `X-Demo-Bypass-Key` hoặc JWT Access Token có role `ADMIN`.
3. **Audit Log:** Mọi hành động trigger scenario hoặc reset dữ liệu qua API đều được tự động chèn 1 document vết vào MongoDB collection `audit_logs` với actor là `"DEMO_OPERATOR"`.
