# TÀI LIỆU 08: KẾ HOẠCH TRIỂN KHAI VÀ WORKSTREAMS TWIN WATER MVP

> **Phiên bản:** 3.0 (Cập nhật Phân chia Workstreams Monorepo Backend & Frontend)  
> **Ngày:** 25/07/2026  
> **Tác giả:** Project Manager & Technical Lead  
> **Trạng thái:** [Kế hoạch Thực thi Kỹ thuật]  

---

## 1. KHÓA CÔNG NGHỆ VÀ CẤU TRÚC MONOREPO

Dự án **Twin Water MVP** được triển khai theo cấu trúc Monorepo với 3 thành phần độc lập trong `docker-compose.yml` gốc:

* **Backend App (`backend/`):** Python 3.11+, FastAPI, Pydantic v2, PyMongo Async API, Pytest.
* **Database Service (`mongodb`):** MongoDB 6.0+ Container.
* **Frontend App (`frontend/`):** Codebase giao diện mới (React/Vite hoặc Vue/Next.js) do đội Frontend tự khởi tạo sau khi chốt framework.

---

## 2. PHÂN CHIA 3 WORKSTREAMS ĐỘC LẬP

```mermaid
gantt
    title Kế hoạch Triển khai 3 Workstreams Song Song
    dateFormat  YYYY-MM-DD
    section Backend Workstream
    Khởi tạo backend/ & MongoDB Container        :be_1, 2026-08-01, 2d
    Setup PyMongo Async & Mongo Seed Data        :be_2, after be_1, 2d
    Phát triển Backend Core Read APIs             :be_3, after be_2, 4d
    Phát triển Alert Engine & Verification APIs  :be_4, after be_3, 4d
    Phát triển Mock Anomaly Trigger & Reset API  :be_5, after be_4, 2d
    section Frontend Workstream
    Chốt Framework & Khởi tạo frontend/ Codebase :fe_1, 2026-08-03, 2d
    Xây dựng Design System & Layout Dashboard    :fe_2, after fe_1, 3d
    Xây dựng WQI Gauge, Metric Cards & Chart SVG :fe_3, after fe_2, 4d
    Xây dựng Widget AI Forecast & Alert Modal    :fe_4, after fe_3, 4d
    section Integration Workstream
    Chốt API Contract & Cấu hình CORS Header     :it_1, 2026-08-01, 2d
    Đấu nối Frontend - Backend APIs              :it_2, 2026-08-11, 4d
    Kiểm thử E2E & Chạy Docker Compose Gốc      :it_3, after it_2, 3d
```

---

## 3. CHI TIẾT DANH MỤC WORKPACKAGES THEO WORKSTREAM

### 3.1. Backend Workstream (`backend/`)
| WP ID | Tên công việc | Phụ thuộc | Effort | Priority |
| :--- | :--- | :--- | :--- | :--- |
| **WP-BE-01** | Khởi tạo thư mục `backend/`, cấu hình FastAPI, Pydantic Settings & Dockerfile | Không | **S** (1d) | P0 |
| **WP-BE-02** | Khởi tạo PyMongo Async MongoClient Manager & Python Seed Script (`scripts/seed_data.py`) | WP-BE-01 | **M** (2d) | P0 |
| **WP-BE-03** | Triển khai Domain Auth (JWT Login & `require_role` dependency) | WP-BE-02 | **S** (2d) | P0 |
| **WP-BE-04** | Triển khai Domain Stations & Measurements (`GET /stations`, `/measurements/latest`, `/history`) | WP-BE-02 | **M** (3d) | P0 |
| **WP-BE-05** | Triển khai Domain Forecasts (Mock AI Trajectories 15/30/60m) | WP-BE-04 | **S** (2d) | P0 |
| **WP-BE-06** | Triển khai Domain Alerts (`GET /alerts`, `POST /alerts/{id}/verify`) | WP-BE-04 | **L** (4d) | P0 |
| **WP-BE-07** | Triển khai Domain Notifications & Audit Logs | WP-BE-06 | **M** (2d) | P0 |
| **WP-BE-08** | Triển khai Domain Mock Scenarios (`/trigger-anomaly`, `/reset`) | WP-BE-06 | **S** (2d) | P0 |
| **WP-BE-09** | Viết Pytest Suite cho Backend APIs | WP-BE-08 | **M** (3d) | P0 |

### 3.2. Frontend Workstream (`frontend/`)
| WP ID | Tên công việc | Phụ thuộc | Effort | Priority |
| :--- | :--- | :--- | :--- | :--- |
| **WP-FE-01** | Khởi tạo thư mục `frontend/` codebase mới (React/Vite), Dockerfile & package.json | Chốt Framework | **S** (1d) | P0 |
| **WP-FE-02** | Xây dựng Layout Dashboard, Topbar, Filter Select & Metric Cards UI | WP-FE-01 | **M** (3d) | P0 |
| **WP-FE-03** | Xây dựng Component Biểu đồ SVG 36 bản ghi (vẽ lại động theo API response) | WP-FE-02 | **M** (3d) | P0 |
| **WP-FE-04** | Xây dựng Widget AI Forecast, Trajectory Chart & Recommendations Card | WP-FE-02 | **M** (2d) | P0 |
| **WP-FE-05** | Xây dựng Alerts Panel List & Nút bấm "Tạo tình huống bất thường" | WP-FE-02 | **S** (2d) | P0 |
| **WP-FE-06** | Xây dựng Modal Popup Xác minh Cảnh báo (Confirm/Reject + nhập lý do) & Soạn Thông báo | WP-FE-05 | **L** (4d) | P0 |
| **WP-FE-07** | Quản lý State tập trung, xử lý Loading / Error / Stale Data States | WP-FE-06 | **M** (2d) | P1 |

### 3.3. Integration Workstream (Toàn dự án & Docker Compose)
| WP ID | Tên công việc | Phụ thuộc | Effort | Priority |
| :--- | :--- | :--- | :--- | :--- |
| **WP-INT-01**| Ban hành API Contract chuẩn tại `Docs/Design/05_API_Contract.md` | Không | **S** (1d) | P0 |
| **WP-INT-02**| Cấu hình CORS Middleware trong FastAPI Backend cho phép kết nối từ Frontend | WP-BE-01 | **S** (1d) | P0 |
| **WP-INT-03**| Đấu nối hoàn chỉnh Frontend mới với Backend APIs | WP-BE-08, WP-FE-06 | **L** (4d) | P0 |
| **WP-INT-04**| Viết `docker-compose.yml` tại root quản lý 3 containers (`backend`, `frontend`, `mongodb`) | WP-BE-01, WP-FE-01 | **S** (2d) | P0 |
| **WP-INT-05**| Kiểm thử Nghiệm thu E2E theo 10 kịch bản nghiệp vụ đầu-cuối trên Docker Compose | WP-INT-03, WP-INT-04 | **M** (3d) | P0 |

---

## 4. BÀN GIAO API BACKEND THEO ĐỢT (API DELIVERY DROPS)

Đội Backend sẽ bàn giao các nhóm API theo 3 Đợt để Đội Frontend tích hợp cuốn chiếu:

* **Đợt 1 (Ngày 5): Core Read APIs** -> `GET /stations`, `/measurements/latest`, `/auth/login`.  
  *-> Đội FE tích hợp Topbar, Station Select, WQI Gauge & 8 Metric Cards.*
* **Đợt 2 (Ngày 8): Chart & AI Forecast APIs** -> `GET /measurements/history`, `/forecast`.  
  *-> Đội FE tích hợp Trend Panel SVG Chart & AI Decision Widget.*
* **Đợt 3 (Ngày 12): Workflow & Demo APIs** -> `GET /alerts`, `POST /verify`, `POST /notifications`, `POST /mock/trigger-anomaly`.  
  *-> Đội FE hoàn thiện Alerts Panel, Modal Xác minh & Nút Kích hoạt kịch bản bất thường.*

---

## 5. DOCKER COMPOSE VÀ KIỂM THỬ E2E

### 5.1. Cấu hình Docker Compose gốc
File `docker-compose.yml` ở thư mục gốc khởi chạy đồng thời:
- `backend`: Build từ `backend/Dockerfile`, port `8000`.
- `frontend`: Build từ `frontend/Dockerfile`, port `3000`.
- `mongodb`: Image `mongo:6.0`, port `27017`.

### 5.2. Kịch bản Kiểm thử Nghiệm thu E2E
Toàn bộ dự án được nghiệm thu khi chạy mượt mà 10 bước trên môi trường Docker Compose:
1. Mở trình duyệt truy cập `http://localhost:3000`.
2. Đăng nhập tài khoản Cán bộ trực.
3. Xem Dashboard trạm Cái Khế (WQI 98, DO 6.07 mg/L).
4. Chuyển đổi chọn trạm Ninh Kiều, kiểm tra số liệu tải đúng theo trạm.
5. Quay lại Cái Khế, chuyển tab biểu đồ pH, DO, Độ đục (đường SVG vẽ lại đúng).
6. Bấm nút "Tạo một tình huống bất thường".
7. Giao diện tự động nhảy WQI xuống 58 (Cảnh báo), AI báo Risk Score 100/100.
8. Kiểm tra Hộp thư cảnh báo có sự cố mới phát sinh.
9. Click vào Cảnh báo mở Modal, chọn Xác nhận và nhập kết luận xử lý.
10. Soạn bản tin Thông báo mô phỏng, nhấn Phát hành và kiểm tra bản tin chuyển sang trạng thái `PUBLISHED`.
