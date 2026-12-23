# StudyAI

Hệ thống dạy học và đánh giá nội dung giáo dục AI cho lớp 10, 11, 12, mỗi lớp 12 tiết.

## Cách chia 12 tiết

- **Chuyên đề Tin học, 4 tiết**: hai buổi, mỗi buổi 2 tiết, ở phòng thực hành hoặc nhà đa năng.
- **8 tiết trong các môn khác**, dạy tại lớp, gộp thành ba chủ đề mỗi lớp.

| Lớp | Chuyên đề Tin học | Chủ đề 1 | Chủ đề 2 | Chủ đề 3 |
|---|---|---|---|---|
| 10 | Bài 4 / Bài 5, 6 | Bài 1, 2 | Bài 3 | Bài 7, 8 |
| 11 | Bài 5 / Bài 6, 4 | Bài 1, 3 | Bài 2 | Bài 7, 8 |
| 12 | Bài 4 / Bài 5 | Bài 1 | Bài 2, 3 | Bài 6, 7 |

Muốn chia lại, sửa `PLAN` trong `khung.js`. Môn chủ trì của từng bài là trường `mon` trong `noi-dung/`.

## Có gì

- 23 bài học: video hoạt hình khoảng 3 phút (có nhân vật, câu đố, biểu đồ, phụ đề), yêu cầu cần đạt, mục tiêu, chỉ báo môn học, tình huống nhóm, phiếu học tập.
- 9 trò chơi ôn tập, chơi cá nhân hoặc 2–4 đội: Chiếc nón kì diệu, Vượt chướng ngại vật, Đường đua Bít, Ghép nối, Lật thẻ trí nhớ, Điền khuyết, Xếp vào nhóm, Đố nhanh, Nên hay không nên.
- Nộp và chấm bài theo rubric: AI chấm nháp và phải trích câu trong bài, giáo viên duyệt thì kết quả mới được tính.
- Kết quả theo bốn miền năng lực, tải được tệp CSV.

## Tệp

| Tệp | Nội dung |
|---|---|
| `khung.js` | Tên bài, số tiết, mục tiêu, hoạt động, sản phẩm, cách chia chuyên đề |
| `noi-dung/lop10.js`, `lop11.js`, `lop12.js` | Kịch bản video, câu hỏi, dữ liệu trò chơi, tình huống |
| `noi-dung/video-them.js` | Cảnh hội thoại, biểu đồ, đúng hay sai của video |
| `noi-dung/kiem.js` | Kiểm tra dữ liệu sau khi sửa: `node noi-dung/kiem.js` |
| `video/` | 23 video, ảnh bìa, mốc thời gian |
| `tro-choi.js` | Bảy trò chơi theo lượt và luật chơi |
| `data.js`, `bank.js` | Yêu cầu cần đạt; ngân hàng câu hỏi chung |
| `app.js`, `style.css`, `gfx.js`, `index.html` | Ứng dụng, giao diện, hình vẽ |

Sửa lời trong `noi-dung/` không làm đổi video đã dựng.

## Chạy

Không cần cài đặt hay biên dịch: mở `index.html` bằng trình duyệt.

Khi mở ngoài claude.ai, bài học, video, trò chơi và tra cứu vẫn dùng được, nhưng **AI chấm bài, lưu dữ liệu lâu dài và tải tệp không hoạt động**, vì ba phần này dùng dịch vụ của Claude Artifacts. Bài nhập vào sẽ mất khi đóng trang.

## Nguồn nội dung

- Yêu cầu cần đạt và mô tả năng lực: Khung nội dung giáo dục AI kèm Quyết định 2422/QĐ-BGDĐT.
- Tên bài, số tiết, mục tiêu, hoạt động, sản phẩm: tài liệu "Các nội dung lưu ý" cấp THPT.
- Cách gộp chuyên đề, kịch bản video, trò chơi, tình huống và chỉ báo theo môn là đề xuất, cần tổ chuyên môn duyệt lại. Số liệu trong tình huống là giả định. Điểm số chỉ để tham khảo.
- Hình, nhạc nền và hiệu ứng âm thanh của video do dự án tự tạo.
- Giọng đọc video là giọng máy, tạo bằng [Piper](https://github.com/OHF-Voice/piper1-gpl) với dữ liệu giọng [VAIS-1000](https://ieee-dataport.org/documents/vais-1000-vietnamese-speech-synthesis-corpus), giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Không đưa bài làm hoặc thông tin học sinh vào kho mã này.
