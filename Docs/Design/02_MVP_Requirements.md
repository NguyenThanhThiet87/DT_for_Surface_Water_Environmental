# TÀI LIỆU 02: YÊU CẦU NGHIỆP VỤ VÀ PHẠM VI TWIN WATER MVP (HIỆU CHỈNH)

> **Phiên bản:** 2.0  
> **Ngày:** 25/07/2026  
> **Tác giả:** Senior Business Analyst & Lead System Analyst  
> **Trạng thái:** [Baseline Yêu cầu chuẩn hóa]  

---

## 1. TRẠNG THÁI TRIỂN KHAI VÀ NGUỒN YÊU CẦU

> [!IMPORTANT]
> **Trạng thái triển khai Frontend hiện tại:**
> Tại thời điểm lập tài liệu thiết kế này, **đội phát triển chưa bắt đầu triển khai frontend chính thức**.
> Link demo `https://twinwater-monitor-2026.tahis-december9759.chatgpt.site/` là **Prototype do BA tạo** nhằm mục đích mô tả trực quan ý tưởng dashboard, danh sách dữ liệu và luồng tương tác dự kiến. Prototype không phải là codebase sản phẩm và không dùng để đánh giá trạng thái hoàn thành của đội phát triển.

**Quy ước nhãn nguồn Requirement:**
- `[BRD]`: Tài liệu Yêu cầu Nghiệp vụ chính thức (v1.0 MVP).
- `[Use Case Diagram]`: Sơ đồ Use Case nghiệp vụ (`UC.jpg`).
- `[Activity Diagram]`: Sơ đồ Hoạt động quy trình (`Activity Diagram.jpg`).
- `[BA Prototype]`: Trực quan hóa gợi ý từ prototype của BA.
- `[Confirmed Technical Decision]`: Quyết định kỹ thuật đã chốt (FastAPI + MongoDB).

---

## 2. CHUẨN HÓA STAKEHOLDER VÀ USER ROLES

| Phân loại | Role / Actor | Mô tả và Phạm vi trách nhiệm | Quyền hạn trong hệ thống |
| :--- | :--- | :--- | :--- |
| **Người dùng hệ thống thật** | **Cán bộ chuyên môn trực trạm** | Người vận hành chính. Giám sát dashboard chất lượng nước, nhận cảnh báo, kiểm tra bằng chứng dự báo AI mô phỏng, ra quyết định xác nhận/bác bỏ và phát hành thông báo mô phỏng. | - Xem Dashboard, Chi tiết trạm, Biểu đồ, AI Forecast.<br>- Tiếp nhận, Xác minh, Xác nhận (`CONFIRMED`) hoặc Bác bỏ (`REJECTED`) cảnh báo.<br>- Soạn thảo và phát hành bản tin thông báo mô phỏng. |
| **Người dùng hệ thống thật** | **Quản trị viên (Admin)** | Quản lý danh mục trạm, danh mục ngưỡng cảnh báo thử nghiệm và tài khoản vận hành hệ thống. | - Quản lý trạm quan trắc, khu vực sông/kênh.<br>- Cấu hình dải ngưỡng cảnh báo cho các thông số.<br>- Quản lý tài khoản người dùng.<br>*(Trong MVP: Cấu hình qua Seed Data / MongoDB Script)*. |
| **Actor nghiệp vụ mô phỏng** | **Người dân khu vực ảnh hưởng** | Đơn vị/người dân nhận thông tin khuyến nghị chất lượng nước mặt để chủ động ứng phó. | - Không đăng nhập hệ thống.<br>- Chỉ xem các bản tin thông báo mô phỏng đã được phát hành (`PUBLISHED`). |
| **Hệ thống Actor (System/Job)** | **Mock Data Engine & Alert Evaluator** | Tiến trình FastAPI Backend tự động sinh dữ liệu đo đạc giả lập và tự động tính toán phát hiện cảnh báo khi dữ liệu vượt ngưỡng. | - Ghi bản ghi đo mới vào MongoDB.<br>- Khởi tạo bản ghi Cảnh báo trạng thái `NEW` khi có nguy cơ. |

---

## 3. DANH SÁCH YÊU CẦU CHỨC NĂNG (FUNCTIONAL REQUIREMENTS)

| Requirement ID | Module | Tên yêu cầu | Mô tả chi tiết cho hệ thống chính thức | Nguồn gốc | Priority |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **FR-AUTH-01** | Auth | Đăng nhập hệ thống | FastAPI Backend cung cấp API đăng nhập bằng Username/Password, trả về JWT Access Token cho Cán bộ trực và Admin. | `[BRD BR-F10-03]` `[Confirmed Decision]` | **Must Have** |
| **FR-AUTH-02** | Auth | Phân quyền truy cập | Kiểm soát quyền truy cập API. Chỉ Cán bộ trực trạm có JWT hợp lệ mới được thực hiện thao tác xác minh cảnh báo và phát hành thông báo. | `[BRD NFR-04]` `[Confirmed Decision]` | **Must Have** |
| **FR-DASH-01** | Dashboard | Trực quan hóa WQI & Metric | Frontend chính thức hiển thị điểm WQI tổng hợp (0-100), trạng thái (Tốt/Cảnh báo) và 4 thẻ thông số chính (pH, DO, Độ đục, Nhiệt độ) kèm sparkline. | `[BRD BR-F03-01..02]` `[BA Prototype]` | **Must Have** |
| **FR-DASH-02** | Dashboard | Thông số bổ sung | Frontend chính thức hiển thị 4 thông số đo phụ của bản ghi mới nhất: Độ dẫn điện (EC), TDS, ORP, Mực nước. | `[BRD BR-F03-02]` `[BA Prototype]` | **Must Have** |
| **FR-DASH-03** | Dashboard | Nhãn dữ liệu mô phỏng | Toàn bộ màn hình dashboard, cảnh báo và bản tin phát hành bắt buộc có nhãn hiển thị nổi bật "DỮ LIỆU MÔ PHỎNG" hoặc "MOCK DATA". | `[BRD BR-F03-05]` | **Must Have** |
| **FR-STAT-01** | Station | Danh sách & Lọc trạm | Cho phép chuyển đổi xem dữ liệu giữa 5 trạm quan trắc thí điểm (Cái Khế, Ninh Kiều, Hưng Lợi, Cái Răng, Ô Môn). | `[BRD BR-F03-04]` `[BA Prototype]` | **Must Have** |
| **FR-STAT-02** | Station | Trạng thái kết nối trạm | Hiển thị trạng thái trạm (`ONLINE`/`OFFLINE`) và thời gian cập nhật bản ghi đo mới nhất (`measured_at`). | `[BRD BR-F02-03]` | **Must Have** |
| **FR-MEAS-01** | Measurement | Biểu đồ lịch sử quan trắc | Frontend chính thức vẽ đồ thị đường cho 36 bản ghi gần nhất từ API, hỗ trợ chọn tab đổi thông số (pH, DO, Độ đục, Nhiệt độ). | `[BRD BR-F03-03]` `[BA Prototype]` | **Must Have** |
| **FR-FCST-01** | Forecast | AI Dự báo sớm mô phỏng | FastAPI Backend ước tính xu hướng biến động (Trajectory) cho mốc 15, 30, 60 phút; trả về điểm rủi ro và mức tin cậy (%). | `[BRD BR-F05-01..04]` `[Confirmed Decision]` | **Must Have** |
| **FR-FCST-02** | Forecast | Đề xuất khuyến nghị | Hiển thị khuyến nghị ưu tiên cho cán bộ quản lý (Ví dụ: "Tiếp tục giám sát" hoặc "Ưu tiên xử lý Oxy hòa tan") dựa trên dự báo mô phỏng. | `[BRD BR-F05-04]` `[BA Prototype]` | **Must Have** |
| **FR-ALRT-01** | Alert | Tự động tạo cảnh báo | FastAPI Backend tự động chèn 1 document Cảnh báo (trạng thái `NEW`) vào MongoDB khi giá trị đo hoặc dự báo vượt ngưỡng. | `[BRD BR-F06-01..02]` `[Activity Diagram]` | **Must Have** |
| **FR-ALRT-02** | Alert | Hộp thư cảnh báo | Frontend chính thức hiển thị danh sách cảnh báo gần đây từ API Backend, phân loại mức rủi ro (INFO, MONITORING, WARNING, DANGER). | `[BRD BR-F06-03]` `[BA Prototype]` | **Must Have** |
| **FR-VERF-01** | Verification | Xác minh và Quyết định | Frontend chính thức cung cấp Modal cho cán bộ chọn Xác nhận (`CONFIRMED`) hoặc Bác bỏ (`REJECTED`). Khi Bác bỏ bắt buộc nhập lý do. | `[BRD BR-F06-04..05]` `[Activity Diagram]` | **Must Have** |
| **FR-NOTIF-01**| Notification | Soạn & Phát hành thông báo | Cho phép cán bộ soạn dự thảo thông báo từ cảnh báo `CONFIRMED`, chọn khu vực ảnh hưởng và phát hành bản tin mô phỏng (`PUBLISHED`). | `[BRD BR-F08-01..04]` `[Activity Diagram]` | **Must Have** |
| **FR-MOCK-01** | Mock Data | Kịch bản Demo bất thường | FastAPI Backend cung cấp API trigger kịch bản bất thường (ví dụ làm DO giảm sâu) để giao diện tự động cập nhật cảnh báo mới. | `[BRD BR-F01-02]` `[Confirmed Decision]` | **Must Have** |
| **FR-MOCK-02** | Mock Data | Reset dữ liệu Demo | Cung cấp API khôi phục trạng thái MongoDB về dữ liệu Seed sạch để diễn tập demo nhiều lần. | `[BRD BR-F01-02]` | **Should Have** |
| **FR-AUDT-01** | Audit | Nhật ký vết thao tác | Lưu trữ lịch sử người thực hiện, thời điểm và lý do thay đổi trạng thái của từng sự kiện Cảnh báo vào MongoDB collection `audit_logs`. | `[BRD BR-F09-01..04]` | **Must Have** |

---

## 4. CHUẨN HÓA BUSINESS RULES

| Rule ID | Module | Mô tả Quy tắc nghiệp vụ | Nguồn gốc | Trạng thái |
| :--- | :--- | :--- | :--- | :--- |
| **BR-ST-01** | Station | Mỗi trạm quan trắc liên kết với duy nhất một `water_body_id` (Sông/Kênh) và tọa độ GeoJSON `[longitude, latitude]`. | `[BRD BR-F04-01]` | `[Đã xác nhận]` |
| **BR-ST-02** | Station | Nếu trạm không nhận bản ghi đo mới nào trong vòng 30 phút, trạng thái trạm tự động đánh dấu là `OFFLINE`. | `[BRD BR-F02-03]` | `[Giả định tạm thời]` |
| **BR-MS-01** | Measurement | Mỗi bản ghi quan trắc lưu trong MongoDB phải chứa `measured_at` (UTC), `station_id`, `quality_flag` (`VALID`/`SUSPECT`/`INVALID`) và `source_type` (`MOCK`). | `[BRD BR-01, BR-11]` | `[Đã xác nhận]` |
| **BR-MS-02** | Measurement | Chỉ các bản ghi đo có cờ `quality_flag = VALID` mới được đưa vào hiển thị WQI và tính toán dự báo AI mô phỏng. | `[BRD BR-02]` | `[Đã xác nhận]` |
| **BR-TH-01** | Threshold | Ngưỡng cảnh báo lưu trong MongoDB là dải tham chiếu thử nghiệm, không đại diện cho quy chuẩn kỹ thuật pháp lý chính thức. | `[BRD BR-12]` | `[Đã xác nhận]` |
| **BR-AL-01** | Alert | Một bản ghi đo vượt ngưỡng chỉ tạo tối đa **1 Cảnh báo mới** cho cùng loại thông số tại một trạm trong vòng 60 phút (Deduplication). | `[Suy luận kỹ thuật]` | `[Khuyến nghị kỹ thuật]` |
| **BR-AL-02** | Alert | AI và Backend không tự động chuyển trạng thái cảnh báo sang `CONFIRMED` hoặc `REJECTED`. Việc xác minh bắt buộc do Cán bộ trực thực hiện. | `[BRD BR-06, BR-F07-05]` | `[Đã xác nhận]` |
| **BR-AL-03** | Alert | Khi Cán bộ chọn Bác bỏ (`REJECTED`), hệ thống bắt buộc yêu cầu nhập lý do từ 10 ký tự trở lên mới cho phép chuyển trạng thái. | `[BRD BR-F06-05, BR-07]` | `[Đã xác nhận]` |
| **BR-NT-01** | Notification | Chỉ những Cảnh báo ở trạng thái Xác nhận (`CONFIRMED`) mới được phép khởi tạo dự thảo Thông báo mô phỏng. | `[BRD BR-F08-01, BR-09]` | `[Đã xác nhận]` |
| **BR-NT-02** | Notification | Thông báo mô phỏng khi `PUBLISHED` chỉ lưu trong MongoDB `notification_mocks` và hiển thị trên Web, không gửi qua SMS/Zalo/Email thật. | `[BRD BR-F08-05]` | `[Đã xác nhận]` |

---

## 5. ACCEPTANCE CRITERIA (TIÊU CHÍ NGHIỆM THU GIVEN-WHEN-THEN)

### AC-01: Chuyển đổi Trạm quan trắc trên Dashboard (`FR-STAT-01`)
* **Given** Cán bộ trực trạm đang xem Dashboard chính thức.
* **When** Cán bộ chọn trạm `"CT-SW-02 · Ninh Kiều"` từ Bộ lọc trạm.
* **Then** Frontend gửi API `GET /api/v1/stations/st-02/measurements/latest` và `GET /api/v1/stations/st-02/measurements/history`.
* **And** Hệ thống cập nhật đồng bộ tất cả WQI Gauge, 8 thông số, sparklines, đường dự báo AI và biểu đồ 36 bản ghi theo đúng dữ liệu trạm Ninh Kiều.

### AC-02: Kích hoạt tình huống bất thường & Tự động tạo Cảnh báo (`FR-MOCK-01`, `FR-ALRT-01`)
* **Given** Trạm Cái Khế đang ở trạng thái Bình thường (WQI 98, DO 6.07 mg/L).
* **When** Người dùng gọi API `POST /api/v1/mock/trigger-anomaly` với payload `station_code: "CT-SW-01"`.
* **Then** FastAPI Backend chèn 1 measurement mới có DO = 4.51 mg/L vào MongoDB.
* **And** Backend tự động tạo 1 document `alert_events` ở trạng thái `NEW` kèm theo bằng chứng rủi ro.
* **And** Dashboard hiển thị WQI giảm xuống `58/100` (Cảnh báo) và Hộp thư cảnh báo xuất hiện sự cố mới nhất ở đầu danh sách.

### AC-03: Xác minh Cảnh báo - Bác bỏ có lý do (`FR-VERF-01`)
* **Given** Có một cảnh báo mới phát sinh ở trạng thái `NEW`.
* **When** Cán bộ mở Modal xác minh, chọn `"Bác bỏ"`, nhập lý do `"Cảm biến độ đục bị bám bẩn, đo sai thực tế"` và bấm Lưu.
* **Then** Frontend gửi API `POST /api/v1/alerts/{id}/verify` với body `{ "action": "REJECT", "rejection_reason": "..." }`.
* **And** FastAPI Backend cập nhật document `alert_events` sang status `REJECTED` và ghi 1 log vào `audit_logs`.

---

## 6. PHẠM VI NGOÀI MVP (OUT OF SCOPE)

1. Kết nối thiết bị phần cứng, cảm biến thật, Gateway, SIM 4G, MQTT Broker.
2. Mô hình Machine Learning huấn luyện thật.
3. Gửi SMS / Email / Zalo thật cho người dân.
