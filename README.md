# Twin Water – Surface Water Environmental Monitoring System MVP

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Backend: FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688.svg)](https://fastapi.tiangolo.com/)
[![Database: MongoDB](https://img.shields.io/badge/Database-MongoDB-47A248.svg)](https://www.mongodb.com/)
[![Architecture: Monorepo](https://img.shields.io/badge/Architecture-Monorepo-blue.svg)](./Docs/Design/09_FastAPI_Project_Structure.md)

Dự án giám sát môi trường nước mặt thí điểm khu vực Đồng bằng Sông Cửu Long (5 trạm quan trắc: Cái Khế, Ninh Kiều, Hưng Lợi, Cái Răng, Ô Môn). Hệ thống cung cấp thông tin cảnh báo sớm chất lượng nước mặt mô phỏng, hỗ trợ Cán bộ chuyên môn thẩm định bằng chứng rủi ro và phát hành thông báo ứng phó.

> [!IMPORTANT]
> **CẢNH BÁO QUAN TRỌNG VỀ PHẠM VI MVP & FRONTEND PROTOTYPE:**
> 1. **Dữ liệu 100% Mô phỏng (Mock Data):** MVP hiện tại sử dụng dữ liệu giả lập/tĩnh. KHÔNG có thiết bị IoT thật, KHÔNG có cảm biến vật lý, Edge Gateway hay MQTT Broker.
> 2. **Ranh giới Frontend:** URL `https://twinwater-monitor-2026.tahis-december9759.chatgpt.site/` là **Prototype do BA tạo** dùng để tham khảo UI/UX. Đội phát triển chưa triển khai frontend chính thức và sẽ tự khởi tạo codebase mới trong `frontend/`. Tuyệt đối KHÔNG sao chép prototype vào mã nguồn sản phẩm.

---

## 1. CƠ CẤU ĐỘI PHÁT TRIỂN (DEVELOPMENT TEAM)

Dự án được triển khai bởi 5 thành viên thuộc Đội phát triển:

| Mã vai trò | Chức danh | Trách nhiệm chính |
| :--- | :--- | :--- |
| **DEVOPS-01** | DevOps Engineer | Git repository maintainer, Docker Compose orchestration, CI/CD pipelines, release & smoke test checklists. |
| **BE-01** | Backend Developer 1 | FastAPI Foundation, Pydantic settings, JWT Auth module, RBAC dependencies & shared error handling. |
| **BE-02** | Backend Developer 2 | Domain Stations, Measurements (Full Snapshot), 36 bản ghi history queries, MongoDB indexes & AI Forecast mock. |
| **BE-03** | Backend Developer 3 | Domain Alerts Engine, Alert verification workflow (CONFIRMED/REJECTED), Notification mock, Scenario trigger & Audit logs. |
| **FE-01** | Frontend Developer | Khởi tạo codebase Frontend mới (`frontend/`), UI Dashboard, Dynamic SVG Trend Chart, AI Forecast widget & Verification Modals. |

*Ghi chú: BA và Product Owner là đối tác bên ngoài cần xác nhận Yêu cầu/Decision, không thuộc Development Team.*

---

## 2. CẤU TRÚC REPOSITORY (MONOREPO)

```text
Twin_Water/
├── backend/                       # Python, FastAPI, MongoDB Backend & Test Suite
├── frontend/                      # Thư mục dành riêng cho Codebase Frontend mới
├── Docs/                          # Tài liệu dự án
│   ├── Analysis/                  # Báo cáo phân tích nghiệp vụ
│   ├── Design/                    # 9 Tài liệu Thiết kế Kỹ thuật Baseline
│   └── Execution/                 # Kế hoạch Thực thi Kỹ thuật HTML tương tác (index.html)
├── Diagram/                       # Use Case & Activity Diagrams
├── infrastructure/                # Docker, Nginx & Deployment configs
├── scripts/                       # Scripts dùng chung toàn bộ dự án
├── docker-compose.yml             # Orchestration khởi chạy Backend, Frontend & MongoDB
├── .env.example                   # Biến môi trường mẫu
└── README.md                      # Hướng dẫn tổng quan dự án
```

---

## 3. CÔNG NGHỆ VÀ THIẾT KẾ KỸ THUẬT (TECH STACK)

* **Backend Framework:** Python 3.11+ / FastAPI (Pydantic v2, Modular Monolith Domain-Oriented).
* **Database Engine:** MongoDB 6.0+ (`pymongo.asynchronous` API, Compound Indexes, Validation Schemas).
* **Testing:** Pytest (Unit & Integration tests) + `httpx` Async TestClient.
* **Containers:** Docker Compose orchestration (`backend`, `frontend`, `mongodb`).
* **Frontend Target:** Codebase mới (React/Vite hoặc Vue/Next.js) giao tiếp qua RESTful APIs.

---

## 4. HỒ SƠ TÀI LIỆU DỰ ÁN (DOCUMENTATION INDEX)

* **Kế hoạch Thực thi Dev Team (HTML Plan):** [Docs/Execution/index.html](file:///D:/Projects/Twin_Water/Docs/Execution/index.html)
* **Audit & Hiệu chỉnh Phân tích:** [Docs/Design/01_Analysis_Audit.md](file:///D:/Projects/Twin_Water/Docs/Design/01_Analysis_Audit.md)
* **Yêu cầu Nghiệp vụ MoSCoW:** [Docs/Design/02_MVP_Requirements.md](file:///D:/Projects/Twin_Water/Docs/Design/02_MVP_Requirements.md)
* **Thiết kế MongoDB Schema:** [Docs/Design/03_Domain_Database_Design.md](file:///D:/Projects/Twin_Water/Docs/Design/03_Domain_Database_Design.md)
* **Đặc tả Mock Data & Scenarios:** [Docs/Design/04_Mock_Data_Specification.md](file:///D:/Projects/Twin_Water/Docs/Design/04_Mock_Data_Specification.md)
* **Đặc tả API Contract Baseline:** [Docs/Design/05_API_Contract.md](file:///D:/Projects/Twin_Water/Docs/Design/05_API_Contract.md)
* **Frontend-Backend Mapping:** [Docs/Design/06_Frontend_Backend_Mapping.md](file:///D:/Projects/Twin_Water/Docs/Design/06_Frontend_Backend_Mapping.md)
* **Nhật ký Quyết định (Decision Log):** [Docs/Design/07_Decision_Log.md](file:///D:/Projects/Twin_Water/Docs/Design/07_Decision_Log.md)
* **Kế hoạch Triển khai 3 Workstreams:** [Docs/Design/08_Implementation_Plan.md](file:///D:/Projects/Twin_Water/Docs/Design/08_Implementation_Plan.md)
* **Cấu trúc Monorepo & FastAPI Architecture:** [Docs/Design/09_FastAPI_Project_Structure.md](file:///D:/Projects/Twin_Water/Docs/Design/09_FastAPI_Project_Structure.md)

---

## 5. HƯỚNG DẪN KHỞI CHẠY (LOCAL DEVELOPMENT)

### Yêu cầu tiên quyết:
- Git, Docker Desktop, Python 3.11+, Node.js 18+.

### Các bước khởi chạy môi trường Container:
```bash
# 1. Clone repository
git clone https://github.com/NguyenThanhThiet87/DT_for_Surface_Water_Environmental.git
cd DT_for_Surface_Water_Environmental

# 2. Tạo file biến môi trường local
cp .env.example .env

# 3. Khởi chạy Docker Compose (MongoDB, Backend, Frontend)
docker-compose up -d

# 4. Kiểm tra trạng thái các container
docker-compose ps
```

---

## 6. QUY TRÌNH GIT VÀ COMMITS (GIT WORKFLOW)

Dự án áp dụng mô hình **Conventional Commits** và phân nhánh theo module:
```text
feat(auth): add login endpoint with jwt
feat(stations): implement station listing api
feat(alerts): add verification confirm and reject workflow
feat(frontend): render dynamic 36-point svg trend chart
chore: bootstrap monorepo structure
```

*Pull Request Policy:* Tất cả PR bắt buộc phải được review bởi cặp lập trình tương ứng trước khi merge vào `develop` hoặc `main`.
