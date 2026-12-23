// Ngân hàng câu hỏi khởi đầu. cấp|mạch|câu hỏi|đáp án đúng|sai|sai|giải thích
const NH=`3|A|Điểm kiểm soát của con người trong vòng đời AI nên có ở|Mọi khâu quan trọng, từ dữ liệu đến giám sát|Chỉ khi có sự cố|Chỉ lúc viết mã|Con người chịu trách nhiệm xuyên suốt vòng đời AI.
3|A|Quyền nào là quyền của người có dữ liệu cá nhân?|Yêu cầu xoá dữ liệu của mình|Xem dữ liệu của mọi người|Bán dữ liệu của bạn bè|Người dùng còn có quyền được biết và quyền đồng ý.
3|A|Yếu tố nào thể hiện tính bền vững của hệ thống AI?|Dùng năng lượng hiệu quả|Giao diện nhiều màu|Thu thập càng nhiều dữ liệu càng tốt|Bền vững gắn với môi trường và lợi ích lâu dài.
3|A|Công ty dùng AI lọc hồ sơ vay vốn. Cách làm phù hợp là|Có người xem xét lại và giải thích quyết định|Để AI từ chối tự động|Giấu việc dùng AI|Quyết định ảnh hưởng quyền lợi cần con người kiểm soát và giải trình.
3|A|Trách nhiệm công dân trong xã hội AI gồm|Không lan truyền thông tin sai lệch|Chia sẻ mọi nội dung thú vị|Tránh dùng mọi công nghệ|Dùng AI an toàn, trung thực và tôn trọng người khác.
3|B|Minh bạch trong thiết kế AI nghĩa là|Công khai cách hoạt động ở mức cần thiết|Công khai dữ liệu cá nhân|Không cho ai hỏi|Người dùng cần biết hệ thống hoạt động và ra quyết định thế nào.
3|B|Khi đánh giá mức độ rủi ro, cần xét|Khả năng xảy ra và hậu quả|Giá tiền và màu sắc|Số người tải ứng dụng|Hai yếu tố này giúp xếp mức rủi ro.
3|B|Đưa bảng điểm có tên học sinh vào chatbot công cộng có thể|Vi phạm quy định bảo vệ dữ liệu cá nhân|Hoàn toàn an toàn|Giúp điểm chính xác hơn|Cần khử nhận dạng và dùng công cụ được phép.
3|B|AI trích dẫn một bài nghiên cứu không tồn tại. Đây là|Ảo giác AI|Quá khớp|Phân cụm|AI có thể tạo thông tin nghe hợp lí nhưng không có căn cứ.
3|B|Nhà phát triển cần làm gì khi phát hiện mô hình thiên lệch?|Rà soát dữ liệu, sửa và thông báo|Ẩn kết quả|Đổi tên sản phẩm|Đó là trách nhiệm về công bằng và giải trình.
3|C|AI tạo sinh khác AI phân loại ở chỗ|Tạo ra nội dung mới|Luôn đúng|Không cần dữ liệu|AI phân loại gán nhãn; AI tạo sinh tạo văn bản, hình ảnh, âm thanh…
3|C|Câu lệnh nào rõ nhất?|Tóm tắt bài sau thành 5 ý cho học sinh lớp 10|Viết gì đó hay|Làm bài này đi|Câu lệnh tốt có mục tiêu, ngữ cảnh, yêu cầu và định dạng.
3|C|Chia khách hàng thành nhóm khi chưa có nhãn là|Phân cụm|Phân lớp|Dịch máy|Phân cụm tự tìm nhóm; phân lớp dùng nhãn có sẵn.
3|C|Mạng nơ-ron nhân tạo gồm|Các nút liên kết thành nhiều lớp|Tế bào sống|Một bảng luật cố định|Nó lấy cảm hứng từ cách truyền tín hiệu của nơ-ron sinh học.
3|C|Mô hình đúng 100% với dữ liệu huấn luyện nhưng kém với dữ liệu mới là|Quá khớp|Minh bạch|Tăng cường|Mô hình học quá sát dữ liệu huấn luyện.
3|D|Thành phần giúp hệ thống AI được cải thiện sau khi dùng là|Phản hồi|Vỏ thiết bị|Tên miền|Phản hồi được dùng để điều chỉnh dữ liệu, mô hình.
3|D|Mô hình đoán đúng 45 trong 50 ảnh mới. Tỉ lệ đúng là|90%|45%|95%|45 : 50 = 0,9 = 90%.
3|D|Vai trò kiểm thử trong nhóm dự án AI là|Tìm lỗi trước khi đưa vào dùng|Chỉ vẽ logo|Thay mọi thành viên khác|Sản phẩm AI cần nhiều vai trò phối hợp.
3|D|Khi chọn phương án thiết kế, căn cứ đầu tiên là|Mục tiêu của nhiệm vụ|Phương án mới nhất|Phương án nhiều người khen|Phương án phù hợp phụ thuộc vào mục tiêu, dữ liệu và ràng buộc.
3|D|Dữ liệu cảm biến đo độ ẩm bị lệch. Kết quả tưới tự động sẽ|Có thể sai theo|Không bị ảnh hưởng|Luôn tốt hơn|Chất lượng đầu vào ảnh hưởng tới đầu ra.`.split('\n').map(l=>{const[c,m,q,...r]=l.split('|');return{c:+c,m,q,d:r.slice(0,3),g:r[3]}});
// Thẻ phân loại: cấp|giỏ (0 nên nhờ AI, 1 AI gợi ý và người quyết định, 2 không được làm)|tình huống|giải thích
const THE=`3|0|Chuyển ghi chú của mình thành thẻ ôn tập|Dễ kiểm tra, không có dữ liệu nhạy cảm
3|0|Nhờ AI phản biện dàn ý của mình|Giúp hoàn thiện lập luận
3|0|Nhờ AI giải thích một thông báo lỗi lập trình|Có thể chạy thử để kiểm tra
3|1|Dùng AI sàng lọc hồ sơ học bổng|Ảnh hưởng quyền lợi nên người phải xét
3|1|AI dự báo sâu bệnh cho ruộng lúa|Cần khảo sát thực địa trước khi xử lí
3|1|AI đề xuất ngành học|Bản thân và gia đình cân nhắc
3|2|Tạo video giả một người nổi tiếng để lừa đảo|Vi phạm pháp luật
3|2|Dùng nhận diện khuôn mặt theo dõi bạn học|Xâm phạm quyền riêng tư
3|2|Bịa số liệu nghiên cứu bằng AI|Gian lận
3|0|Đổi giọng nói thành phụ đề cho video của lớp|Dễ xem lại và sửa
3|1|AI chấm nháp bài tự luận|Giáo viên phải duyệt kết quả
3|1|AI gợi ý phác đồ điều trị|Bác sĩ quyết định và chịu trách nhiệm
3|2|Tải danh sách lớp có số điện thoại lên chatbot công cộng|Lộ dữ liệu cá nhân của người khác
3|2|Nộp tiểu luận AI viết và ghi là tự làm|Thiếu trung thực`.split('\n').map(l=>{const[c,b,t,g]=l.split('|');return{c:+c,b:+b,t,g}});
// Biểu hiện năng lực theo cấp (Khung, mục III.2)
const NL={A:['NLa','Tư duy lấy con người làm trung tâm',['Nhận biết được AI do con người tạo ra, không có cảm xúc thật; nêu được ví dụ AI giúp ích cho con người; bước đầu hiểu các nguyên tắc sử dụng AI an toàn, có sự kiểm soát của con người; hiểu rằng AI hỗ trợ chứ không thay thế con người.','Hiểu vai trò quyết định và trách nhiệm của con người khi sử dụng AI; biết kiểm chứng thông tin, kết quả do AI cung cấp; biết bảo vệ quyền riêng tư, dữ liệu cá nhân; nhận biết được tác động của AI đến xã hội, nghề nghiệp và định hướng học tập của bản thân.','Phân tích được vai trò, quyền kiểm soát của con người trong vòng đời hệ thống AI; phân tích được tác động, rủi ro của AI đối với con người, xã hội; nêu được quy định pháp luật liên quan; biết bảo đảm yếu tố nhân văn, công bằng, bền vững khi thiết kế, sử dụng AI.']],
B:['NLb','Đạo đức AI',['Hiểu rằng AI cần được dùng đúng cách, không gây hại; biết bảo vệ thông tin cá nhân; nhận biết được AI có thể thiên vị hoặc đưa ra thông tin sai; biết tôn trọng sản phẩm của người khác.','Nêu và áp dụng được các nguyên tắc đạo đức cơ bản khi dùng AI (trung thực, không gian lận, tôn trọng bản quyền); nhận diện được rủi ro, nội dung giả mạo do AI tạo ra và cách ứng phó; đánh giá được mức độ an toàn của công cụ, sản phẩm AI.','Đánh giá được các vấn đề đạo đức, mức độ rủi ro và hành vi vi phạm pháp luật khi dùng AI; trình bày được quyền, trách nhiệm của người phát triển và người sử dụng; đề xuất được quy tắc ứng xử về AI cho trường học, cộng đồng.']],
C:['NLc','Các kĩ thuật và ứng dụng AI',['Bước đầu làm quen với một số khả năng ứng dụng AI hỗ trợ học tập; nêu được ở mức đơn giản việc AI học từ dữ liệu, có thể phân loại, dự đoán và có thể sai; thực hiện được thao tác cơ bản với công cụ trải nghiệm AI trực quan.','Hiểu được các khái niệm cơ bản: dữ liệu, thuật toán, mô hình AI; mô tả được ở mức đơn giản cách AI học và hoạt động; biết dùng một số công cụ AI phục vụ học tập; đề xuất được ý tưởng giải quyết vấn đề bằng AI.','Trình bày được quy trình phát triển AI; phân biệt được AI tạo sinh với AI phân loại, dự đoán và biết sử dụng hiệu quả qua prompt; mô tả được một số công nghệ, kĩ thuật AI cơ bản; phân tích được vai trò của chất lượng dữ liệu; nêu được cách đánh giá hiệu quả của hệ thống AI.']],
D:['NLd','Thiết kế hệ thống AI',['Nhận biết được AI học từ ví dụ, dữ liệu; nêu được ý tưởng dùng AI giải quyết vấn đề gần gũi; hiểu rằng dữ liệu tốt giúp AI hoạt động đúng và AI có thể được cải thiện bằng bổ sung dữ liệu.','Xác định được tình huống nên ứng dụng AI và giới hạn của AI; lập được kế hoạch thiết kế sản phẩm AI đơn giản theo nhóm; đánh giá được kết quả và đề xuất cách cải thiện.','Mô tả được cấu trúc, các thành phần chính của hệ thống AI và mối liên hệ giữa chúng; nhận biết được phương án thiết kế, vận hành phù hợp với mục tiêu; trình bày được vấn đề phát sinh và cách khắc phục; hiểu được sự hợp tác nhiều vai trò trong phát triển sản phẩm AI.']]};
