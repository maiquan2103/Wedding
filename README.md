# Thiệp cưới online · Mai Quân & Mai Ly

## Cấu trúc thư mục

| File | Nội dung | Khi nào sửa |
|---|---|---|
| `config.js` | Ngày giờ, địa điểm, lịch trình, số tài khoản, link Google Form, nhạc, danh sách ảnh album | Hầu hết mọi thay đổi về thông tin |
| `index.html` | Khung trang và các câu chữ cố định (tên, nhà trai, nhà gái, lời mời, câu chuyện) | Đổi câu chữ |
| `style.css` | Màu sắc, font chữ, bố cục | Đổi giao diện |
| `app.js` | Lịch, đếm ngược, album, form xác nhận, nhạc | Thêm hoặc sửa tính năng |
| `img/` | Ảnh đã nén cho web | Thay ảnh |

## Xem thử trên máy

Mở `index.html` bằng trình duyệt. Font chữ được tải từ Google Fonts nên máy cần có mạng.

## Sửa thông tin (config.js)

- **Ngày giờ cưới:** `date:'2027-01-10T11:00'` (năm-tháng-ngày, rồi chữ T và giờ:phút). Khi điền, lịch tháng, đồng hồ đếm ngược và hạn xác nhận (7 ngày trước ngày cưới) sẽ tự hiện.
- **Sự kiện:** mỗi dòng trong `events` có `time` (ví dụ `'11:00'`), `date` (ví dụ `'2027-01-10'`, để trống thì lấy theo `date` ở trên), `place`, `addr` và `map` (link Google Maps bắt đầu bằng `https://`).
- **Lịch trình:** mỗi dòng trong `timeline` có dạng `['giờ', 'tên mục', 'ghi chú nhỏ']`.
- **Hộp mừng cưới:** điền `bank`, `acc` (số tài khoản) và `holder` (tên chủ tài khoản). Muốn hiện mã QR thì chép ảnh vào `img/`, ví dụ `img/qr-quan.jpg`, rồi ghi `qr:'img/qr-quan.jpg'`.
- **Nhận xác nhận tự động:** dán link Google Form vào `rsvpUrl`.
- **Nhạc nền:** chép file `music.mp3` vào thư mục này rồi ghi `music:'music.mp3'`.
- **Album:** thêm, bớt hoặc đổi thứ tự ảnh trong `gallery`. Ảnh ngang ghi dạng `{src:'img/ten-anh.jpg', wide:true}`.

Ô nào để trống `''` sẽ hiện chữ "Đang cập nhật".

## Thay ảnh

Ảnh nên rộng khoảng 1200–1600px và dung lượng dưới 400KB mỗi ảnh để thiệp tải nhanh trên điện thoại.

- `g06.jpg`: ảnh bìa (khai báo trong `index.html`)
- `groom.jpg`, `bride.jpg`: ảnh chú rể, cô dâu
- `cal.jpg`: ảnh nền phần lịch và đếm ngược
- `kiss.jpg`: ảnh nền phần "Thank you"
- `album/`: ảnh album (danh sách trong `gallery` của `config.js`)

## Đưa thiệp lên mạng

Kéo thả cả thư mục này lên Netlify Drop (app.netlify.com/drop), hoặc dùng GitHub Pages hay Vercel.

## Quản lý khách mời và link mời riêng

Trang `quanly.html` (cùng thư mục với thiệp, khách không thấy trang này) dùng để:
- Thêm khách từng người, hoặc nhập hàng loạt từ file Excel / CSV, hay dán thẳng từ Excel. Bấm **Tải file mẫu** để có file đúng cột: `Họ tên`, `Khách mời của`, `Ghi chú`.
- Mỗi khách được tạo một mã link riêng từ họ tên, ví dụ "Gia đình cô Lan" có mã `Gia-dinh-co-Lan`. Thiệp mở link `…/?to=Gia-dinh-co-Lan` sẽ hiện "Trân trọng kính mời Gia đình cô Lan". Link không có mã thì thiệp ghi "Quý khách".
- Sao chép link hoặc cả câu mời để gửi qua Zalo / Messenger, xem thử thiệp, sửa, xoá khách.
- Xem ai đã xác nhận, ai chưa trả lời, tổng số người sẽ đến, rồi **Xuất Excel** toàn bộ danh sách.

Danh sách lưu trong Google Sheet, tab `Input`. Có thể gõ thẳng tên vào cột `Họ tên` của tab này, mã link sẽ tự tạo khi mở trang quản lý. Xác nhận của khách ghi vào tab `Output`.

## Cài Google Sheet và Apps Script

1. Mở Google Sheet "Danh sách khách mời" (hai tab phải tên đúng là `Input` và `Output`).
2. Vào **Tiện ích mở rộng → Apps Script**, xoá code cũ, dán toàn bộ nội dung file `apps-script.gs`.
3. Bấm lưu, rồi triển khai:
   - Lần đầu: **Triển khai → Tùy chọn triển khai mới → Ứng dụng web**, "Thực thi dưới dạng: Tôi", "Ai có quyền truy cập: Bất kỳ ai".
   - Các lần sau: **Triển khai → Quản lý các bản triển khai → sửa (bút chì) → Phiên bản: Phiên bản mới → Triển khai**. Link giữ nguyên.
4. Dán link kết thúc bằng `/exec` vào `rsvpSheet` trong `config.js`.
5. Mở `quanly.html`, danh sách tự mở. Nhập địa chỉ thiệp ở phần **Kết nối** để link mời đúng tên miền.

Lưu ý: trang `quanly.html` không có mật khẩu. Ai biết địa chỉ trang này, hoặc biết link Apps Script trong `config.js`, đều xem và sửa được danh sách khách. Đừng chia sẻ địa chỉ trang quản lý.

Tab `Output` ghi theo **tên cột ở hàng 1**, đặt cột theo thứ tự nào cũng được: `Họ tên`, `Có tham dự không`, `Buổi tham dự`, `Số lượng tham dự`, `Khách mời của`, `Lời chúc`, `Tên trên link`. Cột `Thời gian gửi` được tự thêm. Khách bấm "Sửa lại" rồi gửi lần nữa sẽ có thêm dòng mới, trang quản lý lấy dòng mới nhất.
Sau khi cài xong, nên đổi quyền chia sẻ sheet về "Bị hạn chế": thiệp và trang quản lý vẫn chạy vì Apps Script chạy bằng tài khoản của bạn.

## Cloudflare Pages, tên miền riêng và tiêu đề xem trước theo tên khách

Thiệp chạy trên Cloudflare Pages (`maiquan-maily.pages.dev`). File `functions/_middleware.js` chạy trên máy chủ Cloudflare và đổi tiêu đề xem trước khi gửi link qua Zalo/Messenger thành "Thiệp mời gửi tới <tên khách>" theo `?to=` trên link. Link dạng mã (ví dụ `?to=Mai-Duc`) được tra họ tên có dấu trong Google Sheet.

- Thư mục `functions` phải nằm ở gốc repo, cùng chỗ với `index.html`. Cloudflare tự nhận khi build lại.
- Trong cài đặt dự án Cloudflare Pages: Build command để trống, Build output directory là `/` (hoặc để trống).
- Gắn tên miền mua ở iNET: Cloudflare Pages → dự án → **Custom domains → Set up a custom domain** → nhập `maiquan-maily.online` → làm theo bản ghi DNS Cloudflare đưa ra (thường là CNAME trỏ về `maiquan-maily.pages.dev`), rồi khai báo bản ghi đó trong **Quản lý DNS** ở iNET. Nếu iNET không cho CNAME ở tên miền gốc, chuyển nameserver của tên miền sang Cloudflare theo hướng dẫn của Cloudflare.
- Zalo lưu bản xem trước của từng link: link đã từng gửi có thể vẫn hiện tiêu đề cũ, thử với một link mới.
