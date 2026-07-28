# TÀI LIỆU 09: ĐẶC TẢ CẤU TRÚC REPOSITORY TỔNG THỂ VÀ MÃ NGUỒN FASTAPI BACKEND (TWIN WATER REPOSITORY AND FASTAPI BACKEND STRUCTURE)

> **Phiên bản:** 2.0 (Cập nhật Cấu trúc Monorepo Tách biệt Backend & Frontend)  
> **Ngày:** 25/07/2026  
> **Tác giả:** Senior Solution Architect & FastAPI Lead  
> **Trạng thái:** [Tiêu chuẩn Cấu trúc Repository & Mã nguồn]  

---

## 1. MÔ HÌNH REPOSITORY TỔNG THỂ (MONOREPO STRUCTURE)

Dự án **Twin Water – Water Quality Monitoring System MVP** được tổ chức theo mô hình **Monorepo** với các ứng dụng độc lập, phân tách hoàn toàn giữa mã nguồn Backend và Frontend:

```text
Twin_Water/
├── backend/                       # Toàn bộ mã nguồn Python / FastAPI Backend & MongoDB Engine
├── frontend/                      # Toàn bộ mã nguồn Giao diện chính thức do Đội Frontend khởi tạo mới
├── Docs/                          # BRD, Báo cáo Phân tích, Hồ sơ Thiết kế Kỹ thuật & API Contract
├── Diagram/                       # Use Case Diagram, Activity Diagram & các sơ đồ kiến trúc
├── infrastructure/                # Cấu hình Nginx reverse proxy, CI/CD pipeline, SSL & Deployment
├── scripts/                       # Scripts tiện ích chung ở cấp độ toàn bộ dự án
├── docker-compose.yml             # Orchestration khởi chạy đồng thời Backend, Frontend & MongoDB
├── .env.example                   # Biến môi trường mẫu dùng chung cho Docker Compose
├── .gitignore                     # Git ignore các file tạm, log, node_modules, .venv
└── README.md                      # Tài liệu hướng dẫn cài đặt và vận hành tổng thể dự án
```

> [!IMPORTANT]
> **Ranh giới Mã nguồn Frontend:**  
> Link demo `https://twinwater-monitor-2026.tahis-december9759.chatgpt.site/` là **Prototype do BA tạo** dùng để tham khảo yêu cầu nghiệp vụ và ý tưởng giao diện UI/UX.  
> **Tuyệt đối KHÔNG sao chép prototype này vào thư mục `frontend/`.** Đội phát triển Frontend sẽ tự khởi tạo một codebase mới sạch sẽ (React/Vite hoặc Vue/Next.js) dựa trên API Contract tại Tài liệu 05.

---

## 2. CẤU TRÚC CHI TIẾT MÃ NGUỒN BACKEND (`backend/`)

Toàn bộ mã nguồn Backend được đặt tại `Twin_Water/backend/`, áp dụng phong cách tổ chức Domain-Oriented từ `zhanymkanov/fastapi-best-practices`, được điều chỉnh tối ưu cho **MongoDB (PyMongo Async API)**:

```text
backend/
├── src/
│   ├── auth/                      # Domain Quản lý Đăng nhập & JWT Access Token
│   │   ├── router.py              # Endpoints /api/v1/auth/login, /me
│   │   ├── schemas.py             # Pydantic LoginRequest, TokenResponse schemas
│   │   ├── models.py              # User MongoDB document model
│   │   ├── service.py             # Business logic xác thực & hash mật khẩu
│   │   ├── repository.py          # PyMongo Async queries cho collection 'users'
│   │   ├── dependencies.py        # FastAPI Depends (get_current_user, require_role)
│   │   ├── constants.py           # User roles, JWT constants
│   │   ├── exceptions.py          # Domain-specific auth exceptions
│   │   └── utils.py               # Crypto helpers
│   │
│   ├── stations/                  # Domain Quản lý Trạm quan trắc & Vùng nước
│   │   ├── router.py              # Endpoints /api/v1/stations
│   │   ├── schemas.py             # StationResponse, StationListResponse
│   │   ├── models.py              # Station & WaterBody document models
│   │   ├── service.py             # Business logic trạm quan trắc
│   │   ├── repository.py          # PyMongo Async queries cho 'monitoring_stations'
│   │   ├── dependencies.py        # get_station_by_id dependency
│   │   ├── constants.py           # Station status enums
│   │   └── exceptions.py          # StationNotFoundException
│   │
│   ├── measurements/              # Domain Quản lý Số liệu quan trắc (Time-series)
│   │   ├── router.py              # Endpoints /api/v1/stations/{id}/measurements/*
│   │   ├── schemas.py             # MeasurementLatestResponse, MeasurementHistoryResponse
│   │   ├── models.py              # MeasurementDocument model (Full Snapshot)
│   │   ├── service.py             # Lấy 36 bản ghi lịch sử, tính delta
│   │   └── repository.py          # PyMongo Async aggregation & queries cho 'water_quality_measurements'
│   │
│   ├── forecasts/                 # Domain AI Forecast Mô phỏng
│   │   ├── router.py              # Endpoint /api/v1/stations/{id}/forecast
│   │   ├── schemas.py             # ForecastResponse, TrajectoryPointSchema
│   │   └── service.py             # Logic tính toán nộ suy Trajectories (15/30/60m)
│   │
│   ├── alerts/                    # Domain Sự cố Cảnh báo & Luồng Xác minh
│   │   ├── router.py              # Endpoints /api/v1/alerts, /alerts/{id}/verify
│   │   ├── schemas.py             # AlertResponse, AlertVerifyRequest
│   │   ├── models.py              # AlertEvent & AlertStatusHistory document models
│   │   ├── service.py             # Alert Engine & Workflow xác minh (CONFIRMED/REJECTED)
│   │   ├── repository.py          # PyMongo Async queries cho 'alert_events'
│   │   └── exceptions.py          # AlertAlreadyVerifiedException
│   │
│   ├── notifications/             # Domain Bản tin Thông báo mô phỏng
│   │   ├── router.py              # Endpoints /api/v1/notifications
│   │   ├── schemas.py             # NotificationCreateRequest, NotificationResponse
│   │   ├── models.py              # NotificationMock document model
│   │   ├── service.py             # Soạn thảo & Phát hành bản tin (PUBLISHED)
│   │   └── repository.py          # PyMongo Async queries cho 'notification_mocks'
│   │
│   ├── mock_scenarios/            # Domain Kịch bản Mock & Demo Tools
│   │   ├── router.py              # Endpoints /api/v1/mock/trigger-anomaly, /reset
│   │   ├── schemas.py             # ScenarioTriggerRequest
│   │   ├── service.py             # Ghi nhận kịch bản bất thường vào MongoDB
│   │   └── dependencies.py        # verify_demo_bypass_key dependency
│   │
│   ├── audit_logs/                # Domain Nhật ký vết thao tác
│   │   ├── models.py              # AuditLog document model
│   │   ├── repository.py          # PyMongo Async queries cho 'audit_logs'
│   │   └── service.py             # Async logger function (log_action)
│   │
│   ├── database/                  # Quản lý Kết nối và Khởi tạo MongoDB
│   │   ├── client.py              # Quản lý PyMongo AsyncMongoClient connection lifecycle
│   │   ├── collections.py         # Utility lấy PyMongo Async Collection references
│   │   ├── indexes.py             # Tự động tạo Compound Indexes khi FastAPI startup
│   │   ├── validators.py          # Áp dụng MongoDB JSON Schema Validators
│   │   └── dependencies.py        # get_db_client FastAPI dependency
│   │
│   ├── common/                    # Shared Schemas & Common Utilities
│   │   ├── schemas.py             # ResponseEnvelope, ErrorEnvelope, PaginationMeta
│   │   ├── exceptions.py          # Global API Exception Classes
│   │   ├── error_handlers.py      # Exception handlers đăng ký với FastAPI app
│   │   ├── pagination.py          # Pagination helper functions
│   │   ├── datetime.py            # Utility format ISO 8601 UTC+7
│   │   └── utils.py               # Generic non-business helper functions
│   │
│   ├── config.py                  # Pydantic BaseSettings (Đọc biến môi trường backend/.env)
│   ├── logging.py                 # Cấu hình Logging cho FastAPI
│   └── main.py                    # Entry point FastAPI App & Lifespan Event Handlers
│
├── tests/                         # Pytest Suite dành riêng cho Backend
│   ├── unit/                      # Unit tests cho Service logic
│   ├── integration/               # Integration tests với MongoDB test database
│   ├── e2e/                       # API End-to-End tests
│   ├── fixtures/                  # Pytest fixtures (test db client, sample tokens)
│   └── conftest.py                # Setup Pytest async event loop
│
├── scripts/                       # Scripts dành riêng cho Backend
│   ├── seed_data.py               # Python script nạp 5 trạm, tài khoản, 36 bản ghi seed
│   ├── reset_demo_data.py         # Python script làm sạch MongoDB demo
│   ├── create_indexes.py          # Script tạo indexes thủ công
│   ├── apply_validators.py        # Script áp dụng JSON Schema Validation
│   ├── generate_measurements.py   # Script sinh dữ liệu đo đạc ngẫu nhiên
│   └── fixtures/                  # Dữ liệu JSON mẫu (users.json, stations.json...)
│
├── requirements/                  # Quản lý Dependencies Python
│   ├── base.txt                   # fastapi, pydantic, pymongo, uvicorn, pydantic-settings
│   ├── dev.txt                    # pytest, httpx, ruff, mypy
│   └── prod.txt                   # gunicorn, uvloop
│
├── Dockerfile                     # Multi-stage Dockerfile cho Python FastAPI App
├── .env.example                   # Biến môi trường mẫu của Backend
├── .gitignore                     # Gitignore Python (.venv, __pycache__, .pytest_cache)
├── pyproject.toml                 # Cấu hình ruff, mypy
├── pytest.ini                     # Cấu hình pytest
└── README.md                      # Hướng dẫn chạy riêng Backend
```

### Trách nhiệm các Lớp trong Backend (`backend/src/`):
* **Router (`router.py`):** Đón HTTP Request, validate qua Pydantic schema, gọi Service, không chứa business logic hay gọi PyMongo trực tiếp.
* **Schema (`schemas.py`):** Định nghĩa Pydantic `BaseModel` v2 cho Request/Response payload, chuyển đổi timestamp sang UTC+7 ISO 8601, format `ObjectId` thành string public ID.
* **Service (`service.py`):** Chứa toàn bộ Business Rules, logic tính toán nộ suy, chuyển đổi trạng thái Cảnh báo.
* **Repository (`repository.py`):** Cô lập truy vấn `pymongo.asynchronous` (`find_one`, `insert_one`, `aggregate`), giúp tầng Service sạch sẽ và dễ viết Unit Test.

---

## 3. CẤU TRÚC KHÁI NIỆM CHO FRONTEND CÓ MỚI (`frontend/`)

Thư mục `Twin_Water/frontend/` dành riêng cho đội phát triển Frontend khởi tạo mới khi framework chính thức (React/Vite hoặc Vue/Next.js) được chốt.

```text
frontend/
├── src/
│   ├── app/                       # Routing & Global App Providers
│   ├── pages/                     # Các màn hình chính (Dashboard Page, Login Page)
│   ├── features/                  # Các khối tính năng (dashboard, alerts, verification, forecast)
│   ├── components/                # UI Components tái sử dụng (Gauge, MetricCard, Chart, Modal)
│   ├── services/                  # REST API Client Services (gọi API FastAPI Backend)
│   ├── hooks/                     # Custom React Hooks / Composables
│   ├── stores/                    # Global State Management (Zustand / Redux / Pinia)
│   ├── types/                     # TypeScript Type definitions (khớp với API Contract)
│   ├── utils/                     # Formatters, DateTime helpers
│   ├── constants/                 # Route paths, API endpoints
│   └── assets/                    # Icons, Images, Styles
│
├── public/                        # Static assets (Favicon, Logotypes)
├── tests/                         # Component & E2E Tests dành riêng cho Frontend
├── Dockerfile                     # Dockerfile build static web server (Nginx container)
├── .env.example                   # Biến môi trường Frontend (VITE_API_BASE_URL)
├── .gitignore                     # Gitignore Node.js (node_modules, dist, build)
├── package.json                   # Quản lý JavaScript dependencies & scripts
└── README.md                      # Hướng dẫn chạy riêng Frontend
```

> [!NOTE]
> Các thư mục trên chưa được tạo trong giai đoạn thiết kế này. Đội Frontend sẽ tự khởi tạo mã nguồn sạch trong `frontend/` khi bắt đầu lập trình.

---

## 4. PHÂN CHIA TRÁCH NHIỆM GIỮA BACKEND VÀ FRONTEND

| Khía cạnh | FastAPI Backend (`backend/`) | Frontend mới (`frontend/`) |
| :--- | :--- | :--- |
| **Công nghệ** | Python 3.11, FastAPI, PyMongo Async API, MongoDB | JavaScript / TypeScript (React / Vue / Vite) |
| **Trách nhiệm chính** | - Quản lý kết nối & schema MongoDB.<br>- Cung cấp 14 API RESTful chuẩn JSON.<br>- Xử lý Business Rules & Alert State Machine.<br>- Sinh dữ liệu đo đạc mô phỏng & Trigger scenario.<br>- Bảo mật JWT Authentication & Audit Logging. | - Xây dựng giao diện Web Dashboard chính thức.<br>- Tương tác trực quan WQI, biểu đồ SVG 36 bản ghi.<br>- Render Trajectories dự báo từ API.<br>- Xây dựng Modal Popup cho luồng Cán bộ trực Xác minh Cảnh báo & Soạn Thông báo. |
| **Tài liệu dùng chung** | Cung cấp tài liệu API Contract tại `Docs/Design/05_API_Contract.md` và OpenAPI / Swagger tại `/docs`. | Tuân thủ tuyệt đối Schema và API Contract do Backend phát hành; không tự ý đổi tên trường JSON. |
| **Quản lý Dependencies** | Độc lập hoàn toàn (`backend/requirements/base.txt`). | Độc lập hoàn toàn (`frontend/package.json`). |

---

## 5. CẤU HÌNH DOCKER COMPOSE GỐC (`docker-compose.yml`)

File `docker-compose.yml` đặt tại **thư mục gốc dự án** quản lý đồng thời 3 container chính trong môi trường phát triển local:

```yaml
version: '3.8'

services:
  # 1. MongoDB Database Service
  mongodb:
    image: mongo:6.0
    container_name: twinwater_mongodb
    restart: always
    ports:
      - "27017:27017"
    environment:
      MONGO_INITDB_DATABASE: twin_water_db
    volumes:
      - mongo_data:/data/db

  # 2. FastAPI Backend Service
  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    container_name: twinwater_backend
    restart: always
    ports:
      - "8000:8000"
    environment:
      - MONGODB_URL=mongodb://mongodb:27017
      - MONGODB_DB_NAME=twin_water_db
      - ENABLE_MOCK_ENDPOINTS=true
    depends_on:
      - mongodb

  # 3. Frontend Web Service
  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    container_name: twinwater_frontend
    restart: always
    ports:
      - "3000:80"
    environment:
      - VITE_API_BASE_URL=http://localhost:8000/api/v1
    depends_on:
      - backend

volumes:
  mongo_data:
```

---

## 6. QUY TẮC PHÂN NHÁNH GIT (GIT BRANCHING STRATEGY)

Dự án áp dụng mô hình Git Monerepo với quy tắc đặt tên branch rõ ràng theo miền công việc:

* `main` / `master`: Nhánh mã nguồn ổn định sẵn sàng demo.
* `develop`: Nhánh tích hợp chính của đội phát triển.
* Các nhánh tính năng thuộc Backend:
  - `feature/backend-auth`
  - `feature/backend-stations`
  - `feature/backend-measurements`
  - `feature/backend-alerts`
  - `feature/backend-mock-engine`
* Các nhánh tính năng thuộc Frontend:
  - `feature/frontend-setup`
  - `feature/frontend-dashboard`
  - `feature/frontend-trend-chart`
  - `feature/frontend-verify-modal`
