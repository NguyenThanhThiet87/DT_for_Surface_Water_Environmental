# PHÂN TÍCH DỰ ÁN TWIN WATER - WATER QUALITY MONITORING SYSTEM (MVP)

## Mục lục
- [1. Tóm tắt dự án](#phần-1--tóm-tắt-dự-án)
- [2. Stakeholder và User Role](#phần-2--stakeholder-và-user-role)
- [3. Module và Danh sách chức năng](#phần-3--module-và-danh-sách-chức-năng)
- [4. Phân tích Use Case](#phần-4--phân-tích-use-case)
- [5. Phân tích Activity Diagram](#phần-5--phân-tích-activity-diagram)
- [6. Phân tích Frontend Demo](#phần-6--phân-tích-frontend-demo)
- [7. Phân tích Domain Model](#phần-7--phân-tích-domain-model)
- [8. Phân tích Mock Data](#phần-8--phân-tích-mock-data)
- [9. Phân tích Thông số chất lượng nước](#phần-9--phân-tích-thông-sở-chất-lượng-nước)
- [10. Thiết kế Cấu trúc Mock Payload](#phần-10--thiết-kế-cấu-trúc-mock-payload)
- [11. API Inventory Sơ bộ](#phần-11--api-inventory-sơ-bộ)
- [12. Mapping Frontend với API](#phần-12--mapping-frontend-với-api)
- [13. Kiến trúc MVP Đề xuất](#phần-13--kiến-trúc-mvp-đề-xuất)
- [14. Định hướng IoT trong Tương lai](#phần-14--định-hướng-iot-trong-tương-lai)
- [15. Yêu cầu Phi chức năng](#phần-15--yêu-cầu-phi-chức-năng)
- [16. Gap Analysis](#phần-16--gap-analysis)
- [17. Phạm vi MVP và MoSCoW Prioritization](#phần-17--phạm-vi-mvp-và-moscow-prioritization)
- [18. Rủi ro Dự án](#phần-18--rủi-ro-dự-án)
- [19. Câu hỏi cần BA hoặc Product Owner Xác nhận](#phần-19--câu-hỏi-cần-ba-hoặc-product-owner-xác-nhận)
- [20. Definition of Done cho Giai đoạn Phân tích](#phần-20--definition-of-done-cho-giai-đoạn-phân-tích)

---

## PHẦN 1 – TÓM TẮT DỰ ÁN

Hệ thống **Twin Water (Water Quality Monitoring System)** là một giải pháp Urban Digital Twin (UDT - Bản sao số đô thị) hỗ trợ giám sát chất lượng nước mặt tại khu vực Đồng bằng sông Cửu Long (ĐBSCL). [BRD] [Frontend Demo]

Hệ thống giải quyết các bài toán cốt lõi của phương pháp giám sát truyền thống (lấy mẫu thủ công định kỳ, vận chuyển và phân tích tốn thời gian, phản ứng chậm với ô nhiễm, thiếu khả năng dự báo và không có góc nhìn trực quan tập trung). Bằng cách số hóa mạng lưới trạm quan trắc, biểu diễn trạng thái thực tế lên dashboard, kết hợp các mô hình logic AI để phát hiện bất thường và dự báo xu hướng biến động chất lượng nước trong 24-48 giờ tới, hệ thống hỗ trợ đắc lực cho cán bộ quản lý môi trường ra quyết định ứng phó kịp thời và phát đi thông tin khuyến nghị hữu ích cho người dân. [BRD]

> [!IMPORTANT]
> **Quy ước ranh giới MVP:**
> Phiên bản MVP hiện tại của Twin Water là một hệ thống web mô phỏng, hoạt động dựa trên dữ liệu giả lập (mock data hoặc simulated data), hoàn toàn **không kết nối thiết bị IoT, Gateway hay cảm biến vật lý**. Tất cả trạng thái hoạt động của thiết bị, giá trị đo đạc và kịch bản bất thường được sinh tự động bởi script backend hoặc nhập thủ công nhằm mục đích trình diễn trọn vẹn luồng nghiệp vụ. [BRD] [Activity Diagram]

Kết quả cuối cùng của hệ thống là cung cấp một luồng nghiệp vụ khép kín có kiểm soát (**Human-in-the-loop**): Dữ liệu được sinh -> Hệ thống làm sạch/phân tích -> AI đưa ra cảnh báo sớm và đề xuất khuyến nghị -> Cán bộ trực trạm xem xét bằng chứng và xác minh -> Ra quyết định phê duyệt và phát hành thông tin cảnh báo mô phỏng cho khu vực bị ảnh hưởng. [BRD] [Activity Diagram]

---

## PHẦN 2 – STAKEHOLDER VÀ USER ROLE

Dưới đây là các bên liên quan và vai trò người dùng trong hệ thống: [BRD]

| Actor/Role | Mục tiêu | Quyền hạn | Chức năng sử dụng | Nguồn xác định | Trạng thái |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Cán bộ chuyên môn trực trạm** | Giám sát chất lượng nước liên tục, tiếp nhận cảnh báo sớm từ AI, xác minh dữ liệu thực tế và đưa ra quyết định phát hành thông báo mô phỏng cho người dân. | Xem dashboard tổng quan, xem chi tiết trạm, tiếp nhận và xác minh cảnh báo (ghi chú, ghi kết luận bác bỏ/xác nhận), soạn thảo/phê duyệt/phát hành/cập nhật/thu hồi thông báo mô phỏng. | Theo dõi dashboard, Xem AI dự báo, Tiếp nhận cảnh báo, Xác minh và quyết định, Phát hành thông báo mô phỏng, Tra cứu lịch sử. | `[BRD]` `[Use Case Diagram]` `[Activity Diagram]` | **Confirmed** |
| **Quản trị viên (Admin)** | Quản lý hệ thống, cấu hình tham số môi trường, thiết lập ngưỡng cảnh báo an toàn và quản lý tài khoản vận hành. | Quản lý danh mục trạm quan trắc, đoạn sông/kênh, thông số đo đạc, cấu hình ngưỡng cảnh báo thử nghiệm, cấu hình kịch bản và tốc độ sinh dữ liệu mock. | Quản trị hệ thống (Trạm, khu vực, thông số, ngưỡng), Quản lý người dùng, Bật/tắt mock generator, Chọn kịch bản mock. | `[BRD]` | **Confirmed** (Chưa xuất hiện rõ trên frontend demo) |
| **Người dân khu vực ảnh hưởng (Mô phỏng)** | Tiếp nhận thông tin cảnh báo chất lượng nước và thực hiện theo khuyến nghị bảo vệ sức khỏe hoặc sản xuất nông nghiệp. | Chỉ nhận và xem nội dung thông báo mô phỏng được phát hành. | Tiếp nhận thông báo mô phỏng. | `[BRD]` `[Activity Diagram]` | **Confirmed (Actor mô phỏng)** |
| **Nhóm dự án / BA / Dev / AI** | Phát triển, kiểm thử luồng nghiệp vụ và đánh giá mô hình dự báo. | Toàn quyền kiểm soát cấu trúc dữ liệu, thay đổi kịch bản mock trực tiếp bằng API/script hoặc nút bấm trên giao diện. | Kích hoạt kịch bản demo bất thường, random dữ liệu, phát dữ liệu tự động, thiết lập seed data. | `[BRD]` `[Frontend Demo]` | **Confirmed (Hỗ trợ phát triển)** |

### Phân tích sâu về quyền hạn và ranh giới:
* **Đăng nhập và phân quyền:** MVP cần hỗ trợ tối thiểu 2 tài khoản đăng nhập tương ứng với 2 role: Cán bộ chuyên môn (vận hành nghiệp vụ) và Quản trị viên (cấu hình hệ thống). [BRD]
* **Phân quyền theo địa lý/tổ chức:** Trong MVP, chưa có yêu cầu phân quyền cán bộ theo từng trạm hay khu vực cụ thể; cán bộ đăng nhập có thể xem và xử lý cảnh báo của toàn bộ 5 trạm thí điểm. [BRD] [Suy luận kỹ thuật]
* **Tách biệt vai trò trong tương lai:** Hiện tại, cán bộ trực trạm thực hiện từ bước xác minh đến phê duyệt và phát hành thông báo. Khi chuyển sang giai đoạn chạy thực tế, cần đánh giá tách biệt vai trò Người xác minh (Cán bộ trực trạm) và Người phê duyệt/Phát hành (Lãnh đạo đơn vị). [BRD]

---

## PHẦN 3 – MODULE VÀ DANH SÁCH CHỨC NĂNG

Các module chức năng cốt lõi được xây dựng trên cơ sở đối chiếu BRD và Frontend Demo:

| Module | Chức năng | Actor | Input | Output | Business Rule | Nguồn | Trạng thái |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Auth** | Đăng nhập hệ thống | Cán bộ trực, Admin | Username, Password | Access Token, Session | Mật khẩu băm (bcrypt), JWT Token. | `[BRD]` | Confirmed |
| **Dashboard** | Giám sát chất lượng nước thời gian thực | Cán bộ trực | Lọc theo trạm, thông số | Trực quan hóa WQI, 4 thông số chính, trend sparkline | Hiển thị cờ chất lượng (VALID/INVALID), nhãn MOCK. [BRD] | `[BRD]` `[Frontend Demo]` | Confirmed |
| **AI Forecast** | Dự báo xu hướng 24-48 giờ | Cán bộ trực | Chọn khoảng thời gian (15m, 30m, 60m...) | Điểm rủi ro, trajectory xu hướng, khuyến nghị | AI chỉ đưa ra đề xuất, không tự động ra quyết định. [BRD] | `[BRD]` `[Frontend Demo]` | Confirmed |
| **Alert Box** | Hộp thư cảnh báo gần đây | Cán bộ trực | Sự kiện hệ thống tự tạo | Danh sách cảnh báo phân mức độ rủi ro | Cảnh báo được kích hoạt khi vượt ngưỡng hoặc xu hướng AI xấu. | `[BRD]` `[Frontend Demo]` | Confirmed |
| **Alert Verification** | Xác minh và Quyết định | Cán bộ trực | Căn cứ cảnh báo, kết luận, lý do | Trạng thái cảnh báo chuyển đổi (Confirmed/Rejected) | Khi bác bỏ bắt buộc nhập lý do. AI không tự ghi đè quyết định. | `[BRD]` `[Activity Diagram]` | Confirmed (Trên FE mới là mockup) |
| **Notification** | Phát hành thông báo mô phỏng | Cán bộ trực | Nội dung thông báo, phạm vi ảnh hưởng | Bản tin thông báo (mô phỏng) | Chỉ phát hành khi cảnh báo đã CONFIRMED. Lưu vết phiên bản. | `[BRD]` `[Activity Diagram]` | Confirmed (Trên FE mới là mockup) |
| **Station Mgmt** | Quản lý trạm quan trắc | Admin | Thông tin trạm, tọa độ, lưu vực | Danh mục trạm số hóa | Phục vụ liên kết dữ liệu Digital Twin theo vùng địa lý. | `[BRD]` | Should Have (Seed data trước) |
| **Threshold Config** | Cấu hình ngưỡng | Admin | Thông số, ngưỡng warning/critical | Bộ quy tắc so khớp dữ liệu | Ngưỡng MVP là cấu hình thử nghiệm, không đại diện pháp lý. | `[BRD]` | Should Have |
| **Mock Mgmt** | Quản lý kịch bản sinh dữ liệu | Admin / Dev | Kịch bản (Bình thường, Bất thường), tốc độ | Chuỗi dữ liệu đo liên tục | Cho phép chạy tự động, random đơn lẻ, hoặc ghi đè thủ công. | `[BRD]` `[Frontend Demo]` | Confirmed (Phục vụ demo/dev) |
| **Audit Logs** | Tra cứu lịch sử và truy vết | Cán bộ trực, Admin | Lọc theo thời gian, trạm, user | Nhật ký hoạt động chi tiết | Mọi thay đổi trạng thái cảnh báo và quyết định phải được lưu vết. | `[BRD]` | Confirmed |

---

## PHẦN 4 – PHÂN TÍCH USE CASE

### UC-02: Theo dõi trạng thái nước
* **Mục tiêu:** Cung cấp cho Cán bộ trực cái nhìn tổng quan thời gian thực về chất lượng nước mặt tại các trạm.
* **Actor chính:** Cán bộ chuyên môn trực trạm.
* **Trigger:** Người dùng truy cập Dashboard hoặc chuyển đổi trạm quan trắc trên bộ lọc.
* **Điều kiện trước:** Người dùng đã đăng nhập hệ thống và dữ liệu mock đã được sinh vào DB.
* **Main flow:**
  1. Hệ thống hiển thị điểm WQI tổng hợp và trạng thái chất lượng (Tốt/Trung bình/Xấu).
  2. Hệ thống hiển thị các Metric card chứa giá trị tức thời của pH, DO, Độ đục, Nhiệt độ và các thông số phụ (Độ dẫn điện, TDS, ORP, Mực nước).
  3. Hệ thống hiển thị Sparkline (đường biểu diễn xu hướng mini) cho từng thông số.
  4. Người dùng lọc theo Trạm quan trắc để cập nhật dữ liệu tương ứng.
* **Alternative flow:** Người dùng chọn tab thông số trong Trend Panel để hiển thị biểu đồ SVG chi tiết của 36 bản ghi gần nhất.
* **Business rules:** [BRD]
  - Dữ liệu hiển thị phải có nhãn "DỮ LIỆU MÔ PHỎNG" hoặc "MOCK".
  - Phải hiển thị thời điểm cập nhật cuối cùng của dữ liệu để đảm bảo tính cập nhật.
* **Màn hình liên quan:** SCR-01 (Tổng quan giám sát), SCR-02 (Chi tiết trạm).
* **API dự kiến:** `GET /api/v1/stations/{id}/current-measurements`, `GET /api/v1/stations/{id}/historical-measurements?limit=36`.

### UC-05: Xác minh và quyết định cảnh báo
* **Mục tiêu:** Cán bộ trực trạm thẩm định cảnh báo do AI phát hiện, đưa ra kết luận đồng ý (xác nhận) hoặc từ chối (bác bỏ).
* **Actor chính:** Cán bộ chuyên môn trực trạm.
* **Trigger:** Có cảnh báo mới (NEW) xuất hiện trong Alerts Panel hoặc Hộp thư cảnh báo.
* **Điều kiện trước:** Hệ thống đã tự động tạo cảnh báo dựa trên quy tắc ngưỡng hoặc AI phát hiện bất thường.
* **Main flow:**
  1. Cán bộ trực click vào cảnh báo để mở Hồ sơ xác minh.
  2. Hệ thống hiển thị bằng chứng: dữ liệu thực tế vượt ngưỡng, biểu đồ xu hướng, đường dự báo AI và độ tin cậy.
  3. Cán bộ thực hiện đối chiếu chéo (ví dụ: kiểm tra xem thiết bị có bị lỗi hỏng thông qua cờ chất lượng hoặc các trạm lân cận).
  4. Cán bộ chọn hành động: "Xác nhận" (CONFIRMED) hoặc "Bác bỏ" (REJECTED).
  5. Cán bộ nhập ghi chú kết luận và lý do xử lý.
  6. Hệ thống cập nhật trạng thái cảnh báo và ghi nhận log truy vết.
* **Exception flow:** Nếu chọn "Bác bỏ" mà không nhập lý do, hệ thống báo lỗi và yêu cầu nhập trường bắt buộc.
* **Business rules:** [BRD]
  - AI chỉ đóng vai trò khuyến nghị, không tự ý chuyển trạng thái từ NEW sang CONFIRMED/REJECTED.
  - Phải lưu thông tin người xác minh (User ID) và thời gian thực hiện thao tác (Timestamp).
* **Màn hình liên quan:** SCR-04 (Hộp thư cảnh báo), SCR-05 (Hồ sơ xác minh).
* **API dự kiến:** `POST /api/v1/alerts/{id}/verify` (body: `{ action: "confirm"|"reject", reason: "..." }`).

---

## PHẦN 5 – PHÂN TÍCH ACTIVITY DIAGRAM

Quy trình vận hành đầu - cuối được trích xuất từ sơ đồ hoạt động (swimlane tương ứng hệ thống mô phỏng MVP): [Activity Diagram]

| Bước | Actor/Hệ thống | Hành động | Dữ liệu đầu vào | Điều kiện kiểm tra | Dữ liệu đầu ra | Ghi chú |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | Nguồn dữ liệu | Sinh dữ liệu đo chất lượng nước (chu kỳ tự động hoặc trigger) | Cấu hình kịch bản (Bình thường / Bất thường) | Tốc độ chu kỳ sinh dữ liệu | Bản ghi đo thô (Raw payload) | MVP dùng mock dữ liệu ngẫu nhiên gắn cờ MOCK |
| **2** | Hệ thống UDT | Kiểm tra chất lượng dữ liệu | Bản ghi đo thô | Kiểm tra khoảng giá trị hợp lệ, dữ liệu thiếu, trùng lặp | Gắn cờ chất lượng (VALID/SUSPECT/INVALID) | Gắn nhãn để phân biệt lỗi cảm biến với ô nhiễm thật |
| **3a** | Hệ thống UDT | Gắn cờ SUSPECT/INVALID nếu dữ liệu lỗi | Bản ghi lỗi | **D01:** Dữ liệu hợp lệ? -> [Không] | Lưu DB, dừng luồng phân tích AI cho bản ghi này | Tránh đưa dữ liệu lỗi vào huấn luyện/dự báo |
| **3b** | Hệ thống UDT | Cập nhật Digital Twin theo khu vực nếu hợp lệ | Bản ghi hợp lệ | **D01:** Dữ liệu hợp lệ? -> [Có] | Cập nhật điểm WQI và trạng thái trạm trên dashboard | Đồng bộ hóa dữ liệu hiển thị hiện tại |
| **4** | Hệ thống AI | Phân tích phát hiện bất thường & chạy mô hình dự báo 24-48 giờ | Chuỗi dữ liệu lịch sử của trạm | Thuật toán AI / logic mô phỏng | Dự báo trị số, Anomaly Score, Risk Score, Mức tin cậy | Dự báo xu hướng thay đổi (tăng/giảm) trong 24-48h |
| **5a** | Hệ thống AI | Lưu kết quả dự báo và tiếp tục theo dõi | Kết quả phân tích | **D02:** Có nguy cơ vượt ngưỡng? -> [Không] | Cập nhật biểu đồ đường dự báo trên dashboard | Kết thúc chu kỳ bình thường |
| **5b** | Hệ thống AI | Tạo hồ sơ cảnh báo sớm | Kết quả phân tích nguy cơ | **D02:** Có nguy cơ vượt ngưỡng? -> [Có] | Cảnh báo trạng thái NEW với bằng chứng | Tạo lập sự kiện cảnh báo trong Hộp thư |
| **6** | Cán bộ trực | Tiếp nhận và xem hồ sơ xác minh cảnh báo | Cảnh báo NEW, bằng chứng, biểu đồ | Thẩm định thủ công của cán bộ | Kết luận xác minh | Đối chiếu với cờ chất lượng thiết bị và trạm lân cận |
| **7a** | Cán bộ trực | Bác bỏ cảnh báo | Kết luận xác minh | **D03:** Xác nhận? -> [Không] | Cảnh báo trạng thái REJECTED + Lý do | Kết thúc luồng không phát hành |
| **7b** | Cán bộ trực | Xác nhận cảnh báo & phê duyệt nội dung phát hành | Kết luận xác minh | **D03:** Xác nhận? -> [Có] | Cảnh báo trạng thái CONFIRMED, Dự thảo thông báo | Xác định phạm vi ảnh hưởng (khu vực sông/kênh) |
| **8** | Cán bộ trực | Thực hiện thao tác phát hành thông báo mô phỏng | Dự thảo thông báo đã duyệt | Quyết định phát hành | Bản tin cảnh báo trạng thái PUBLISHED | Lưu lịch sử phiên bản để cập nhật hoặc thu hồi nếu cần |
| **9** | Người dân | Nhận thông báo (mô phỏng trên hệ thống) | Bản tin cảnh báo | Sự kiện phát hành thành công | Thực hiện hành động ứng phó (giả lập) | Kết thúc quy trình nghiệp vụ |

---

## PHẦN 6 – PHÂN TÍCH FRONTEND DEMO

### 6.1. Danh sách màn hình và mức độ hoàn thiện
Từ phân tích DOM thực tế của link Demo, hệ thống hiện tại được thiết kế theo dạng **Single Page Application (SPA)** tập trung mọi thông tin vào một màn hình Dashboard duy nhất. [Frontend Demo]

| Màn hình | Route | Mục đích | Thành phần UI hiện có | Dữ liệu hiển thị | Thao tác trên FE | Trạng thái tích hợp |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Dashboard chính** | `/` | Giám sát tập trung, giả lập kịch bản dữ liệu và hỗ trợ ra quyết định. | Header, Action buttons, Bộ lọc trạm, Overview Gauge, Metric cards, AI Decision Panel, Trend Panel, Alerts Panel, Station Panel, Secondary Metrics. | Giá trị đo 8 thông số, đường dự báo AI, danh sách 3 cảnh báo tĩnh, danh mục 5 trạm thí điểm. | - Chọn trạm (Cập nhật tiêu đề trạm nhưng dữ liệu chart/metric chưa đổi động thực sự).<br>- Chọn tab thông số biểu đồ (pH active, đổi tab chưa render lại SVG động).<br>- Click "Nhập dữ liệu" (Hiện Modal form tĩnh).<br>- Click "Random" (Đổi giá trị ngẫu nhiên tức thời).<br>- Click "Phát dữ liệu tự động" (Tạo hiệu ứng pulse).<br>- Click "Tạo tình huống bất thường" (Đổi dashboard sang trạng thái Cảnh báo - WQI 58, DO & Độ đục vượt ngưỡng, tăng cảnh báo thứ 4).<br>- Click "Ghi nhận khuyến nghị" (Đổi trạng thái "Chờ quyết định" -> "Đã ghi nhận"). | **Frontend-only & Mock-data tĩnh** (Hành vi đổi state hoàn toàn xử lý bằng JS client, chưa kết nối API). |
| **Quản trị hệ thống** | Chưa có | Quản trị viên quản lý trạm, ngưỡng, tài khoản. | Chưa được triển khai trên giao diện demo. | Không có | Không có | **Placeholder trong thiết kế BRD** |

### 6.2. Phân tích Chi tiết Biểu đồ (Trend Panel)
* **Loại biểu đồ:** Khung SVG vẽ đồ thị đường (Line Chart) kết hợp vùng phủ màu (Area Chart) phía dưới. [Frontend Demo]
* **Trục X (Thời gian):** Hiển thị các mốc thời gian trong ngày (Ví dụ: 05:05 -> 06:05 -> 07:00 -> 08:00) gồm 36 điểm dữ liệu gần nhất.
* **Trục Y (Trị số):** Co dãn theo dải giá trị thông số được chọn (ví dụ với pH: dải từ 6.89 đến 7.52).
* **Bộ lọc tích hợp:** Tabs chọn 4 thông số: pH, Oxy hòa tan, Độ đục, Nhiệt độ.
* **Dữ liệu đầu vào dự kiến:** Chuỗi thời gian (time-series) gồm cặp giá trị `[timestamp, value]`.
* **API backend dự kiến cung cấp:** `GET /api/v1/stations/{id}/chart-data?parameter={code}&limit=36`.

---

## PHẦN 7 – PHÂN TÍCH DOMAIN MODEL

Dựa trên yêu cầu nghiệp vụ và cấu trúc dữ liệu mô phỏng, dưới đây là ERD logic đề xuất: [BRD] [Suy luận kỹ thuật]

### Sơ đồ ERD (Mermaid)
```mermaid
erDiagram
    MONITORING_STATION ||--o{ WATER_QUALITY_MEASUREMENT : records
    MONITORING_STATION ||--o{ THRESHOLD_CONFIG : has
    MONITORING_STATION ||--o{ ALERT_EVENT : triggers
    WATER_BODY ||--o{ MONITORING_STATION : contains
    USER ||--o{ ALERT_EVENT : handles
    ALERT_EVENT ||--o| NOTIFICATION_MOCK : generates
    ALERT_EVENT ||--o{ ALERT_STATUS_HISTORY : audits
    MOCK_SCENARIO ||--o{ WATER_QUALITY_MEASUREMENT : simulates

    USER {
        string user_id PK
        string username
        string password_hash
        string role "ADMIN / OFFICER"
        datetime created_at
    }

    WATER_BODY {
        string water_body_id PK
        string name "Sông Hậu, Sông Cần Thơ..."
        string type "Sông / Kênh / Rạch"
    }

    MONITORING_STATION {
        string station_id PK
        string code "CT-SW-01"
        string name "Cái Khế"
        string water_body_id FK
        double latitude
        double longitude
        string status "ONLINE / OFFLINE"
        datetime last_updated
    }

    WATER_QUALITY_MEASUREMENT {
        string observation_id PK
        datetime timestamp
        string station_id FK
        string source_type "MOCK / IOT"
        double ph
        double dissolved_oxygen
        double temperature
        double turbidity
        double conductivity
        double tds
        double orp
        double water_level
        double battery_voltage
        string quality_flag "VALID / SUSPECT / INVALID"
        string scenario_id FK
    }

    THRESHOLD_CONFIG {
        string threshold_id PK
        string station_id FK
        string parameter_code "ph / do / turbidity"
        double warning_low
        double warning_high
        double critical_low
        double critical_high
    }

    ALERT_EVENT {
        string alert_id PK
        string incident_id
        datetime created_at
        string station_id FK
        string parameter_code
        double current_value
        double predicted_value
        double risk_score
        double confidence
        string status "NEW / ACKNOWLEDGED / VERIFYING / CONFIRMED / REJECTED / CLOSED"
        string assigned_officer_id FK
        string conclusion
        string rejection_reason
    }

    ALERT_STATUS_HISTORY {
        string history_id PK
        string alert_id FK
        string old_status
        string new_status
        string actor_id FK
        datetime changed_at
        string note
    }

    NOTIFICATION_MOCK {
        string notification_id PK
        string alert_id FK
        string title
        string risk_level "INFO / WARNING / DANGER"
        string affected_area "Khu vực Cái Khế"
        string description
        string recommendations
        string status "DRAFT / PUBLISHED / REVOKED"
        string publisher_id FK
        datetime published_at
    }

    MOCK_SCENARIO {
        string scenario_id PK
        string name "Bình thường / Độ đục tăng nhanh"
        json rules "Quy luật sinh dữ liệu"
    }
```

### Bảng phân tích mức độ cần thiết của các Entity:
* **Aggregate Root:** `MonitoringStation` (quản lý trạm và cấu hình liên quan) và `AlertEvent` (quản lý vòng đời sự cố và ra quyết định). [Suy luận kỹ thuật]
* **Volume lớn nhất:** `WaterQualityMeasurement` (lưu trữ toàn bộ chuỗi dữ liệu lịch sử mô phỏng). Cần đánh giá đánh index vào `station_id` + `timestamp`. [Suy luận kỹ thuật]
* **Soft Delete:** Cần áp dụng cho `MonitoringStation` và `User` để tránh mất tính toàn vẹn tham chiếu lịch sử đo đạc và audit log. [Suy luận kỹ thuật]

---

## PHẦN 8 – PHÂN TÍCH MOCK DATA

### 8.1. Nguồn mock data tối ưu cho MVP
Đề xuất sử dụng **kết hợp Database Seed và một Backend Background Job (Scheduler)**: [Suy luận kỹ thuật]
* **Database Seed:** Tạo sẵn cấu hình tĩnh về 5 trạm quan trắc, tọa độ GIS, 8 thông số cơ bản và ngưỡng cảnh báo chuẩn.
* **Backend Background Job (Ví dụ dùng Cron job hoặc setInterval):** Cứ mỗi 5 hoặc 10 phút (có thể cấu hình tăng tốc lên 30 giây để tiện demo), job này sẽ tự động sinh 1 bản ghi đo đạc mới (`WaterQualityMeasurement`) cho mỗi trạm dựa theo kịch bản đang hoạt động.
* **Lý do đề xuất:** Giúp dữ liệu dashboard liên tục chuyển động (giống như có luồng IoT thật đẩy về), đồng thời cho phép AI dự báo và biểu đồ xu hướng tự động vẽ lại sát thực tế nhất.

### 8.2. Hai chế độ dữ liệu
Hệ thống bắt buộc phải hỗ trợ cả hai chế độ: [BRD]
1. **Static Mock Data:** Nạp một chuỗi lịch sử tĩnh (ví dụ: dữ liệu của 7 ngày trước đó) vào database để khi cán bộ mở dashboard lên lập tức có biểu đồ xu hướng 36 bản ghi và các chỉ số chuẩn để xem ngay, không phải chờ generator sinh.
2. **Simulated Time-Based Data:** Khi cán bộ click "Phát dữ liệu tự động" hoặc trigger "Tạo tình huống bất thường", backend sẽ sinh dữ liệu liên tục theo thời gian thực (real timestamp). Điều này phục vụ việc demo luồng nhảy cảnh báo tự động trên giao diện (Reactive UI).

### 8.3. Danh sách kịch bản mô phỏng (Mock Scenarios) [BRD] [Frontend Demo]

| Scenario ID | Tên kịch bản | Mục đích | Dữ liệu đầu vào mô phỏng | Kết quả mong đợi | API liên quan |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **SC-01** | Bình thường | Mô phỏng trạm vận hành ổn định trong điều kiện thời tiết tốt. | pH: 7.2 - 7.5, DO: 5.8 - 6.2 mg/L, Độ đục: 20 - 25 NTU, Temp: 28 - 30°C. | WQI tổng hợp đạt 90-98 điểm (Tốt). AI báo rủi ro thấp (Ổn định). Không có cảnh báo mới. | `POST /api/v1/mock/scenario/normal` |
| **SC-02** | Độ đục tăng nhanh | Mô phỏng sạt lở bờ sông hoặc lũ thượng nguồn đổ về mang theo nhiều phù sa. | Độ đục tăng vọt từ 24 NTU lên 70 NTU trong 3 chu kỳ đo. Các chỉ số khác dao động nhẹ. | Cảnh báo mức Warning: "Độ đục tăng nhanh tại trạm Cái Khế". WQI giảm xuống khoảng 70. | `POST /api/v1/mock/scenario/turbidity-surge` |
| **SC-03** | DO giảm sâu nguy hiểm | Mô phỏng hiện tượng tảo nở hoa hoặc xả thải hữu cơ gây ô nhiễm hữu cơ nghiêm trọng. | DO giảm liên tục từ 6.0 mg/L xuống dưới 4.5 mg/L. Anomaly score đạt 100%. | Cảnh báo mức Danger: "DO dưới ngưỡng theo dõi tại trạm Hưng Lợi". AI đề xuất khuyến nghị xử lý khẩn cấp. | `POST /api/v1/mock/scenario/do-drop` |
| **SC-04** | Mất kết nối thiết bị | Mô phỏng trạm gặp sự cố mất nguồn hoặc hỏng cảm biến. | Backend dừng sinh dữ liệu mới cho trạm. | Dashboard hiển thị trạng thái trạm OFFLINE, cảnh báo độ mới dữ liệu (Cập nhật cuối > 1 giờ trước). | `POST /api/v1/mock/scenario/station-offline` |

---

## PHẦN 9 – PHÂN TÍCH THÔNG SỐ CHẤT LƯỢNG NƯỚC

Dưới đây là bảng chuẩn hóa các thông số chất lượng nước xuất hiện trong BRD và Frontend Demo:

| Chỉ số | Tên hiển thị | Đơn vị | Khoảng hợp lệ | Ngưỡng Warning | Ngưỡng Critical | Cách hiển thị màu sắc | Nguồn xác định |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **pH** | pH | - | 0.0 – 14.0 | `< 6.5` hoặc `> 8.5` | `< 5.5` hoặc `> 9.0` | Xanh lá (Bình thường), Vàng (Cảnh báo), Đỏ (Nguy hiểm) | `[BRD]` `[Frontend Demo]` |
| **DO** | Oxy hòa tan | mg/L | 0.0 – 20.0 | `< 5.0` | `< 4.0` | Chuẩn `> 5.0` là xanh. Dưới 5.0 chuyển vàng/đỏ. | `[BRD]` `[Frontend Demo]` |
| **Turbidity** | Độ đục | NTU | 0.0 – 1000.0 | `> 50.0` | `> 100.0` | Chuẩn `< 50` là xanh. | `[BRD]` `[Frontend Demo]` |
| **Temperature**| Nhiệt độ | °C | 0.0 – 50.0 | `< 25.0` hoặc `> 32.0` | `< 20.0` hoặc `> 35.0` | Chuẩn `25 - 32` là xanh. | `[BRD]` `[Frontend Demo]` |
| **EC** | Độ dẫn điện | µS/cm | 0 – 10000 | `> 1500` | `> 2000` | Chuẩn `< 1500` | `[BRD]` `[Frontend Demo]` |
| **TDS** | Tổng chất rắn hòa tan | mg/L | 0 – 5000 | `> 1000` | `> 1500` | Chuẩn `< 1000` | `[BRD]` `[Frontend Demo]` |
| **ORP** | Điện thế khử | mV | -1000 – 1000| Outside `150 – 300` | Outside `100 – 400` | Chuẩn `150 - 300` | `[BRD]` `[Frontend Demo]` |
| **Water Level**| Mực nước | m | -10.0 – 20.0| Cấu hình theo trạm | Cấu hình theo trạm | Tùy thuộc vào mùa lũ/cạn | `[BRD]` `[Frontend Demo]` |
| **Battery** | Điện áp pin | V | 0.0 – 15.0 | `< 11.0` (Yếu pin) | `< 10.0` (Cạn pin) | Không hiển thị trên FE chính, dùng cho giám sát thiết bị. | `[BRD]` |

* **Quy tắc làm tròn:** Các chỉ số pH, DO, Temperature, Water Level làm tròn đến **2 chữ số thập phân**; Turbidity, EC, TDS, ORP làm tròn đến **1 chữ số thập phân hoặc số nguyên** để phù hợp với định dạng hiển thị trực quan trên Frontend Demo. [Frontend Demo] [Suy luận kỹ thuật]
* **Timezone:** Toàn bộ hệ thống thống nhất sử dụng múi giờ Việt Nam **UTC+7** (ISO 8601 format: `YYYY-MM-DDTHH:mm:ss+07:00`) cho tất cả các timestamp hiển thị trên giao diện và lưu trữ DB. [BRD] [Suy luận kỹ thuật]

---

## PHẦN 10 – THIẾT KẾ CẤU TRÚC MOCK PAYLOAD

Đề xuất cấu trúc JSON payload cho bản ghi dữ liệu đo đạc giả lập đẩy về backend (tương thích hoàn toàn với cấu trúc IoT Core trong tương lai): [Suy luận kỹ thuật]

```json
{
  "observation_id": "obs_8f3d1b2e-7c9a-4c3d-b2e1-0f8a9b8c7d6e",
  "timestamp": "2026-07-25T17:46:00+07:00",
  "station_id": "CT-SW-01",
  "source_type": "MOCK",
  "scenario_id": "SC-02",
  "metrics": {
    "ph": {
      "value": 6.88,
      "unit": "pH",
      "status": "VALID"
    },
    "dissolved_oxygen_mg_l": {
      "value": 4.51,
      "unit": "mg/L",
      "status": "VALID"
    },
    "temperature_c": {
      "value": 29.7,
      "unit": "°C",
      "status": "VALID"
    },
    "turbidity_ntu": {
      "value": 70.4,
      "unit": "NTU",
      "status": "VALID"
    },
    "electrical_conductivity_us_cm": {
      "value": 921.0,
      "unit": "µS/cm",
      "status": "VALID"
    },
    "tds_mg_l": {
      "value": 470.0,
      "unit": "mg/L",
      "status": "VALID"
    },
    "orp_mv": {
      "value": 179.0,
      "unit": "mV",
      "status": "VALID"
    },
    "water_level_m": {
      "value": 1.81,
      "unit": "m",
      "status": "VALID"
    },
    "battery_voltage": {
      "value": 12.4,
      "unit": "V",
      "status": "VALID"
    }
  },
  "quality_flag": "VALID",
  "raw_payload": "{\"dev_id\":\"CT-SW-01\",\"t\":1784976360,\"ph\":6.88,\"do\":4.51,\"temp\":29.7,\"turb\":70.4,\"ec\":921,\"tds\":470,\"orp\":179,\"wl\":1.81,\"bat\":12.4}"
}
```

---

## PHẦN 11 – API INVENTORY SƠ BỘ

Dưới đây là danh mục API Backend đề xuất để đáp ứng toàn bộ chức năng của MVP: [Suy luận kỹ thuật]

| Method | Endpoint | Module | Actor | Mục đích | Request Body / Query Params | Response JSON |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/auth/login` | Auth | Tất cả | Đăng nhập hệ thống | `{username, password}` | `{token, user: {id, role}}` |
| `GET` | `/api/v1/dashboard/summary` | Dashboard | Cán bộ | Lấy số liệu tổng hợp WQI, số trạm kết nối | - | `{total_stations, online_stations, overall_wqi, active_alerts_count}` |
| `GET` | `/api/v1/stations` | Stations | Tất cả | Lấy danh sách 5 trạm quan trắc | - | `[{id, code, name, area, lat, lng, status, score}]` |
| `GET` | `/api/v1/stations/{id}/measurements/latest` | Measurements | Tất cả | Lấy bản ghi đo đạc mới nhất của trạm | - | `{timestamp, metrics: {...}, quality_flag}` |
| `GET` | `/api/v1/stations/{id}/measurements/history` | Measurements | Cán bộ | Lấy chuỗi lịch sử vẽ biểu đồ xu hướng | `?parameter=ph&limit=36` | `[{timestamp, value}]` |
| `GET` | `/api/v1/stations/{id}/forecast` | AI Forecast | Cán bộ | Lấy dự báo sớm từ logic AI mô phỏng | `?horizon_minutes=30` | `{predicted_at, confidence, risk_score, risk_level, trend_description, trajectory: [...]}` |
| `GET` | `/api/v1/alerts` | Alerts | Cán bộ | Danh sách cảnh báo | `?status=NEW&limit=10` | `[{alert_id, station_name, parameter, current_value, risk_level, time}]` |
| `POST` | `/api/v1/alerts/{id}/verify` | Alerts | Cán bộ | Xác minh cảnh báo (Confirm/Reject) | `{action: "confirm"\|"reject", reason: "...", conclusion: "..."}` | `{status: "success", alert_id, new_status}` |
| `POST` | `/api/v1/notifications` | Notification | Cán bộ | Tạo bản nháp và phát hành thông báo | `{alert_id, title, description, recommendations, affected_area}` | `{notification_id, status: "PUBLISHED"}` |
| `POST` | `/api/v1/mock/trigger-anomaly` | Mock | Dev / Cán bộ | Kích hoạt tình huống bất thường phục vụ demo | `{scenario_id: "SC-03"}` | `{status: "triggered", affected_station: "CT-SW-01"}` |
| `POST` | `/api/v1/mock/reset` | Mock | Dev / Admin | Reset toàn bộ database về trạng thái seed sạch | - | `{status: "database_reset_completed"}` |

---

## PHẦN 12 – MAPPING FRONTEND VỚI API

Bảng ánh xạ các thành phần giao diện trên Frontend Demo với API Backend tương ứng: [Suy luận kỹ thuật]

| Màn hình/Component | Dữ liệu cần hiển thị | API dự kiến gọi | Tham số truyền | Tần suất gọi | Phương án xử lý khi chưa có API |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Topbar (Thời gian & Live indicator)** | Ngày giờ hiện hành, trạng thái kết nối backend. | - (Chạy local clock) | - | Liên tục (mỗi giây) | Sử dụng JS `new Date()` hiển thị tại client. |
| **Bộ lọc Trạm (Selectbox)** | Tên và mã 5 trạm thí điểm. | `GET /api/v1/stations` | - | Chỉ gọi 1 lần khi load trang | Hardcode danh sách tĩnh 5 trạm trong code react state. |
| **Overview Gauge (WQI)** | Điểm số chất lượng nước tổng hợp (0-100) và nhãn chữ (Tốt/Xấu). | `GET /api/v1/stations/{id}/measurements/latest` | `station_id` | Định kỳ 10 giây (Long polling) | Mock state khởi tạo 98, giảm xuống 58 khi click bất thường. |
| **Metric Cards (pH, DO, Độ đục, Temp)** | Giá trị đo hiện tại, độ lệch delta và đường sparkline nhỏ. | `GET /api/v1/stations/{id}/measurements/latest` | `station_id` | Định kỳ 10 giây (Long polling) | Dùng mock dữ liệu lưu tại React Context. |
| **AI Decision Panel (Risk & Trajectory)** | Điểm rủi ro (0-100), mức tin cậy, trajectory xu hướng (+10p, +20p, +30p), khuyến nghị và cờ trạng thái quyết định. | `GET /api/v1/stations/{id}/forecast` | `station_id`, `horizon_minutes` | Gọi khi chuyển đổi tab phút (15, 30, 60) hoặc khi có data mới. | Dùng cấu trúc mảng mock tương ứng với 3 mức thời gian (15m, 30m, 60m). |
| **Trend Panel (Biểu đồ chính)** | Biểu đồ SVG thể hiện xu hướng 36 bản ghi của thông số được chọn. | `GET /api/v1/stations/{id}/measurements/history` | `station_id`, `parameter` | Gọi khi chuyển tab thông số (pH, DO, Độ đục, Temp). | Sử dụng mảng 36 phần tử tĩnh vẽ cứng thành thẻ `<polyline>` trong SVG. |
| **Alerts Panel (Cảnh báo gần đây)** | Danh sách cảnh báo thực tế và nút "Tạo tình huống bất thường". | `GET /api/v1/alerts` | `limit=5` | Định kỳ 15 giây | Khởi tạo mảng 3 phần tử tĩnh. Khi click nút "Tạo bất thường" thì chèn thêm phần tử thứ 4 vào đầu mảng. |

---

## PHẦN 13 – KIẾN TRÚC MVP ĐỀ XUẤT

Kiến trúc MVP hướng tới sự đơn giản, độc lập và dễ dàng tích hợp. Nó được thiết kế theo cấu trúc Modular Monolith để dễ dàng bóc tách lớp Mock Data thành lớp IoT Ingestion thực tế sau này. [Suy luận kỹ thuật]

### Sơ đồ Kiến trúc logic (Mermaid)
```mermaid
nodeContext
    subgraph Frontend_App [Trình duyệt Client]
        FE[React SPA / Vite] <--> |REST API / JSON| Auth_Interceptor[Auth & Request Interceptor]
    end

    subgraph Backend_App [REST API Server - Node.js hoặc Python]
        API_Gateway[API Routing & Auth Middleware]
        
        subgraph Business_Layer [Các Module nghiệp vụ]
            Measurement_Service[Measurement Service]
            Alert_Engine[Alert Engine & Threshold Evaluator]
            AI_Forecast_Simulator[AI Forecast Simulator]
            Notification_Service[Notification Service]
        end
        
        subgraph Data_Simulation [Module giả lập dữ liệu]
            Mock_Generator[Mock Data Generator - Background Job]
            Scenario_Manager[Scenario Manager]
        end

        API_Gateway --> Measurement_Service
        API_Gateway --> Alert_Engine
        API_Gateway --> Notification_Service
        API_Gateway --> Scenario_Manager
        
        Mock_Generator --> |Sinh bản ghi định kỳ| Measurement_Service
        Measurement_Service --> |Trigger đánh giá| Alert_Engine
        Alert_Engine --> |Tính toán xu hướng| AI_Forecast_Simulator
    end

    subgraph Database_Layer [Lớp lưu trữ]
        DB[(PostgreSQL / Relational Database)]
    end

    Measurement_Service <--> DB
    Alert_Engine <--> DB
    Notification_Service <--> DB
    Mock_Generator <--> DB
    User_Auth[User Auth Service] <--> DB
    API_Gateway --> User_Auth
```

### Các thành phần chính trong kiến trúc:
1. **Frontend (Vite/React):** Đảm nhiệm hiển thị Dashboard UDT trực quan, tương tác biểu đồ SVG, modal nhập liệu và gửi các request REST API.
2. **Backend Server (Node.js/Express hoặc Python/FastAPI):** Cung cấp các RESTful API endpoints. Lớp bảo mật sử dụng JWT token cho xác thực.
3. **Database (PostgreSQL):** Lưu trữ dữ liệu quan trắc mô phỏng, cấu hình trạm, danh mục ngưỡng, sự cố cảnh báo, lịch sử phê duyệt và thông tin người dùng.
4. **Mock Data Generator & Scenario Manager:** Chạy ngầm định kỳ để tự động ghi dữ liệu vào database theo kịch bản được chọn.
5. **Alert Engine & AI Forecast Simulator:** Đánh giá các giá trị đo tức thời và dự báo xu hướng để tự động đẩy trạng thái cảnh báo sớm vào database khi phát hiện nguy cơ vượt ngưỡng.

---

## PHẦN 14 – ĐỊNH HƯỚNG IOT TRONG TƯƠNG LAI

> [!NOTE]
> **Định hướng tương lai:** Lộ trình dưới đây nằm ngoài phạm vi triển khai của phiên bản MVP hiện tại và chỉ mang tính chất định hướng kiến trúc mở rộng hệ thống. [BRD]

Khi chuyển sang giai đoạn Pilot kết nối thiết bị IoT thật, hệ thống sẽ thực hiện các nâng cấp sau: [Suy luận kỹ thuật]
* **IoT Edge Gateway:** Lắp đặt thiết bị Gateway thu thập dữ liệu từ các cảm biến vật lý đặt tại trạm (phát sóng truyền tin qua sóng di động 4G/5G hoặc LoraWAN).
* **Message Broker (MQTT / Google Cloud PubSub / AWS IoT Core):** Sử dụng giao thức truyền tin siêu nhẹ MQTT để tiếp nhận luồng dữ liệu truyền phát liên tục từ thiết bị về cloud một cách an toàn và bảo mật thông qua chứng chỉ thiết bị (Device Certificates).
* **Device Registry & Provisioning:** Hệ thống quản lý danh sách thiết bị thật, kiểm soát tình trạng thiết bị (online/offline) dựa trên tín hiệu heartbeat thực tế.
* **Streaming Data Pipeline (Apache Kafka / Spark / Cloud Dataflow):** Tiếp nhận dữ liệu streaming tải trọng lớn, làm sạch dữ liệu tự động ở mức ETL trước khi lưu trữ vào Time-series Database (như InfluxDB hoặc TimescaleDB).

---

## PHẦN 15 – YÊU CẦU PHI CHỨC NĂNG

Các yêu cầu phi chức năng cốt lõi được định rõ hoặc suy luận kỹ thuật từ BRD:

* **Bảo mật (Security):** [BRD]
  - Phải có cơ chế xác thực JWT Token cho mọi API nghiệp vụ.
  - Phải phân biệt rõ API công khai (xem dashboard) và API có quyền ghi (xác minh cảnh báo, phát hành thông báo, cấu hình ngưỡng).
* **Độ mới dữ liệu (Data Freshness):** [BRD]
  - Giao diện phải cập nhật timestamp cụ thể của bản ghi đo mới nhất.
  - Phải hiển thị cảnh báo trực quan trên màn hình khi một trạm không nhận được dữ liệu mới quá 3 chu kỳ sinh dữ liệu (mô phỏng mất kết nối).
* **Kiểm toán và Truy vết (Audit Logging):** [BRD]
  - Hệ thống phải lưu vết toàn bộ hoạt động thay đổi trạng thái của Cảnh báo (Ai xác minh, xác minh lúc nào, lý do là gì).
  - Phải lưu lịch sử các phiên bản phát hành/cập nhật/thu hồi của Thông báo mô phỏng.
* **Độ tin cậy của AI (AI Explainability):** [BRD]
  - Báo cáo dự báo AI phải đi kèm chỉ số độ tin cậy (%) và liệt kê rõ thông số đóng góp chính vào nguy cơ rủi ro để cán bộ trực dễ dàng thẩm định.
* **Độ nhất quán về Thời gian (Timezone Consistency):** [BRD]
  - Lưu trữ dữ liệu trong cơ sở dữ liệu phải chuẩn hóa múi giờ UTC, nhưng khi hiển thị ra UI và trong API Response phải sử dụng múi giờ Việt Nam (UTC+7) để tránh cán bộ trực hiểu sai thời điểm xảy ra sự cố.

---

## PHẦN 16 – GAP ANALYSIS (PHÂN TÍCH KHOẢNG TRỐNG)

Đối chiếu chéo giữa 4 nguồn tư liệu: BRD, Use Case Diagram, Activity Diagram và Frontend Demo:

| Hạng mục | Tài liệu BRD | Use Case Diagram | Activity Diagram | Frontend Demo | Nhận xét (Gap) | Hành động khắc phục |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Role Quản trị viên (Admin)** | Có định nghĩa vai trò, nhiệm vụ cấu hình hệ thống, ngưỡng và mock scenarios. | Không xuất hiện trong sơ đồ use case. | Không xuất hiện trong sơ đồ hoạt động. | Chỉ có avatar "TV" (Admin) tĩnh, chưa có màn hình quản trị. | Có sự bất nhất về phạm vi hiển thị của Quản trị viên giữa các tài liệu. | **Cần BA xác nhận:** MVP có cần xây dựng màn hình Admin riêng không, hay chỉ cần cấu hình Admin thông qua Seed data DB và CLI script? |
| **Quy trình Xác minh & Phê duyệt cảnh báo** | Có định nghĩa vòng đời cảnh báo gồm các bước NEW -> ACK -> VERIFYING -> CONFIRMED -> REJECTED -> CLOSED. | Thể hiện UC-05 (Xác minh và quyết định) có extend sang UC-06 (Thông báo mô phỏng). | Thể hiện luồng D03 (Xác nhận) phân nhánh [Có] đi tới A10 (Phê duyệt nội dung) và A11 (Phát hành). | Chỉ hiển thị card khuyến nghị với nút "Ghi nhận khuyến nghị" làm đổi nhãn chữ tĩnh, chưa có màn hình xử lý quy trình. | Frontend demo đang tối giản hóa quy trình xác minh bằng 1 nút bấm tĩnh, trong khi BRD và Diagram yêu cầu một luồng thao tác có ghi nhận kết luận và lý do. | **Đội Dev cần xây dựng:** Modal hoặc tab xử lý cảnh báo chi tiết, cho phép chọn Xác nhận/Bác bỏ, nhập lý do bác bỏ và soạn thảo nội dung thông báo mô phỏng trước khi phát hành. |
| **Thông số Battery Voltage** | Quy định thuộc tính `battery_voltage` trong schema đo đạc để giám sát thiết bị. | Không đề cập. | Không đề cập. | Không hiển thị trên giao diện (chỉ hiển thị 8 thông số chất lượng nước). | Thiếu thông số kiểm soát tình trạng nguồn điện của trạm trên giao diện. | **Đề xuất kỹ thuật:** Đưa thông số này vào phần thông tin chi tiết trạm quan trắc (Station Details) hoặc bảng thông số phụ ở góc dưới. |
| **Khu vực ảnh hưởng** | Yêu cầu cán bộ xác định khu vực hoặc đoạn sông/kênh chịu ảnh hưởng trước khi phát hành thông báo. | Không đề cập trực tiếp. | Thể hiện ở bước **A10**: Xác định khu vực ảnh hưởng. | Chưa có giao diện thể hiện vùng địa lý hoặc bản đồ ảnh hưởng. | Bản đồ GIS hoặc danh sách chọn khu vực bị ảnh hưởng chưa được thể hiện trên Frontend Demo. | **Cần xác nhận:** Trong MVP, khu vực ảnh hưởng có thể là một chuỗi text nhập tay hoặc một combobox chọn các đoạn sông có sẵn (Sông Hậu, Sông Cần Thơ...) liên kết với trạm. |
| **Trạng thái kết nối của trạm** | Yêu cầu hiển thị rõ ràng độ mới dữ liệu và trạng thái kết nối trạm. | Không đề cập. | Thể hiện luồng xử lý cờ chất lượng INVALID/SUSPECT. | Hiển thị tĩnh "5/5 đang kết nối" và "Thiết bị ổn định". | Frontend chưa thể hiện được trạng thái trạm bị mất kết nối hoặc dữ liệu quá cũ (mất đồng bộ). | **Đội Dev cần xây dựng:** Khi dữ liệu đo mới nhất của một trạm vượt quá thời gian cập nhật quy định, trạng thái của trạm trên danh sách sẽ chuyển sang OFFLINE (màu xám/đỏ). |

---

## PHẦN 17 – PHẠM VI MVP VÀ MOSCOW PRIORITIZATION

Để đảm bảo tiến độ dự án và chứng minh được trọn vẹn luồng nghiệp vụ cốt lõi, phạm vi phát triển MVP được phân loại theo phương pháp MoSCoW như sau: [BRD]

### Must Have (Bắt buộc phải có để Demo đầu - cuối)
1. **Module Auth:** Đăng nhập tài khoản Cán bộ chuyên môn để vào hệ thống.
2. **Dashboard Giám sát:** Hiển thị điểm WQI và các thông số đo tức thời của trạm được chọn (pH, DO, Độ đục, Nhiệt độ).
3. **Biểu đồ xu hướng:** Biểu đồ vẽ chuỗi dữ liệu lịch sử 36 bản ghi gần nhất của các thông số.
4. **AI Forecast Simulator:** Module mô phỏng dự báo sớm 24-48 giờ (trajectories) dựa trên dữ liệu hiện tại của trạm.
5. **Hộp thư cảnh báo:** Nhận diện và hiển thị danh sách các cảnh báo tự động tạo ra.
6. **Xác minh Cảnh báo:** Cho phép Cán bộ trực tiếp nhận cảnh báo, chọn Xác nhận/Bác bỏ, bắt buộc nhập lý do nếu bác bỏ và ghi nhận kết luận.
7. **Phát hành thông báo mô phỏng:** Soạn thảo bản tin cảnh báo, chỉ định khu vực ảnh hưởng và nhấn phát hành (giả lập lưu trạng thái trên hệ thống).
8. **Mock Data Generator:** Background service tự động sinh dữ liệu đo đạc theo thời gian thực để dashboard hoạt động liên tục.
9. **Kịch bản Demo bất thường:** Cung cấp nút trigger hoặc API để giả lập nhanh tình huống chất lượng nước biến động xấu (vượt ngưỡng pH, DO hoặc độ đục) để kiểm chứng luồng nhảy cảnh báo tự động.

### Should Have (Nên có nếu kịp tiến độ)
1. **Audit Logs:** Giao diện tra cứu nhật ký thao tác nghiệp vụ của cán bộ trực trạm.
2. **Cấu hình Ngưỡng cảnh báo:** Giao diện cho phép Admin thay đổi ngưỡng warning/critical thử nghiệm cho các thông số của từng trạm.
3. **Cấu hình Mock Scenarios:** Giao diện cho phép Admin thay đổi tốc độ sinh dữ liệu giả lập.

### Could Have (Có thể bổ sung sau)
1. **Tích hợp bản đồ nền đơn giản:** Bản đồ dạng ảnh sơ đồ hiển thị vị trí 5 trạm quan trắc thí điểm.
2. **Xuất báo cáo dữ liệu:** Tính năng xuất dữ liệu quan trắc và danh sách sự cố cảnh báo ra file Excel/CSV.

### Won't Have (Không đưa vào MVP)
1. Kết nối với thiết bị phần cứng thật (cảm biến vật lý, Edge Gateway). [BRD]
2. Gửi tin nhắn SMS, Zalo hoặc Email thật cho người dân. [BRD]
3. Quy trình ký duyệt pháp lý nhiều cấp hành chính. [BRD]

---

## PHẦN 18 – RỦI RO DỰ ÁN (PROJECT RISKS)

Bảng phân tích rủi ro trong phạm vi xây dựng MVP dữ liệu mock: [BRD] [Suy luận kỹ thuật]

| Rủi ro | Nguyên nhân | Khả năng xảy ra | Ảnh hưởng | Biện pháp giảm thiểu |
| :--- | :--- | :--- | :--- | :--- |
| **Dữ liệu mock quá đơn giản, không phản ánh đúng quy luật tự nhiên** | Thuật toán sinh dữ liệu ngẫu nhiên thuần túy (random) không tạo ra xu hướng biến động thực tế (ví dụ: nhiệt độ nước thay đổi theo giờ trong ngày, pH dao động tuần hoàn). | Cao | Trung bình | Xây dựng các hàm toán học (như hàm Sin/Cos) kết hợp nhiễu ngẫu nhiên trong Mock Generator để tạo ra chuỗi dữ liệu biến đổi mượt mà theo chu kỳ ngày đêm. |
| **Thiếu quy tắc xác định khu vực ảnh hưởng** | Tài liệu BRD chưa làm rõ cách thức AI hoặc hệ thống chọn phân vùng sông/kênh bị ảnh hưởng khi cảnh báo kích hoạt. | Trung bình | Trung bình | Thiết lập cấu hình liên kết tĩnh (tuyến tính) trong Database: Mỗi trạm quan trắc sẽ mặc định quản lý một hoặc hai đoạn sông lân cận thuộc khu vực thí điểm. |
| **Sai lệch hợp đồng dữ liệu (Data Contract Mismatch)** | Frontend và Backend phát triển độc lập không thống nhất cấu trúc JSON payload đo đạc và định dạng thời gian. | Cao | Cao | Thiết lập trước tài liệu đặc tả API (API Contract) chi tiết bao gồm JSON schema cho mọi request/response trước khi bước vào lập trình code. |
| **Người sử dụng hiểu lầm dữ liệu mock là dữ liệu thật** | Giao diện hiển thị quá chân thực nhưng không có chỉ dẫn rõ ràng cho người xem thử nghiệm. | Thấp | Cao | Tuân thủ tuyệt đối BRD: Gắn nhãn nổi bật "DỮ LIỆU MÔ PHỎNG", "MOCK DATA", "AI MÔ PHỎNG" tại tất cả các màn hình, cảnh báo và bản tin phát hành. [BRD] |
| **Khó khăn khi chuyển đổi sang IoT thật sau này** | Thiết kế cấu trúc database và REST API backend phụ thuộc cứng (hardcode) vào cơ chế sinh dữ liệu mock. | Trung bình | Cao | Thiết kế lớp tiếp nhận dữ liệu (Ingestion Layer) riêng biệt. API tiếp nhận dữ liệu đo đạc của backend chỉ nhận JSON chuẩn, không quan tâm nguồn gửi là Mock Script hay IoT Gateway thật. |

---

## PHẦN 19 – CÂU HỎI CẦN BA HOẶC PRODUCT OWNER XÁC NHẬN

Để có đầy đủ thông số thiết kế chi tiết cho database và API contract, đội phát triển cần làm rõ các câu hỏi sau: [Suy luận kỹ thuật]

| ID | Câu hỏi cần làm rõ | Lý do cần xác nhận | Ảnh hưởng nếu chưa được trả lời | Mức ưu tiên |
| :--- | :--- | :--- | :--- | :--- |
| **NC-01** | Trạm Hưng Lợi (CT-SW-03) và Ô Môn (CT-SW-05) có dải ngưỡng cảnh báo DO và Độ đục cụ thể là bao nhiêu? | Frontend demo và BRD chưa ghi rõ ngưỡng số liệu khoa học của từng trạm. | Dev không thể code chính xác logic tự động phát cảnh báo (Alert Engine). | **P0 (Critical)** |
| **NC-02** | Hệ thống MVP có yêu cầu xây dựng màn hình giao diện cấu hình ngưỡng và kịch bản cho Admin không? | BRD xếp chức năng này vào "Should" nhưng Frontend demo hiện chưa thiết kế khung cho màn hình này. | Ảnh hưởng trực tiếp đến Scope phát triển frontend và API inventory. | **P0 (Critical)** |
| **NC-03** | Quy tắc tính điểm WQI (Chất lượng nước tổng hợp) mô phỏng trên dashboard là gì? | Dashboard hiển thị điểm số WQI (ví dụ: 98/100, 58/100) nhưng chưa có công thức tính cụ thể. | Backend không thể tính toán trị số hiển thị đồng bộ với các thông số pH, DO, độ đục. | **P1 (High)** |
| **NC-04** | Kịch bản demo bất thường có cần hỗ trợ phục hồi trạng thái tự động (Auto-resolve) sau một khoảng thời gian không? | Tiện lợi cho việc chạy thử nghiệm demo nhiều lần mà không cần reset database thủ công. | Trạng thái dashboard Cái Khế sẽ bị khóa vĩnh viễn ở trạng thái cảnh báo nếu không có cơ chế reset. | **P1 (High)** |
| **NC-05** | Thông báo người dân (mô phỏng) sau khi được cán bộ trực trạm phát hành sẽ hiển thị ở đâu trên giao diện? | Frontend demo hiện tại chưa có khu vực/màn hình hiển thị danh sách các bản tin thông báo đã phát hành. | Thiếu màn hình kiểm chứng kết quả đầu ra cuối cùng của luồng nghiệp vụ. | **P1 (High)** |

---

## PHẦN 20 – DEFINITION OF DONE CHO GIAI ĐOẠN PHÂN TÍCH

Giai đoạn phân tích yêu cầu nghiệp vụ và giải pháp kỹ thuật cho dự án Twin Water MVP được xác nhận hoàn thành khi đáp ứng đủ các tiêu chí:

* [x] Đã đọc toàn bộ tài liệu BRD v1.0 MVP và trích xuất đầy đủ các business rules. [BRD]
* [x] Đã phân tích Use Case Diagram và phân rã chi tiết các Use Case chính cho Cán bộ trực. [Use Case Diagram]
* [x] Đã chuyển đổi đầy đủ Activity Diagram thành bảng luồng nghiệp vụ đầu-cuối chi tiết của MVP. [Activity Diagram]
* [x] Đã truy cập Frontend Demo thực tế, kiểm chứng các hành vi tương tác trên UI (Click thử modal, trigger bất thường và ghi nhận khuyến nghị). [Frontend Demo]
* [x] Đã xác định toàn bộ 8 thông số quan trắc và chuẩn hóa dải trị số, ngưỡng cảnh báo, quy tắc làm tròn số liệu. [BRD] [Frontend Demo]
* [x] Đã thiết kế cấu trúc JSON Payload đại diện cho gói dữ liệu quan trắc mô phỏng. [Suy luận kỹ thuật]
* [x] Đã lập API Inventory đầy đủ các method, endpoint và cấu trúc request/response dự kiến cho backend. [Suy luận kỹ thuật]
* [x] Đã ánh xạ (Mapping) cụ thể từng component trên Frontend Demo với API Backend tương ứng. [Suy luận kỹ thuật]
* [x] Đã xây dựng sơ đồ kiến trúc hệ thống tổng thể và sơ đồ thực thể liên kết dữ liệu (ERD) bằng Mermaid. [Suy luận kỹ thuật]
* [x] Đã thực hiện phân tích Gap Analysis chỉ ra các điểm thiếu hụt giữa tài liệu, sơ đồ vẽ và giao diện thực tế. [Suy luận kỹ thuật]
* [x] Đã phân loại các tính năng theo MoSCoW và làm rõ phạm vi MVP hoàn toàn sử dụng dữ liệu mô phỏng, không có kết nối IoT thật. [BRD]
* [x] Đã lập danh sách câu hỏi cần làm rõ gửi Business Analyst và Product Owner. [Suy luận kỹ thuật]
* [x] **Cam kết nghiêm ngặt:** Không chỉnh sửa hoặc tạo bất kỳ tệp mã nguồn nào của dự án trong giai đoạn này.

---

### KẾT LUẬN BẮT BUỘC CỦA BÁO CÁO

> Phiên bản MVP hiện tại của Twin Water là một hệ thống web mô phỏng hoạt động giám sát chất lượng nước bằng mock data. Việc kết nối thiết bị IoT và cảm biến thật không thuộc phạm vi triển khai hiện tại. Tuy nhiên, data contract và cấu trúc phần mềm nên được thiết kế rõ ràng, hạn chế phụ thuộc cứng vào dữ liệu mẫu, để có thể tích hợp nguồn dữ liệu thật trong tương lai mà không phải viết lại toàn bộ hệ thống.
