BUSINESS REQUIREMENTS DOCUMENT
TWINWATER - HỆ THỐNG UDT GIÁM SÁTCHẤT LƯỢNG NƯỚC MẶT
MVP dữ liệu mô phỏng - Digital Twin - AI dự báo 24-48 giờ - Cảnh báo sớm

[TABLE START]
Phạm vi đã chốt: MVP sử dụng dữ liệu mock để mô phỏng dữ liệu trạm quan trắc tại Đồng bằng sông Cửu Long. Dashboard hiển thị trạng thái chất lượng nước; AI phân tích, dự báo nguy cơ trong 24-48 giờ và tạo cảnh báo; cán bộ chuyên môn trực trạm xem bằng chứng, xác nhận và đưa ra quyết định trước khi phát hành thông báo mô phỏng cho người dân.
[TABLE END]

Phiên bản BRD v1.0
Ngày 20/07/2026
Đối tượng sử dụng tài liệu: Product Owner, ITBA, UX/UI và đội phát triển Backend/Frontend/AI
Căn cứ: nghiệp vụ do chủ đề dự án xác nhận và tài liệu Digital Twin for Surface Water Environmental Monitoring.

# 1. Tóm tắt điều hành

TwinWater là hệ thống UDT hỗ trợ giám sát chất lượng nước mặt tại Đồng bằng sông Cửu Long. Hệ thống hướng tới tiếp nhận dữ liệu liên tục từ thiết bị IoT, biểu diễn trạng thái số theo trạm và khu vực sông/kênh, sử dụng AI phát hiện bất thường và dự báo nguy cơ, sau đó hỗ trợ cán bộ chuyên môn xác minh và đưa ra quyết định.
Trong MVP hiện tại, dữ liệu đầu vào là dữ liệu mô phỏng. Mục tiêu của MVP là chứng minh trọn vẹn flow nghiệp vụ từ dữ liệu đầu vào, dashboard, phân tích AI, cảnh báo, quyết định của cán bộ đến thông báo mô phỏng cho người dân. Kết quả không được sử dụng làm căn cứ quan trắc hoặc cảnh báo ngoài thực tế.

[TABLE START]
Nguyên tắc kiểm soát: AI chỉ tạo dự báo, cảnh báo và khuyến nghị. Cán bộ chuyên môn trực trạm là người xem bằng chứng, xác nhận hoặc bác bỏ và đưa ra quyết định. Hệ thống không tự động phát thông báo công cộng chỉ dựa trên kết quả AI.
[TABLE END]


## 1.1. Kiểm soát tài liệu


[TABLE START]
Thuộc tính | Giá trị
Tên tài liệu | TwinWater - Business Requirements Document
Phiên bản | v1.0 - Baseline MVP dữ liệu mock
Trạng thái | Đã chốt phạm vi nghiệp vụ để team Dev phân tích
Chủ sở hữu tương lai | Cơ quan nhà nước có chức năng quản lý/quan trắc chất lượng nước - Need confirmation đơn vị cụ thể
Khu vực mục tiêu | Đồng bằng sông Cửu Long - Need confirmation tỉnh, sông/kênh và trạm thí điểm
Người dùng chính | Cán bộ chuyên môn trực tại trạm quan trắc
[TABLE END]


## 1.2. Giá trị nghiệp vụ dự kiến

Giảm độ trễ của quy trình lấy mẫu định kỳ và phân tích thủ công.
Quan sát tập trung dữ liệu nhiều trạm và trạng thái từng khu vực sông/kênh.
Nhận biết sớm xu hướng bất lợi trong 24-48 giờ để ưu tiên xác minh và ứng phó.
Cung cấp bằng chứng, độ tin cậy và lịch sử để cán bộ đưa ra quyết định có kiểm soát.
Lưu vết toàn bộ cảnh báo, kết luận và thông báo để phục vụ báo cáo và cải tiến hệ thống.

## 1.3. Ranh giới tài liệu

BRD xác định nhu cầu, phạm vi, actor, luồng, Business Rule và yêu cầu nghiệp vụ cấp cao. Chi tiết API, kiến trúc triển khai, thuật toán AI, thiết kế cơ sở dữ liệu, User Story và Acceptance Criteria sẽ được phân tích trong FRD/backlog sau khi BRD được review.

# 2. Bối cảnh, vấn đề và mục tiêu


## 2.1. Bối cảnh

Hiện tại hoạt động giám sát phụ thuộc nhiều vào lịch lấy mẫu định kỳ. Cán bộ phải đến hiện trường, lấy mẫu, chuyển mẫu đi phân tích, chờ kết quả rồi mới tổng hợp và đánh giá. Quy trình này mất thời gian, dữ liệu không liên tục và có thể khiến việc phát hiện, dự báo hoặc cảnh báo diễn ra muộn.
Mục tiêu tương lai là sử dụng thiết bị IoT gửi dữ liệu liên tục về hệ thống. Trong giai đoạn MVP, dữ liệu mock được dùng để mô phỏng hành vi của thiết bị, kiểm chứng dashboard, AI dự báo, cảnh báo và quy trình ra quyết định trước khi tích hợp dữ liệu thật.

## 2.2. Quy trình AS-IS


[TABLE START]
Bước | Mô tả
AS-01 | Đến khu vực quan trắc theo lịch định kỳ
AS-02 | Lấy mẫu nước và ghi nhận thông tin hiện trường
AS-03 | Chuyển mẫu để phân tích
AS-04 | Chờ và tổng hợp kết quả
AS-05 | Đánh giá tình trạng và phát cảnh báo nếu phát hiện vấn đề
[TABLE END]


## 2.3. Vấn đề nghiệp vụ cần giải quyết


[TABLE START]
ID | Vấn đề | Diễn giải
P-01 | Dữ liệu không liên tục | Kết quả phụ thuộc lịch lấy mẫu nên khó theo dõi biến động giữa hai lần lấy mẫu.
P-02 | Phản ứng chậm | Thời gian lấy mẫu, vận chuyển và phân tích có thể làm chậm việc nhận biết nguy cơ.
P-03 | Khó dự báo sớm | Dữ liệu rời rạc hạn chế khả năng nhận diện xu hướng bất lợi trong 1-2 ngày tới.
P-04 | Thiếu góc nhìn tập trung | Cán bộ khó quan sát đồng thời nhiều chỉ số, nhiều trạm và khu vực liên quan.
P-05 | Thiếu luồng quyết định | Cần liên kết cảnh báo AI với bước cán bộ xác minh, kết luận và chuẩn bị thông báo.
[TABLE END]


## 2.4. Mục tiêu nghiệp vụ

Chứng minh flow đầu-cuối bằng dữ liệu mô phỏng trước khi kết nối IoT thật.
Hiển thị đầy đủ thông số, trạng thái trạm, biểu đồ lịch sử và dự báo trên dashboard.
Phát hiện bất thường và dự báo nguy cơ chất lượng nước trong 24-48 giờ.
Tạo cảnh báo có bằng chứng để cán bộ chuyên môn xác nhận hoặc bác bỏ.
Hỗ trợ cán bộ đưa ra quyết định và phát hành thông báo mô phỏng cho khu vực có nguy cơ.
Lưu lịch sử dữ liệu, kết quả AI, cảnh báo, quyết định và thông báo.

# 3. Phạm vi hệ thống


## 3.1. Phạm vi MVP đã chốt


[TABLE START]
Nhóm phạm vi | Nội dung
Địa lý | Mô phỏng các trạm/khu vực thuộc Đồng bằng sông Cửu Long; danh sách cụ thể Need confirmation.
Dữ liệu | Sinh/nhập dữ liệu mock, gắn nhãn MOCK và mô phỏng trạng thái thiết bị.
Digital Twin | Biểu diễn trạng thái hiện tại và lịch sử theo trạm/khu vực sông-kênh.
AI & dự báo | Phát hiện bất thường, dự báo 24-48 giờ, tính điểm rủi ro và mức tin cậy.
Cảnh báo | Tạo hồ sơ cảnh báo, ưu tiên, tiếp nhận, xác minh, xác nhận hoặc bác bỏ.
Quyết định | Cán bộ chuyên môn xem bằng chứng, ghi kết luận và hành động tiếp theo.
Thông báo | Soạn, phê duyệt, phát hành/cập nhật/thu hồi thông báo mô phỏng.
Truy vết | Lưu lịch sử dữ liệu, kết quả AI, cảnh báo, quyết định và thông báo.
[TABLE END]


## 3.2. Ngoài phạm vi MVP

Kết nối và vận hành thiết bị IoT thật.
Sử dụng kết quả AI làm căn cứ cảnh báo thực tế.
Mô hình thủy văn hoặc lan truyền ô nhiễm đã được kiểm định.
Tích hợp SMS, Zalo, email hoặc cổng thông tin công khai thật.
Quy trình nhiều cấp phê duyệt của cơ quan nhà nước.
Ngưỡng pháp lý, SLA và chính sách lưu trữ/bảo mật chính thức.

## 3.3. Phạm vi giai đoạn sau

Sau khi MVP được chấp nhận, hệ thống có thể chuyển sang pilot IoT thật, bổ sung GIS và mô hình ảnh hưởng, kiểm định AI trên dữ liệu lịch sử, tách vai trò phê duyệt và tích hợp kênh thông báo chính thức.

# 4. Stakeholder và vai trò


[TABLE START]
Vai trò | Nhóm | Trách nhiệm dự kiến
Cán bộ chuyên môn trực trạm | Người dùng chính | Theo dõi dashboard, tiếp nhận cảnh báo, xem bằng chứng, xác nhận/bác bỏ, đưa ra quyết định và phát hành thông báo mô phỏng.
Nhóm dự án/BA | Chủ trì MVP | Quản lý phạm vi, xác nhận flow, điều phối review và quản lý các mục Need confirmation.
Đội phát triển | Thực thi | Xây dựng dữ liệu mock, dashboard, AI mô phỏng, workflow cảnh báo, quyết định và truy vết.
Đội dữ liệu/AI | Phân tích | Thiết kế logic phát hiện/dự báo thử nghiệm, hiển thị độ tin cậy và theo dõi kết quả mô phỏng.
Quản trị viên | Quản trị | Quản lý tài khoản, trạm mô phỏng, khu vực, thông số và ngưỡng thử nghiệm.
Người dân khu vực ảnh hưởng | Actor mô phỏng | Tiếp nhận nội dung cảnh báo mô phỏng và hướng dẫn dự kiến.
Cơ quan nhà nước | Chủ sở hữu tương lai | Need confirmation cơ quan cụ thể, thẩm quyền và mô hình vận hành thực tế.
[TABLE END]


[TABLE START]
Quy ước MVP: Trong prototype, cán bộ chuyên môn trực trạm được phép kiêm các bước xác minh, quyết định và phát hành mô phỏng. Khi triển khai cho cơ quan nhà nước, phải đánh giá việc tách vai trò và phân cấp thẩm quyền.
[TABLE END]


# 5. Luồng nghiệp vụ đầu-cuối

Luồng MVP bắt đầu bằng dữ liệu mock nhưng giữ nguyên ranh giới để thay thế bằng IoT thật ở giai đoạn sau. Hai điểm kiểm soát chính là kiểm tra chất lượng dữ liệu trước khi phân tích và quyết định của cán bộ trước khi phát hành thông báo mô phỏng.
Hình 1. Luồng nghiệp vụ giám sát, cảnh báo sớm và thông báo người dân

[TABLE START]
Bước | Tên bước | Diễn giải
B1 | Sinh/nhận dữ liệu | MVP tạo hoặc nhập dữ liệu mock theo trạm; giao diện nguồn dữ liệu được chuẩn bị để thay bằng IoT sau này.
B2 | Kiểm tra chất lượng | Dữ liệu được kiểm tra khoảng giá trị, thiếu/trùng, tốc độ thay đổi và cờ chất lượng.
B3 | Cập nhật Digital Twin | Dữ liệu hợp lệ được gắn với trạm, đoạn sông/kênh và thời gian để cập nhật trạng thái số.
B4 | AI phân tích | Logic AI/mô phỏng phát hiện bất thường, dự báo 24-48 giờ, tính điểm rủi ro và chỉ số đóng góp chính.
B5 | Tạo cảnh báo sớm | Khi đạt điều kiện cảnh báo, hệ thống tạo hồ sơ sự việc kèm bằng chứng và phạm vi ảnh hưởng sơ bộ.
B6 | Cán bộ xác minh | Cán bộ trực trạm xem dữ liệu, biểu đồ, tình trạng thiết bị và căn cứ cảnh báo.
B7 | Ra quyết định | Cán bộ xác nhận, bác bỏ hoặc tiếp tục theo dõi; ghi kết luận và lý do.
B8 | Thông báo mô phỏng | Với cảnh báo đã xác nhận, cán bộ soạn/phê duyệt và phát hành thông báo mô phỏng cho khu vực liên quan.
B9 | Theo dõi và đóng | Hệ thống tiếp tục theo dõi, cập nhật thông tin, thu hồi cảnh báo khi cần và đóng sự việc.
[TABLE END]


## 5.1. Luồng ngoại lệ chính

Dữ liệu không hợp lệ: gắn cờ SUSPECT/INVALID, không dùng hoặc chỉ dùng theo quy tắc được phê duyệt, đồng thời yêu cầu kiểm tra cảm biến.
Mất kết nối trạm: hiển thị dữ liệu cũ gần nhất kèm thời điểm, cảnh báo tình trạng thiết bị và không tạo cảm giác dữ liệu đang cập nhật.
AI cảnh báo nhưng cán bộ không xác nhận: ghi lý do bác bỏ, tiếp tục theo dõi và dùng kết quả làm dữ liệu phản hồi cho mô hình.
Sự việc được xác nhận nhưng không ảnh hưởng người dân: xử lý nội bộ, không phát thông báo công cộng, vẫn lưu hồ sơ.
Phát hành mô phỏng thất bại: giữ trạng thái chưa phát hành, cho phép thử lại và lưu lỗi.
Thông tin thay đổi: phát bản cập nhật hoặc thu hồi, liên kết với thông báo trước để tránh mâu thuẫn.

# 6. Use Case nghiệp vụ cấp cao


[TABLE START]
ID | Use Case | Actor chính | Mục tiêu
UC-01 | Quản lý dữ liệu mock | Quản trị viên/Dev | Tạo, nhập và lựa chọn kịch bản dữ liệu bình thường hoặc bất thường.
UC-02 | Theo dõi trạng thái nước | Cán bộ chuyên môn | Xem KPI, biểu đồ, trạng thái trạm và khu vực.
UC-03 | Xem dự báo AI | Cán bộ chuyên môn | Xem dự báo 24-48 giờ, điểm rủi ro, độ tin cậy và chỉ số đóng góp.
UC-04 | Tiếp nhận cảnh báo | Cán bộ chuyên môn | Tiếp nhận hồ sơ cảnh báo kèm bằng chứng và thời điểm nguy cơ.
UC-05 | Xác minh và quyết định | Cán bộ chuyên môn | Xác nhận, bác bỏ hoặc tiếp tục theo dõi; ghi kết luận và lý do.
UC-06 | Thông báo mô phỏng | Cán bộ chuyên môn | Soạn, phê duyệt, phát hành, cập nhật hoặc thu hồi thông báo mô phỏng.
UC-07 | Theo dõi và đóng sự việc | Cán bộ chuyên môn | Cập nhật diễn biến, phát bản tin mới và đóng khi điều kiện an toàn được đáp ứng.
UC-08 | Tra cứu lịch sử | Cán bộ chuyên môn | Tra cứu dữ liệu, kết quả AI, cảnh báo, quyết định và thông báo.
UC-09 | Cấu hình hệ thống | Quản trị viên | Quản lý trạm mô phỏng, khu vực, thông số, ngưỡng và tài khoản.
[TABLE END]


# 7. Yêu cầu nghiệp vụ theo Feature

Các yêu cầu dưới đây là baseline BRD đã chốt cho MVP dữ liệu mock. Team Dev dùng chúng để phân tích FRD, User Story và Acceptance Criteria; không nên diễn giải các mục giai đoạn sau thành phạm vi MVP.

[TABLE START]
Ưu tiên | Phạm vi | Ý nghĩa
Must | F-01 đến F-09 | Bắt buộc để trình diễn trọn flow dữ liệu -> AI -> cảnh báo -> quyết định -> thông báo mô phỏng
Should | F-10 | Quản trị tối thiểu; có thể cấu hình trước bằng dữ liệu seed nếu tiến độ hạn chế
Future | IoT/GIS/kênh thật | Không thuộc MVP; chỉ cần giữ khả năng mở rộng và thay thế nguồn mock
[TABLE END]


## F-01. Quản lý dữ liệu mô phỏng và sẵn sàng IoT


[TABLE START]
Business Requirement ID | Mô tả
BR-F01-01 | Hệ thống phải cho phép sinh dữ liệu mock tự động theo trạm, khu vực và chu kỳ thời gian.
BR-F01-02 | Người có quyền phải có thể chọn kịch bản bình thường hoặc bất thường và nhập dữ liệu thử nghiệm.
BR-F01-03 | Mỗi bản ghi phải có thời gian, trạm, khu vực, thông số và nhãn nguồn MOCK.
BR-F01-04 | Hệ thống phải lưu dữ liệu lịch sử đủ để hiển thị biểu đồ và chạy phân tích.
BR-F01-05 | Ranh giới tiếp nhận dữ liệu phải cho phép thay nguồn mock bằng IoT ở giai đoạn sau mà không đổi flow nghiệp vụ.
[TABLE END]


## F-02. Kiểm tra và chuẩn hóa dữ liệu


[TABLE START]
Business Requirement ID | Mô tả
BR-F02-01 | Hệ thống phải kiểm tra dữ liệu thiếu, trùng, sai thời điểm và ngoài khoảng hợp lệ.
BR-F02-02 | Mỗi bản ghi phải được phân loại VALID, SUSPECT hoặc INVALID.
BR-F02-03 | Dashboard phải thể hiện độ mới dữ liệu và cảnh báo khi trạm không có dữ liệu mới.
BR-F02-04 | Dữ liệu môi trường bất thường phải được phân biệt với dữ liệu lỗi thiết bị theo quy tắc thử nghiệm.
[TABLE END]


## F-03. Dashboard giám sát


[TABLE START]
Business Requirement ID | Mô tả
BR-F03-01 | Dashboard phải hiển thị tổng số trạm, trạng thái kết nối và số khu vực theo mức trạng thái.
BR-F03-02 | Dashboard phải hiển thị giá trị hiện tại, thời điểm cập nhật cuối và chất lượng dữ liệu của các thông số.
BR-F03-03 | Người dùng phải xem được biểu đồ lịch sử và đường dự báo 24-48 giờ.
BR-F03-04 | Người dùng phải lọc theo trạm, khu vực, thông số và khoảng thời gian.
BR-F03-05 | Mọi màn hình MVP phải thể hiện rõ dữ liệu đang sử dụng là dữ liệu mô phỏng.
[TABLE END]


## F-04. Mô phỏng trạng thái Digital Twin


[TABLE START]
Business Requirement ID | Mô tả
BR-F04-01 | Hệ thống phải liên kết mỗi trạm mô phỏng với một khu vực hoặc đoạn sông/kênh.
BR-F04-02 | Hệ thống phải hiển thị trạng thái hiện tại và lịch sử của trạm/khu vực.
BR-F04-03 | Trạng thái phải thể hiện độ mới và mức tin cậy của dữ liệu đầu vào.
BR-F04-04 | Người dùng phải nhận biết được thông số chính làm trạng thái khu vực xấu đi.
[TABLE END]


## F-05. AI phát hiện bất thường và dự báo


[TABLE START]
Business Requirement ID | Mô tả
BR-F05-01 | Hệ thống phải phân tích chuỗi dữ liệu theo trạm/khu vực để phát hiện giá trị hoặc xu hướng bất thường.
BR-F05-02 | Hệ thống phải tạo dự báo 24-48 giờ cho các thông số được chọn trong MVP.
BR-F05-03 | Kết quả phải thể hiện anomaly score, risk score, độ tin cậy và thời điểm nguy cơ dự kiến.
BR-F05-04 | Kết quả phải nêu các thông số đóng góp chính và giải thích ngắn gọn cho cán bộ.
BR-F05-05 | Kết quả MVP phải được gắn nhãn mô phỏng/thử nghiệm, không tuyên bố là mô hình đã kiểm định.
[TABLE END]


## F-06. Cảnh báo sớm


[TABLE START]
Business Requirement ID | Mô tả
BR-F06-01 | Hệ thống phải tạo cảnh báo khi dữ liệu, bất thường hoặc dự báo thỏa điều kiện cấu hình.
BR-F06-02 | Cảnh báo phải có mã, thời gian, trạm/khu vực, thông số, giá trị hiện tại, dự báo, mức rủi ro và bằng chứng.
BR-F06-03 | Danh sách cảnh báo phải được sắp xếp/lọc theo mức, trạng thái, thời gian và khu vực.
BR-F06-04 | Cán bộ phải có thể tiếp nhận, ghi chú, xác nhận, bác bỏ hoặc tiếp tục theo dõi.
BR-F06-05 | Khi bác bỏ, cán bộ phải nhập lý do; mọi thay đổi trạng thái phải được lưu.
[TABLE END]


## F-07. Hỗ trợ xác minh và quyết định


[TABLE START]
Business Requirement ID | Mô tả
BR-F07-01 | Một hồ sơ xác minh phải tổng hợp dữ liệu hiện tại, lịch sử, dự báo, chất lượng dữ liệu và tình trạng thiết bị.
BR-F07-02 | Cán bộ phải thấy khu vực ảnh hưởng dự kiến và các dữ liệu liên quan trước khi kết luận.
BR-F07-03 | Cán bộ phải chọn được Xác nhận, Bác bỏ, Tiếp tục theo dõi hoặc Yêu cầu kiểm tra.
BR-F07-04 | Hệ thống phải lưu người quyết định, thời gian, kết luận, lý do và hành động tiếp theo.
BR-F07-05 | AI không được tự động thay đổi kết luận do cán bộ đã xác nhận.
[TABLE END]


## F-08. Thông báo người dân mô phỏng


[TABLE START]
Business Requirement ID | Mô tả
BR-F08-01 | Chỉ cảnh báo đã được cán bộ xác nhận mới được tạo bản nháp thông báo.
BR-F08-02 | Thông báo phải có mức, khu vực, thời gian, mô tả dễ hiểu, khuyến nghị và đơn vị phát hành mô phỏng.
BR-F08-03 | Cán bộ phải có thể chỉnh sửa, phê duyệt và thực hiện thao tác Phát hành mô phỏng.
BR-F08-04 | Hệ thống phải hỗ trợ cập nhật hoặc thu hồi thông báo và lưu lịch sử phiên bản.
BR-F08-05 | MVP không gửi thông báo qua SMS/Zalo/email thật.
[TABLE END]


## F-09. Lịch sử và truy vết


[TABLE START]
Business Requirement ID | Mô tả
BR-F09-01 | Hệ thống phải lưu lịch sử dữ liệu, kết quả AI, cảnh báo, quyết định và thông báo.
BR-F09-02 | Người dùng phải tra cứu hồ sơ theo thời gian, trạm, khu vực và trạng thái.
BR-F09-03 | Mỗi thao tác nghiệp vụ quan trọng phải lưu người thực hiện và thời gian.
BR-F09-04 | Hồ sơ cảnh báo phải thể hiện đầy đủ vòng đời từ khi tạo đến khi đóng.
[TABLE END]


## F-10. Quản trị tối thiểu


[TABLE START]
Business Requirement ID | Mô tả
BR-F10-01 | Quản trị viên phải quản lý được trạm mô phỏng, khu vực và thông số.
BR-F10-02 | Quản trị viên phải cấu hình được ngưỡng và kịch bản bất thường phục vụ thử nghiệm.
BR-F10-03 | Hệ thống phải có tài khoản cán bộ chuyên môn và tài khoản quản trị tối thiểu.
BR-F10-04 | Quản trị viên phải bật/tắt trình tạo dữ liệu mock và chọn tốc độ mô phỏng.
[TABLE END]


# 8. Dữ liệu và mô hình trạng thái


## 8.1. Schema quan trắc cốt lõi

Bảng dưới là baseline dữ liệu ở cấp BRD để các đội phát triển thống nhất khái niệm. Tên trường, kiểu dữ liệu và API chi tiết sẽ được chốt trong FRD/thiết kế kỹ thuật. Trong MVP, mọi bản ghi phải phân biệt rõ dữ liệu mock với dữ liệu thật.

[TABLE START]
Trường | Kiểu | Ý nghĩa
observation_id | STRING/UUID | Định danh bản ghi
timestamp | TIMESTAMP | Thời điểm quan trắc; PDF khuyến nghị UTC
station_id | STRING | Định danh trạm/vị trí
sensor_id | STRING | Định danh cảm biến
source_type | STRING | MOCK / IOT / MANUAL; MVP mặc định MOCK
water_body_id | STRING | Định danh khu vực/đoạn sông-kênh
pH | FLOAT | Độ pH
dissolved_oxygen_mg_l | FLOAT | Oxy hòa tan
temperature_c | FLOAT | Nhiệt độ nước
turbidity_ntu | FLOAT | Độ đục
electrical_conductivity_us_cm | FLOAT | Độ dẫn điện
tds_mg_l | FLOAT | Tổng chất rắn hòa tan
orp_mv | FLOAT | Điện thế oxy hóa-khử
water_level_m | FLOAT | Mực nước/độ sâu tương đối
battery_voltage | FLOAT | Điện áp pin thiết bị
quality_flag | STRING | VALID / SUSPECT / INVALID
raw_payload | JSON | Thông điệp gốc phục vụ đối soát
[TABLE END]


## 8.2. Dữ liệu cần bổ sung cho nghiệp vụ


[TABLE START]
Trường/nhóm trường | Trạng thái | Mục đích
scenario_id | MVP | Kịch bản bình thường/bất thường tạo ra dữ liệu mock.
latitude / longitude | Đề xuất | Vị trí trạm và dữ liệu GIS.
anomaly_score | Đề xuất | Điểm bất thường và ngưỡng mô hình.
forecast_horizon / predicted_value | Đề xuất | Khoảng dự báo và giá trị dự báo.
risk_score / confidence | Đề xuất | Điểm rủi ro và độ tin cậy.
model_version | Đề xuất | Phiên bản mô hình tạo kết quả.
incident_id | Đề xuất | Liên kết cảnh báo với hồ sơ sự việc.
affected_area | MVP mô phỏng | Khu vực hoặc đoạn sông/kênh được AI/logic thử nghiệm đề xuất.
[TABLE END]


## 8.3. Nguyên tắc dữ liệu

Một bản ghi phải truy vết được nguồn, trạm, cảm biến và thời điểm.
Dữ liệu gốc, dữ liệu đã làm sạch và dữ liệu phục vụ AI phải được phân biệt rõ.
Không che giấu dữ liệu thiếu hoặc chất lượng thấp; dashboard phải hiển thị độ mới và cờ chất lượng.
Kết quả AI phải liên kết với dữ liệu đầu vào và phiên bản mô hình.
Khu vực ảnh hưởng cần có định danh và ranh giới đủ để chọn đúng đối tượng nhận thông báo.

# 9. AI, cảnh báo sớm và hỗ trợ quyết định


## 9.1. Vai trò của AI

AI là lớp hỗ trợ phân tích, không phải người ra quyết định. Ở MVP, team có thể dùng luật, dữ liệu sinh có kiểm soát hoặc mô hình thử nghiệm để chứng minh flow. Tài liệu không yêu cầu một thuật toán cụ thể và không xem kết quả MVP là mô hình đã được huấn luyện, kiểm định trên dữ liệu thực tế.
Giá trị dự báo theo từng thông số và khoảng thời gian.
Anomaly score và chỉ số đóng góp chính vào bất thường.
Điểm rủi ro, mức cảnh báo và độ tin cậy.
Thời điểm dự kiến xảy ra hoặc khoảng thời gian cần theo dõi.
Khu vực ảnh hưởng sơ bộ theo dữ liệu mô phỏng.
Giải thích và khuyến nghị để cán bộ đánh giá nhanh.

## 9.2. Khoảng dự báo

Khoảng dự báo nghiệp vụ đã chốt cho MVP là 24-48 giờ. Dashboard phải cho phép cán bộ nhìn thấy xu hướng, giá trị dự báo và thời điểm nguy cơ dự kiến trong khoảng này. Cách chia mốc hiển thị và tần suất tính lại sẽ được chốt trong FRD.

## 9.3. Vòng đời cảnh báo


[TABLE START]
Trạng thái | Ý nghĩa
NEW | Hệ thống vừa tạo cảnh báo, chưa có người tiếp nhận.
ACKNOWLEDGED | Cán bộ đã tiếp nhận và chịu trách nhiệm xử lý.
VERIFYING | Đang đối chiếu dữ liệu, thiết bị hoặc kiểm tra thực địa.
CONFIRMED | Sự việc được xác nhận; cần xác định mức độ và hành động.
REJECTED | Cảnh báo không được xác nhận; phải ghi lý do.
NOTIFIED | Thông báo mô phỏng đã được phê duyệt và phát hành.
MONITORING | Tiếp tục theo dõi diễn biến và cập nhật thông tin.
CLOSED | Sự việc kết thúc theo tiêu chí đóng được phê duyệt.
[TABLE END]


## 9.4. Mức cảnh báo sơ bộ


[TABLE START]
Mức | Ý nghĩa dự kiến | Hành động
Thông tin | Chưa có nguy cơ đáng kể | Tiếp tục giám sát
Cần theo dõi | Có xu hướng bất lợi hoặc dữ liệu nghi ngờ | Tăng theo dõi/xác minh
Cảnh báo sớm | Có khả năng vượt ngưỡng trong 24-48 giờ | Tiếp nhận và đánh giá
Nguy hiểm | Đã vượt ngưỡng hoặc rủi ro cao | Ưu tiên xác minh và ứng phó
[TABLE END]


[TABLE START]
Need confirmation: Tên mức, điều kiện chuyển mức, màu sắc, SLA và hành động bắt buộc phải được thống nhất với chuyên gia môi trường và cơ quan có thẩm quyền.
[TABLE END]


# 10. Xác minh và thông báo người dân mô phỏng


## 10.1. Hồ sơ cán bộ cần xem

Thông số hiện tại, lịch sử và đường dự báo.
Vị trí trạm, đoạn sông/kênh và khu vực ảnh hưởng sơ bộ.
Cờ chất lượng dữ liệu, tình trạng thiết bị và thời điểm cập nhật cuối.
Anomaly score, risk score, độ tin cậy và phiên bản mô hình.
Các cảnh báo liên quan, dữ liệu trạm lân cận và kết quả kiểm tra thực địa nếu có.
Khuyến nghị xử lý và bản nháp nội dung cần thông báo.

## 10.2. Quy tắc thông báo


[TABLE START]
Rule ID | Quy tắc
NTF-01 | Không tự động phát thông báo chỉ dựa trên kết quả AI.
NTF-02 | Thông báo phải liên kết với một hồ sơ sự việc đã được xác nhận.
NTF-03 | Trong MVP, cán bộ chuyên môn trực trạm thực hiện xác nhận, phê duyệt và phát hành mô phỏng.
NTF-04 | Nội dung tối thiểu gồm sự việc, khu vực, thời gian, mức độ, hướng dẫn và đơn vị phát hành.
NTF-05 | Mọi phiên bản phát hành, cập nhật và thu hồi phải được lưu lịch sử.
NTF-06 | MVP chỉ ghi nhận kết quả phát hành trên hệ thống, không gửi qua kênh ngoài thực tế.
[TABLE END]


## 10.3. Cấu trúc thông báo đề xuất

Tiêu đề ngắn gọn và mức cảnh báo.
Khu vực/đoạn sông-kênh bị ảnh hưởng.
Thời gian bắt đầu và thời gian cập nhật gần nhất.
Mô tả tình hình bằng ngôn ngữ dễ hiểu, không đưa thuật ngữ AI phức tạp.
Khuyến nghị người dân nên làm/không nên làm.
Kênh liên hệ hoặc nơi xem thông tin cập nhật - dùng nội dung giả lập trong MVP.
Người phát hành mô phỏng và mã thông báo để truy vết.

# 11. Dashboard và các màn hình chính


[TABLE START]
ID | Màn hình | Nội dung chính
SCR-01 | Tổng quan giám sát | KPI tổng hợp, trạng thái trạm/khu vực, cảnh báo ưu tiên và nhãn dữ liệu mock.
SCR-02 | Chi tiết khu vực/trạm | Thông số, lịch sử, chất lượng dữ liệu, tình trạng trạm và trạng thái Digital Twin.
SCR-03 | AI dự báo | Đường dự báo 24-48 giờ, độ tin cậy, nguyên nhân và khuyến nghị.
SCR-04 | Hộp thư cảnh báo | Danh sách cảnh báo theo mức, trạng thái, khu vực, thời gian và người phụ trách.
SCR-05 | Hồ sơ xác minh | Bằng chứng, checklist xác minh, ghi chú, kết luận và lịch sử thao tác.
SCR-06 | Thông báo mô phỏng | Soạn, phê duyệt, phát hành mô phỏng, cập nhật và thu hồi.
SCR-07 | Báo cáo & KPI | Chất lượng dữ liệu, độ chính xác AI, thời gian phản hồi và lịch sử sự việc.
SCR-08 | Quản trị | Trạm mô phỏng, khu vực, thông số, ngưỡng, kịch bản và tài khoản.
[TABLE END]


# 12. Ranh giới hệ thống ở cấp BRD

BRD không chốt công nghệ triển khai. Để team Dev phân tích đúng ranh giới, hệ thống được chia thành sáu khối chức năng logic sau:

[TABLE START]
Lớp | Khối | Vai trò
1 | Nguồn dữ liệu | MVP dùng mock generator/nhập thử; tương lai nhận từ IoT.
2 | Tiếp nhận và chất lượng | Chuẩn hóa, kiểm tra và gắn cờ chất lượng dữ liệu.
3 | Kho dữ liệu nghiệp vụ | Lưu dữ liệu lịch sử, metadata trạm/khu vực và nguồn dữ liệu.
4 | Digital Twin và AI | Tổng hợp trạng thái, phát hiện bất thường, dự báo 24-48 giờ và điểm rủi ro.
5 | Ứng dụng nghiệp vụ | Dashboard, cảnh báo, xác minh, quyết định, thông báo mô phỏng và báo cáo.
6 | Quản trị và truy vết | Tài khoản, cấu hình, nhật ký thao tác và theo dõi lỗi.
[TABLE END]


[TABLE START]
Ràng buộc phân tích kỹ thuật: Team Dev được quyền đề xuất kiến trúc phù hợp, nhưng phải giữ khả năng thay nguồn dữ liệu mock bằng IoT, không làm thay đổi flow nghiệp vụ và phải truy vết được dữ liệu, kết quả AI, cảnh báo và quyết định.
[TABLE END]


# 13. Business Rule sơ bộ


[TABLE START]
Rule ID | Nội dung
BR-01 | Mỗi bản ghi quan trắc phải truy vết được thời gian, trạm, cảm biến và nguồn.
BR-02 | Dữ liệu phải có cờ chất lượng trước khi dùng cho dashboard/AI theo quy tắc được phê duyệt.
BR-03 | Trạng thái Digital Twin phải hiển thị thời điểm cập nhật và mức độ tin cậy của dữ liệu.
BR-04 | Mỗi kết quả AI/logic mô phỏng phải liên kết với dữ liệu đầu vào và thông tin phiên bản xử lý.
BR-05 | Cảnh báo sớm phải có mức độ, bằng chứng, khu vực, thời gian và người phụ trách.
BR-06 | AI không được tự động phát thông báo người dân trong phạm vi nghiệp vụ đã chốt.
BR-07 | Cán bộ xác nhận hoặc bác bỏ cảnh báo phải ghi kết luận và lý do.
BR-08 | Trong MVP, cán bộ chuyên môn trực trạm là vai trò được phép xác nhận, phê duyệt và phát hành mô phỏng.
BR-09 | Mỗi thông báo phải liên kết với hồ sơ sự việc và phạm vi ảnh hưởng đã xác nhận.
BR-10 | Mọi thay đổi cảnh báo, quyết định và thông báo phải được audit.
BR-11 | Dữ liệu mô phỏng phải được gắn nhãn rõ ràng và tách khỏi dữ liệu thật.
BR-12 | Ngưỡng MVP là cấu hình thử nghiệm; không được hiểu là ngưỡng pháp lý hoặc vận hành chính thức.
[TABLE END]


# 14. Yêu cầu phi chức năng sơ bộ


[TABLE START]
ID | Nhóm | Yêu cầu
NFR-01 | Hiệu năng | Dashboard và cảnh báo phải phản hồi đủ nhanh cho mục tiêu vận hành. Need confirmation SLA.
NFR-02 | Độ mới dữ liệu | Hiển thị timestamp và cảnh báo khi dữ liệu không còn mới.
NFR-03 | Sẵn sàng | MVP phải xử lý được lỗi sinh/nhận dữ liệu và cho phép chạy lại mà không làm sai lịch sử.
NFR-04 | Bảo mật | Xác thực, phân quyền theo vai trò và tách dữ liệu nội bộ/công khai.
NFR-05 | Kiểm toán | Lưu lịch sử thao tác, mô hình, cảnh báo, phê duyệt và phát hành.
NFR-06 | Giải thích AI | Người dùng phải hiểu được lý do và mức tin cậy của cảnh báo.
NFR-07 | Khả dụng | Giao diện phải dễ đọc trên máy tính và làm rõ trạng thái, mức rủi ro, thời điểm dự báo.
NFR-08 | Tương tác dữ liệu | Cấu trúc tiếp nhận dữ liệu phải có khả năng thay thế mock bằng IoT trong giai đoạn sau.
NFR-09 | Khả năng mở rộng | Mở rộng số trạm, tần suất và thời gian lưu trữ mà không thay đổi nghiệp vụ lõi.
NFR-10 | Quan sát hệ thống | Theo dõi lỗi, độ trễ, volume, data drift và model drift.
[TABLE END]


# 15. Tiêu chí hoàn thành và chỉ số thành công


## 15.1. Kịch bản nghiệm thu nghiệp vụ MVP


[TABLE START]
Bước | Điều kiện đạt
1 | Hệ thống tạo/nhận dữ liệu mock cho các trạm mô phỏng tại Đồng bằng sông Cửu Long.
2 | Dashboard hiển thị đầy đủ chỉ số, trạng thái, thời gian cập nhật và biểu đồ lịch sử.
3 | Người kiểm thử kích hoạt được một kịch bản dữ liệu bất thường.
4 | AI/logic thử nghiệm tạo dự báo nguy cơ trong 24-48 giờ.
5 | Hệ thống tạo cảnh báo kèm trạm/khu vực, bằng chứng, điểm rủi ro và độ tin cậy.
6 | Cán bộ chuyên môn tiếp nhận và xem được toàn bộ hồ sơ cảnh báo.
7 | Cán bộ xác nhận, bác bỏ hoặc tiếp tục theo dõi và ghi được lý do/kết luận.
8 | Với cảnh báo đã xác nhận, hệ thống tạo được bản nháp thông báo.
9 | Cán bộ phê duyệt và phát hành thông báo mô phỏng; có thể cập nhật hoặc thu hồi.
10 | Hệ thống lưu được lịch sử đầu-cuối của dữ liệu, AI, cảnh báo, quyết định và thông báo.
[TABLE END]


## 15.2. KPI theo dõi


[TABLE START]
Nhóm | KPI | Trạng thái
Flow | Tỷ lệ kịch bản nghiệp vụ đầu-cuối chạy thành công | Mục tiêu MVP: hoàn thành 10/10 bước
Dữ liệu | Tỷ lệ bản ghi mock được kiểm tra và hiển thị đúng | Need confirmation target
Dashboard | Mức độ đầy đủ của chỉ số, biểu đồ, cảnh báo và lịch sử | Review theo checklist MVP
AI mô phỏng | Khả năng tạo dự báo/cảnh báo đúng với kịch bản đã cài | Đánh giá theo test scenario
Vận hành | Thời gian từ cảnh báo đến khi cán bộ ghi nhận quyết định | Need confirmation target
Người dùng | Mức độ dễ hiểu và khả năng hỗ trợ ra quyết định | Khảo sát cán bộ dùng thử
[TABLE END]


# 16. Roadmap đề xuất


[TABLE START]
Giai đoạn | Trọng tâm | Kết quả chính
GĐ0 | BRD baseline | Chốt scope MVP, actor, flow, Feature và tiêu chí hoàn thành.
GĐ1 | FRD và backlog | Phân rã Feature thành User Story, Scenario, Acceptance Criteria và task Backend/Frontend.
GĐ2 | MVP dữ liệu mock | Hoàn thành dashboard, Digital Twin, AI mô phỏng, cảnh báo, quyết định và thông báo mô phỏng.
GĐ3 | Review và hiệu chỉnh | Chạy các kịch bản nghiệp vụ, lấy phản hồi cán bộ chuyên môn và sửa flow/giao diện.
GĐ4 | Pilot IoT | Need confirmation trạm thật, dữ liệu lịch sử, ngưỡng, AI kiểm định và mô hình vận hành.
GĐ5 | Vận hành nhà nước | Tách thẩm quyền, GIS/ảnh hưởng, kênh thông báo thật, bảo mật, SLA và tuân thủ.
[TABLE END]


# 17. Rủi ro và phụ thuộc


[TABLE START]
ID | Rủi ro | Tác động | Giảm thiểu sơ bộ
R-01 | Dữ liệu mock bị hiểu là dữ liệu thật | Sai kỳ vọng hoặc sử dụng nhầm | Gắn nhãn MOCK trên dữ liệu, dashboard, cảnh báo và báo cáo.
R-02 | AI thử nghiệm bị hiểu là AI đã kiểm định | Tin quá mức vào kết quả | Hiển thị nhãn thử nghiệm, độ tin cậy và nguyên tắc human-in-the-loop.
R-03 | Chưa chốt trạm/khu vực cụ thể | Thiết kế GIS và dữ liệu phải làm lại | Dùng cấu hình khu vực, không hard-code tên/ranh giới.
R-04 | Ngưỡng chưa được chuyên gia xác nhận | Cảnh báo mô phỏng không phản ánh vận hành thật | Tách ngưỡng thử nghiệm khỏi ngưỡng chính thức.
R-05 | Một người kiêm nhiều quyền | Không phù hợp vận hành nhà nước | Giới hạn cho MVP; chuẩn bị khả năng tách vai trò ở giai đoạn sau.
R-06 | Flow hoàn chỉnh nhưng thiếu truy vết | Khó kiểm thử và giải thích quyết định | Bắt buộc lưu timestamp, actor và thay đổi trạng thái.
R-07 | Khóa chặt công nghệ quá sớm | Tăng chi phí hoặc khó tích hợp IoT | Chốt BRD trước; đánh giá kiến trúc trong FRD/solution design.
[TABLE END]


# 18. Danh sách Need confirmation ưu tiên


[TABLE START]
Ưu tiên | ID | Câu hỏi
P0 | NC-01 | MVP mô phỏng tỉnh, sông/kênh và bao nhiêu trạm cụ thể?
P0 | NC-02 | Danh sách thông số bắt buộc trên dashboard MVP là gì?
P0 | NC-03 | Khoảng giá trị và ngưỡng thử nghiệm cho từng thông số là gì?
P0 | NC-04 | Các kịch bản bất thường bắt buộc để demo/nghiệm thu là gì?
P0 | NC-05 | Điều kiện nào tạo cảnh báo và cách tính mức rủi ro trong MVP?
P1 | NC-06 | Tên mức cảnh báo, màu sắc và điều kiện chuyển mức cụ thể là gì?
P1 | NC-07 | Khu vực ảnh hưởng mô phỏng được chọn bằng quy tắc nào?
P1 | NC-08 | Tiêu chí đóng hồ sơ cảnh báo và thời gian lưu dữ liệu MVP là gì?
P1 | NC-09 | Target thời gian phản hồi dashboard và xử lý cảnh báo là bao nhiêu?
P1 | NC-10 | Tên/mẫu nội dung thông báo mô phỏng dùng để demo là gì?
P2 | NC-11 | Cơ quan nhà nước cụ thể nào sẽ là chủ sở hữu khi chuyển sang pilot thật?
P2 | NC-12 | Ở giai đoạn thật, các quyền xác nhận, phê duyệt và phát hành được tách như thế nào?
[TABLE END]


# 19. Ma trận truy vết nguồn


[TABLE START]
Source ID | Nguồn | Nội dung dùng | Ánh xạ
SRC-USER-01 | Nghiệp vụ lõi | UDT, AI cảnh báo, cán bộ quyết định và thông báo người dân. | Toàn tài liệu
SRC-USER-02 | Quyết định BRD | ĐBSCL, cán bộ trực trạm, AS-IS, dự báo 24-48 giờ và dữ liệu mock. | Mục 1-7, 9-18
SRC-PDF-P1 | PDF trang 1 | Mục tiêu Digital Twin, thông số tham chiếu, IoT và pilot. | Mục 1-3, 8-9, 16
SRC-PDF-P2-3 | PDF trang 2-3 | Digital Twin, IoT, ETL, AI, GIS, cảnh báo và báo cáo. | Mục 7, 9, 11-12
SRC-PDF-P4-5 | PDF trang 4-5 | Schema quan trắc và quality flag. | Mục 8
SRC-PDF-P5-6 | PDF trang 5-6 | Các lớp IoT, dữ liệu, AI, giao diện và RBAC. | Mục 7, 12, 14
SRC-PDF-P7-10 | PDF trang 7-10 | Kiến trúc tham chiếu và lớp UDT. | Mục 12
SRC-PDF-P11-12 | PDF trang 11-12 | Roadmap, team, metric AI và tiêu chuẩn. | Mục 15-17
[TABLE END]


[TABLE START]
Lưu ý nguồn: Các ngưỡng, tiêu chuẩn và định hướng tuân thủ trong nguồn tham khảo chưa được BRD này xác minh độc lập. MVP chỉ dùng cấu hình thử nghiệm; trước pilot thật phải đối chiếu văn bản chính thức và chuyên gia môi trường.
[TABLE END]


# 20. Thuật ngữ


[TABLE START]
Thuật ngữ | Giải thích
UDT | Urban Digital Twin - bản sao số đô thị.
Digital Twin | Biểu diễn số đồng bộ với đối tượng/khu vực thật và hỗ trợ phân tích, dự báo, mô phỏng.
DO | Dissolved Oxygen - oxy hòa tan trong nước.
EC | Electrical Conductivity - độ dẫn điện.
TDS | Total Dissolved Solids - tổng chất rắn hòa tan.
ORP | Oxidation-Reduction Potential - điện thế oxy hóa-khử.
Anomaly score | Điểm thể hiện mức độ khác thường của dữ liệu so với hành vi dự kiến.
Forecast horizon | Khoảng thời gian từ hiện tại đến thời điểm được dự báo.
Human-in-the-loop | Con người tham gia xác minh/phê duyệt trước hành động quan trọng.
Affected area | Khu vực địa lý hoặc đoạn sông/kênh được xác định có khả năng chịu ảnh hưởng.
[TABLE END]


# 21. Phê duyệt BRD

BRD v1.0 là baseline để team Dev bắt đầu phân tích FRD và backlog. Việc phê duyệt BRD không đồng nghĩa phê duyệt thuật toán AI, ngưỡng pháp lý, kiến trúc kỹ thuật hoặc đưa hệ thống vào vận hành thật.

[TABLE START]
Vai trò | Người/Đơn vị | Trạng thái
Chủ sở hữu nghiệp vụ tương lai | Need confirmation | Chưa phê duyệt
Product Owner/Đại diện dự án | Need confirmation | Chờ review
ITBA | Nhóm dự án TwinWater | Baseline v1.0
Đại diện team Dev | Need confirmation | Chờ tiếp nhận
[TABLE END]
