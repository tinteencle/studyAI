# StudyAI

Hệ thống dạy học và đánh giá nội dung giáo dục AI cho lớp 10, 11, 12, mỗi lớp 12 tiết.

## Có gì

- 36 tiết theo chuyên đề: câu hỏi mở bài, tiến trình 45 phút có bấm giờ, vai trong nhóm, phiếu học tập, liên kết video.
- Hai trò chơi: đố nhanh 20 giây và phân loại tình huống, chơi cá nhân hoặc theo đội.
- Nộp và chấm bài theo rubric: AI chấm nháp và phải trích câu trong bài, giáo viên duyệt thì kết quả mới được tính.
- Kết quả theo bốn miền năng lực, tải được tệp CSV.
- Tra cứu yêu cầu cần đạt.

## Tệp

| Tệp | Nội dung |
|---|---|
| `index.html` | Khung trang |
| `style.css` | Giao diện |
| `gfx.js` | Biểu tượng, linh vật và logo SVG |
| `data.js` | Yêu cầu cần đạt và phân phối 36 tiết |
| `bank.js` | Ngân hàng câu hỏi, tình huống |
| `app.js` | Hoạt động của ứng dụng |

## Chạy

Không cần cài đặt hay biên dịch: mở `index.html` bằng trình duyệt.

Khi mở ngoài claude.ai, bài học, trò chơi và tra cứu vẫn dùng được, nhưng **AI chấm bài, lưu dữ liệu lâu dài và tải tệp không hoạt động**, vì ba phần này dùng dịch vụ của Claude Artifacts. Bài nhập vào sẽ mất khi đóng trang.

## Nguồn nội dung

Yêu cầu cần đạt và mô tả năng lực trích từ Khung nội dung giáo dục AI kèm Quyết định 2422/QĐ-BGDĐT. Cách chia tiết, nhiệm vụ, câu hỏi, câu đố và chỉ báo theo môn là đề xuất, cần tổ chuyên môn duyệt lại. Điểm số chỉ để tham khảo: Khung không đặt đầu điểm riêng cho nội dung AI.

Không đưa bài làm hoặc thông tin học sinh vào kho mã này.
