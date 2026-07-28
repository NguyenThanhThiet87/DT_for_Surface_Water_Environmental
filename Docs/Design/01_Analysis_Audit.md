# TÀI LIỆU 01: AUDIT BÁO CÁO PHÂN TÍCH TWIN WATER MVP (CẬP NHẬT CHÍNH THỨC)

> **Phiên bản:** 2.0 (Cập nhật sau quyết định chốt Stack)  
> **Ngày:** 25/07/2026  
> **Tác giả:** Solution Architect & Lead System Analyst  
> **Trạng thái:** [Đã cập nhật theo quyết định dự án]  

---

## 1. MỤC ĐÍCH CẬP NHẬT TÀI LIỆU

Tài liệu này kiểm toán và cập nhật lại toàn bộ kết luận phân tích dựa trên **3 Quyết định chính thức đã được phê duyệt từ Đội dự án**:
1. **Database chính thức:** `MongoDB` (Thay thế hoàn toàn PostgreSQL / SQL Relational).
2. **Backend Framework chính thức:** `Python + FastAPI + PyMongo Async API` (Theo kiến trúc Modular Monolith Domain-Oriented).
3. **Frontend Demo Status:** URL `https://twinwater-monitor-2026.tahis-december9759.chatgpt.site/` là **Prototype do BA tạo để minh họa yêu cầu**, KHÔNG PHẢI là codebase frontend chính thức của đội phát triển.

---

## 2. BẢNG TỔNG HỢP AUDIT VÀ HIỆU CHỈNH KẾT LUẬN

| ID | Kết luận cũ trong báo cáo | Trạng thái mới | Quyết định & Hành động hiệu chỉnh |
| -- | -------------------------- | -------------- | --------------------------------- |
| **AUD-01** | Twin Water MVP sử dụng hoàn toàn mock data, không có kết nối IoT thật. | **Confirmed** | Giữ nguyên. Ranh giới phạm vi MVP chốt không sử dụng phần cứng/IoT thật. |
| **AUD-02** | Sử dụng PostgreSQL làm cơ sở dữ liệu chính. | **Superseded** | **Thay thế hoàn toàn:** Đã chốt chọn **MongoDB** làm database chính thức. Các đề xuất PostgreSQL, SQLAlchemy, Alembic, JSONB hay SQL Foreign Key bị hủy bỏ. |
| **AUD-03** | Lựa chọn Backend giữa Node.js/Express hoặc Python/FastAPI. | **Confirmed** | **Đã chốt Backend:** Sử dụng chính thức **Python + FastAPI**. Áp dụng PyMongo Async API, Pydantic v2 và cấu trúc Domain-Oriented theo `fastapi-best-practices`. |
| **AUD-04** | Frontend demo đang có lỗi không đồng bộ và cần refactor code. | **Superseded** | **Hiệu chỉnh khái niệm:** Frontend demo chỉ là **BA Prototype**. Đội phát triển chưa triển khai frontend chính thức. Các điểm chưa đồng bộ trên prototype được ghi nhận thành *Yêu cầu cần tránh khi đội Frontend xây dựng codebase mới*. |
| **AUD-05** | Background Scheduler sinh dữ liệu tự động 24/7 là bắt buộc. | **Technical recommendation** | Scheduler là tùy chọn phụ (Default: OFF). MVP ưu tiên dữ liệu lịch sử nạp tĩnh + API/Button trigger scenario thủ công khi demo. |
| **AUD-06** | AI tạo dự báo 24-48 giờ là mô hình Machine Learning thật. | **Partially verified** | Trong MVP, AI là **logic mô phỏng / rule-based / fixtures data**. Không triển khai Machine Learning Inference Server thật. |
| **AUD-07** | Backend tự tính toán công thức WQI từ 8 thông số. | **Unsupported** | Backend không tự tạo công thức WQI. Trường `wqi_score` và `wqi_level` lấy giá trị mô phỏng trực tiếp từ kịch bản seed cho đến khi BA cung cấp công thức chuẩn. |
| **AUD-08** | Vòng đời Cảnh báo gồm 8 trạng thái phức tạp. | **Partially verified** | MVP rút gọn vòng đời Cảnh báo thành 4 trạng thái cốt lõi: `NEW` -> `VERIFYING` -> `CONFIRMED` / `REJECTED` -> `PUBLISHED`. |
| **AUD-09** | Xây dựng Web UI Admin đầy đủ trong MVP. | **Superseded** | Đưa Admin Web UI vào Phase 2. Trong MVP, việc quản trị trạm, ngưỡng và tài khoản thực hiện qua Seed Data Script của FastAPI backend. |

---

## 3. PHÂN LOẠI KẾT LUẬN AUDIT THEO NHÃN CHUẨN HÓA

1. **Confirmed Decision (Quyết định chính thức đã chốt):**
   - Database: MongoDB.
   - Backend: Python + FastAPI + PyMongo Async API.
   - Mock Data: 100% dữ liệu mô phỏng, không có IoT thật.
   - Architecture: Modular Monolith, Domain-oriented project structure (`src/`).

2. **Prototype Observation (Ghi nhận từ BA Prototype):**
   - Màn hình Dashboard UDT tập trung 8 thông số (pH, DO, Độ đục, Nhiệt độ, EC, TDS, ORP, Mực nước).
   - Widget AI Forecast hiển thị Trajectories (15p, 30p, 60p).
   - Điểm chưa đồng bộ WQI giữa các panel trên prototype là bài học thiết kế cho codebase Frontend mới.

3. **Future Frontend Requirement (Yêu cầu cho Frontend chính thức):**
   - Đội Frontend sẽ khởi tạo một codebase độc lập mới trong tương lai dựa trên BRD và API Contract của FastAPI Backend.
   - Cần xây dựng các Modal tương tác cho luồng Cán bộ trực Xác minh Cảnh báo & Phát hành Thông báo mô phỏng.

4. **Superseded Recommendation (Lựa chọn bị hủy bỏ):**
   - PostgreSQL, SQLAlchemy, Alembic, SQL Tables/Foreign Keys.
   - Node.js/Express.
