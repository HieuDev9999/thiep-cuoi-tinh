# Thiệp Cưới Tĩnh

Làm thiệp cưới online ngay trong trình duyệt và tải về một file HTML duy nhất, bên trong có đủ ảnh, nhạc, phông chữ.

Không cần máy chủ, không cần tài khoản, không có quảng cáo chèn vào thiệp.

![Trang soạn thiệp với mẫu Sơn mài](docs/man-hinh.jpg)

Ba mẫu thiệp lúc đang mở, rồi khi đã mở xong:

![Ba mẫu thiệp đang mở](docs/mo-thiep.jpg)
![Ba mẫu thiệp đã mở](docs/trong-thiep.jpg)

## Làm được gì

- Điền bên trái, thấy ngay tấm thiệp thật trong khung điện thoại bên phải.
- Bốn mẫu, mỗi mẫu có bố cục, hoa văn và cách mở riêng:
  - **Sơn mài**: đôi phượng nét vàng, vầng trăng khảm vỏ trứng. Chạm vào trăng, hai cánh tủ mở ra.
  - **Pháp lam**: các ô hộc tráng men với sen, mây và sóng, lấy cảm hứng từ Huế. Tấm bình phong gập lại khi mở.
  - **Giấy dó**: trúc mực nho, nhiều khoảng trống, ấn son mang chữ cái đầu của hai bạn.
  - **Phim nhựa**: ảnh lớn, chữ đậm, cuộn phim và tờ in liền. Màn trập chớp một cái rồi phim lên một kiểu.
- Lễ vu quy, thành hôn, tiệc cưới: giờ, địa điểm, link bản đồ, nút thêm vào lịch (.ics).
- Ngày âm lịch Việt Nam tính sẵn, có tháng nhuận và tên năm can chi.
- Đếm ngược theo giờ Việt Nam, dù khách đang ở múi giờ nào.
- Ảnh được thu nhỏ ngay trên máy bạn, đổi thứ tự được, chọn được điểm cần giữ khi cắt khung.
- Mã VietQR mừng cưới cho hai nhà. Mã nằm sau một nút, khách chạm mới hiện.
- Khách báo tới dự: thiệp soạn sẵn một tin nhắn, khách tự gửi lại cho bạn.
- Link riêng cho từng khách, mở ra thấy tên mình trên bìa. Dán cả danh sách, chép từng tin hoặc tải CSV.
- Nhạc nền từ file của bạn. Nhạc chỉ phát sau khi khách chạm mở thiệp và luôn có nút tắt.

## Dùng ngay

1. Tải [`dist/thiep-cuoi-tinh.html`](dist/thiep-cuoi-tinh.html).
2. Mở bằng trình duyệt. Không cần cài gì, không cần mạng.
3. Bấm **Xóa mẫu, điền thiệp của bạn** rồi điền.
4. Bấm **Xuất thiệp**, tải file về, mở thử.
5. Muốn có link để gửi, đăng file đó lên một chỗ chứa web tĩnh bất kỳ, ví dụ GitHub Pages.
6. Dán link vào phần **Gửi khách** để tạo link riêng cho từng người.

## Ví dụ

Nhập ngày cưới `18/04/2027`, thiệp ghi:

```
Nhằm ngày 12 tháng 3 năm Đinh Mùi
```

Mẫu Giấy dó đọc ngày bằng chữ: `Chủ nhật, ngày mười tám, tháng tư, năm 2027`.

Địa chỉ thiệp là `https://example.com/cuoi.html`, khách là `Anh Nam`, link riêng sẽ là:

```
https://example.com/cuoi.html#g=QW5oIE5hbQVT
```

Khách mở link đó thấy "Trân trọng kính mời Anh Nam". Nếu link bị cắt mất vài ký tự, thiệp dùng lời mời chung chứ không hiện tên sai.

Khách tên Thảo báo đi ba người, thiệp soạn ra:

```
Gửi Đông Quân & Mai Khuê,
Chị Thảo sẽ tới dự, 3 người.
Lời chúc: Chúc mừng!
```

## Giới hạn

- Không có máy chủ nên không có trang thống kê ai đã trả lời. Lời nhắn đi qua khung chat của bạn.
- Link riêng cho từng khách cần thiệp đã nằm trên web. Gửi thẳng file thì mọi khách thấy cùng một lời mời.
- Tên khách trong link chỉ được mã hóa cho gọn, không phải giữ bí mật. Ai có link cũng đọc được tên đó. Ai có link thiệp cũng xem được địa chỉ và số tài khoản trong thiệp.
- Một số ứng dụng chat không mở được file HTML, hoặc mở mà tắt JavaScript. Khi đó thiệp vẫn đọc được, chỉ mất phần mở bìa, đếm ngược và ô phản hồi.
- Link dán vào ứng dụng chat có tiêu đề nhưng không có ảnh xem trước, vì ảnh đó phải nằm ở một địa chỉ web riêng.
- File quá 8 MB sẽ có cảnh báo. Nên giữ khoảng mười mấy ảnh và một đoạn nhạc ngắn.
- Ảnh HEIC của iPhone thường phải đổi sang JPG trước.
- Âm lịch tính theo UTC+7 và đã kiểm tra cho các năm gần đây. Đừng dùng để tra ngày trước 1968, vì khi đó lịch Việt Nam theo quy ước khác.
- Hãy tự quét thử mã QR và kiểm tra tên người nhận trước khi gửi thiệp.
- Chỉ dùng ảnh và nhạc bạn có quyền dùng.

## Dữ liệu và riêng tư

Trang này không gửi gì ra ngoài. Chữ bạn điền nằm trong `localStorage`, ảnh và nhạc nằm trong `IndexedDB` của trình duyệt trên máy bạn. Đổi máy hoặc xóa dữ liệu trình duyệt là mất, nên hãy bấm **Sao lưu** để giữ một file `.json` gồm cả ảnh và nhạc.

File thiệp xuất ra cũng tự chặn mọi kết nối mạng bằng Content Security Policy. Chỉ khi khách bấm **Mở bản đồ** thì trình duyệt mới mở link bạn đã dán.

## Cho người viết code

```
core.js        âm lịch, link khách, .ics, CSV, kiểm tra dữ liệu. Không đụng DOM
art.js         hoa văn của bốn mẫu, vẽ bằng mã, trả về SVG
card-css.js    CSS của thiệp: phần chung và từng mẫu
card.js        dựng HTML thiệp và phần chạy trong thiệp
app.js         giao diện soạn thiệp
fonts-data.js  phông chữ dạng base64, sinh bằng tools/phong.mjs
lib/           motion.js, vietqr.js, qrcode-generator.js
test/          kiểm thử
```

Khung xem trước và file xuất ra dùng chung `card.js`. Hàm `run` trong đó được chép nguyên văn vào thiệp, nên không được dùng biến bên ngoài.

```
npm install
npm test
npm run build    # gộp thành dist/thiep-cuoi-tinh.html
npm run phong    # sinh lại fonts-data.js sau khi đổi phông
```

Thêm mẫu mới: thêm tên vào `THEMES` trong `core.js`, một bố cục trong `T` của `card.js`, một khối CSS trong `card-css.js`, và phông tương ứng trong `FAM` của `app.js`.

## Cách dự án này có thể kiếm tiền

Không có gì bảo đảm sẽ có thu nhập. Giấy phép MIT cũng cho phép người khác chép và bán lại. Vài hướng có thể thử:

- Nhận làm trọn gói: gom ảnh, điền nội dung, đăng web, tạo link cho từng khách.
- Vẽ mẫu riêng theo yêu cầu, hoặc bán thêm bộ mẫu tách khỏi kho mã này.
- Cho studio ảnh cưới, nhà hàng tiệc cưới đặt một bản mang tên họ để tặng kèm dịch vụ.
- Làm phần mở rộng trả phí nằm ngoài kho này, ví dụ nơi nhận phản hồi của khách có máy chủ.

## Giấy phép

Mã nguồn: MIT, xem [LICENSE](LICENSE). Hoa văn do dự án tự vẽ, cùng giấy phép.

Phông chữ theo SIL Open Font License, giấy phép kèm trong `fonts/`: Playfair Display, Be Vietnam Pro, Fraunces, Newsreader, Archivo, Big Shoulders Display. Mã QR dùng [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) của Kazuhiko Arase, giấy phép MIT. "QR Code" là nhãn hiệu của DENSO WAVE.

---

## English

A Vietnamese wedding invitation maker that runs entirely in the browser and exports one self-contained HTML file with photos, music and fonts embedded. No server, no account, no network requests.

Four art-directed themes (lacquer, Huế enamel, dó paper, film), solar and Vietnamese lunar dates with leap months, countdown, love story, album, VietQR gift codes behind a tap, an RSVP that composes a message for the guest to send, .ics files, and personal links per guest with CSV export.

Open `dist/thiep-cuoi-tinh.html` to use it. For development: `npm install`, `npm test`, `npm run build`. MIT licensed, fonts under the OFL.
