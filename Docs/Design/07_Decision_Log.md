# TÀI LIỆU 07: NHẬT KÝ QUYẾT ĐỊNH KỸ THUẬT (DECISION LOG) TWIN WATER MVP

> **Phiên bản:** 2.0  
> **Ngày:** 25/07/2026  
> **Tác giả:** Solution Architect  
> **Trạng thái:** [Cập nhật Quyết định Chính thức]  

---

## 1. BẢNG QUYẾT ĐỊNH KỸ THUẬT VÀ NGHIỆP VỤ (DECISION LOG)

| Decision ID | Vấn đề / Khía cạnh kỹ thuật | Các phương án xem xét | Quyết định / Khuyến nghị chốt cho MVP | Trạng thái nhãn | Hạn / Người xác nhận |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **DEC-DB-001** | Lựa chọn Cơ sở dữ liệu chính thức | A) PostgreSQL / SQL.<br>B) MongoDB (Document DB). | **Chọn Phương án B:** `MongoDB`. Đảm bảo tính linh hoạt cho mock time-series data và JSON document. Các đề xuất SQL/PostgreSQL bị hủy bỏ. | `[Confirmed Decision]` | Đã chốt bởi Đội dự án |
| **DEC-BE-001** | Lựa chọn Framework Backend chính thức | A) Node.js/Express.<br>B) Python + FastAPI. | **Chọn Phương án B:** `Python + FastAPI`. Áp dụng Pydantic v2, PyMongo Async API và RESTful JSON API. | `[Confirmed Decision]` | Đã chốt bởi Đội dự án |
| **DEC-FE-001** | Bản chất của Link Frontend Demo | A) Codebase sản phẩm đã triển khai.<br>B) Prototype do BA tạo để minh họa yêu cầu. | **Xác nhận Phương án B:** Link demo chỉ là `BA Prototype`. Đội phát triển chưa bắt đầu làm Frontend codebase chính thức. | `[Confirmed Decision]` | Đã chốt bởi Đội dự án |
| **DEC-ARCH-001** | Kiến trúc và Tổ chức Source Code Backend | A) Layered Architecture (Gom file chung).<br>B) Modular Monolith Domain-Oriented (`src/`). | **Chọn Phương án B:** Tổ chức code theo `src/<domain>` dựa trên các nguyên tắc từ `zhanymkanov/fastapi-best-practices`. | `[Confirmed Decision]` | Solution Architect |
| **DEC-DRIVER-01**| Thư viện Driver MongoDB trong Python | A) Motor.<br>B) PyMongo Async API. | **Chọn Phương án B:** `PyMongo Async API`. Do Motor đã deprecated và hết vòng đời hỗ trợ. | `[Technical Recommendation]` | Tech Lead |
| **DEC-03** | Phương thức tạo dữ liệu Mock | A) Seed tĩnh thuần túy.<br>B) Background Scheduler 24/7.<br>C) Seed tĩnh + Trigger Scenario thủ công. | **Chọn Phương án C:** Seed tĩnh 36 bản ghi ban đầu + Trigger scenario khi click button demo. Scheduler là tùy chọn phụ (Default: OFF). | `[Technical Recommendation]` | Tech Lead / QA Lead |
| **DEC-04** | Phương thức đồng bộ thời gian thực | A) WebSocket.<br>B) Server-Sent Events (SSE).<br>C) Short Polling HTTP (10s/lần). | **Chọn Phương án C:** HTTP Short Polling (10s cho metrics, 15s cho alerts). Đơn giản, nhẹ nhàng cho MVP. | `[Technical Recommendation]` | Architect |
| **DEC-05** | Công thức tính điểm WQI | A) Tự thiết kế công thức.<br>B) Dùng giá trị WQI giả lập đi kèm kịch bản seed. | **Chọn Phương án B:** Dùng giá trị WQI giả lập đi kèm kịch bản. Backend không tự chế công thức khi chưa có tài liệu chính thức. | `[Giả định tạm thời]` | BA / Chuyên gia môi trường |
| **DEC-06** | Mô hình AI Dự báo 24-48 giờ | A) Huấn luyện model ML thật.<br>B) Thuật toán nội suy / Rule-based / Fixtures. | **Chọn Phương án B:** Rule-based / Fixtures data. Gắn nhãn rõ "AI MÔ PHỎNG". | `[Confirmed Decision]` | Đã chốt trong BRD |
| **DEC-07** | Rút gọn Vòng đời Cảnh báo (Alert Lifecycle) | A) 8 trạng thái phức tạp.<br>B) 4 trạng thái cốt lõi: `NEW` -> `VERIFYING` -> `CONFIRMED` / `REJECTED` -> `PUBLISHED`. | **Chọn Phương án B:** Rút gọn 4 trạng thái cốt lõi cho MVP để đảm bảo tiến độ demo. | `[Giả định tạm thời]` | Product Owner / BA |
| **DEC-08** | Phạm vi Màn hình Quản trị Admin UI | A) Xây Web UI Admin trong MVP.<br>B) Đưa Admin UI sang Phase 2. MVP quản trị qua DB Seed Scripts. | **Chọn Phương án B:** Quản trị qua Seed Data / Database Scripts cho MVP. Focus làm tốt Dashboard Cán bộ trực. | `[Cần BA xác nhận]` | Product Owner / BA |

---

## 2. DANH SÁCH PHƯƠNG ÁN ĐÃ BỊ LOẠI BỎ (REJECTED / SUPERSEDED OPTIONS)

1. **PostgreSQL / Relational SQL Database:** Bị hủy bỏ toàn bộ. Không sử dụng SQLAlchemy, Alembic, SQL Tables, Foreign Keys.
2. **Node.js / Express:** Không được chọn làm backend framework.
3. **Motor Driver:** Không khuyên dùng cho các dự án Python async mới do đã hết vòng đời hỗ trợ (Deprecated).
4. **Coi BA Prototype là Codebase sản phẩm:** Hủy bỏ mọi kết luận đánh giá rằng "Frontend đang có bug production" hoặc "Cần refactor codebase FE cũ".
