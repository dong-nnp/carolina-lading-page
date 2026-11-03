# Kiểm thử bản nhiều trang

Project: `C:\dongnnp\study-work\code\carolina-lading-page`.

Bản cập nhật chuyển website thành 7 trang độc lập: `/home`, `/about`, `/service`, `/gallery`, `/testimonials`, `/booking`, `/contact`. `/` hiển thị Home; `/services` là đường dẫn phụ. Header và Footer dùng liên kết URL thật, có trạng thái trang hiện tại. Mọi CTA Book Now vẫn mở hệ thống lldtek bên ngoài.

## Kết quả kiểm tra

- PASS: `npm run build` (TypeScript + Vite). Bản production tạo HTML riêng cho cả 7 trang và alias, có title/description riêng. Dev và preview xử lý URL không có dấu `/` cuối.
- PASS: mở trực tiếp và reload 8 URL trong trình duyệt; nội dung đúng từng trang, chỉ một H1 mỗi trang, không ghép tất cả các phần thành một landing page dài.
- PASS: HTTP 200 cho các URL, title đúng từng trang; không rơi về metadata Home khi mở `/about`, `/service`, v.v.
- PASS: 375/390/768/1440 px, không cuộn ngang. Kiểm tra 7 trang trên mỗi kích thước; số đo trong các file `multipage-*.json` (file tablet riêng xác nhận đủ 7 trang thực sự ở 768 px).
- PASS: menu mobile mở và chọn liên kết giữa cả 7 trang, tự đóng sau chuyển trang; thanh Booking/Call giữ đúng URL.
- PASS: trang `/service` mở đủ 7 accordion, 67 dòng dịch vụ với giá `$`, giữ đầy đủ Pedicure Add Ons.
- PASS: trang `/gallery` mở lightbox, focus vào nút đóng, Escape đóng được. Ảnh local vẫn phục vụ từ project.
- PASS: `npm run check:content` đối chiếu đủ 67 dịch vụ, 6 review + phiên bản Gallery của Michelle, toàn bộ đoạn About và link nguồn. Nội dung không thay đổi khi tách trang.
- PASS: kiểm tra console trên bản production sau điều hướng và thao tác; không có warning/error ứng dụng.

Ảnh mới nằm trong `docs/screenshots/multipage/`. Ảnh và báo cáo landing page cũ được giữ làm lịch sử; `QA-LANDING-PAGE.md` ghi lại kiểm thử trước khi tách trang.

## Triển khai và giới hạn giữ nguyên

- Với static hosting, phục vụ `dist/<page>/index.html` cho đường dẫn trang; có thể dùng chuyển hướng directory mặc định `/service` → `/service/`. Không rewrite mọi trang về HTML Home nếu muốn giữ SEO riêng. Không cần backend.
- Giá nguồn chỉ có `$`; không tự điền số tiền.
- Giờ Chủ nhật chính dùng Contact: **11 AM–6 PM**; chuỗi Home **11 PM–6 PM** lưu nguyên trong snapshot, content.json và bảng đối chiếu.
- Maps dùng địa chỉ/tọa độ gốc; liên kết Google tìm tên + địa chỉ đầy đủ vì chưa xác minh Place ID doanh nghiệp.
- Chưa thực hiện đặt lịch/gọi thật, chưa kiểm tra thiết bị vật lý hoặc đăng hosting công khai. Các giới hạn xác minh mạng xã hội và nguồn review trong báo cáo trước vẫn áp dụng.
- Bản trước khi sửa được bảo toàn trong `work/before-multipage/` trên máy local.

## Cập nhật nút Booking Now trên mobile

- Booking Now là nút tròn đỏ 82×82 px, cố định góc dưới bên phải; cách mép 16 px cộng safe-area. Có nhãn truy cập và liên kết đặt lịch đúng URL gốc, mở tab mới với rel an toàn.
- Nút Call tròn 58×58 px nằm bên trái, thay cho thanh hành động toàn chiều ngang trước đây. Áp dụng chung mọi trang ở viewport ≤600 px.
- Kiểm tra 375/390 px: nút hình tròn, fixed, không gây cuộn ngang; footer có khoảng đệm. Mở gallery: nút nổi ẩn, Close không bị che; đóng gallery: nút xuất hiện lại.
- `npm run build` PASS. Ảnh: `screenshots/multipage/booking-circle-mobile.jpg`.

## Cập nhật bỏ giới hạn viewport cho Booking Now

- Đã đưa toàn bộ CSS nút nổi ra ngoài media query: Booking Now hiện ở mọi chiều rộng, không còn điều kiện chỉ hiện ở ≤600 px. Giữ vị trí fixed góc dưới bên phải và safe-area.
- Xóa icon lịch trong nút tròn, chỉ còn chữ Booking Now. Link đặt lịch giữ nguyên.
- Kiểm tra trình duyệt ở 375, 600, 601, 640, 768, 1024 và 1440 px: nút hiện, không có icon; không gây cuộn ngang. Đã kiểm tra vùng 600/601 px trước đây gây mất nút.
- Gallery lightbox vẫn ẩn các nút nổi và khôi phục khi đóng. Console không có warning/error; build production PASS.
- Ảnh mới: `screenshots/multipage/booking-text-only-640.jpg`.

## Cập nhật 03/11/2026 — Header và cân bằng ảnh hero

- Bỏ CTA Book Now khỏi Header; giữ logo và điều hướng, menu mobile vẫn đóng/mở được. CTA hero và Booking Now nổi giữ đúng URL đặt lịch.
- Ảnh hero phủ toàn chiều ngang, căn giữa `50% 50%`; bỏ các offset trái 34%/28%/20% gây ảnh dồn sang phải. Lớp tối chuyển sắc liên tục, không còn đường ngắt dọc giữa nền đen và ảnh.
- Cập nhật responsive image `sizes=100vw`; ảnh desktop WebP 2400×1600 (~213 KB) từ đúng ảnh local đã dùng, bản mobile 800 px giữ nguyên. Không sửa file gốc.
- Build PASS; kiểm tra desktop 2542/1440 px và mobile 390 px: ảnh căn đều hai mép, không cuộn ngang; Header không có link CTA lldtek; menu mobile hoạt động và Escape đóng được; console không có error/warning.
- Ảnh mới: `screenshots/multipage/hero-centered-wide.jpg`, `hero-centered-desktop.jpg`, `hero-centered-mobile.jpg`.

## Cập nhật 03/11/2026 — tinh gọn nội dung và mở rộng Gallery

- Home: bỏ eyebrow thương hiệu/địa phương trên About Us. About: bỏ caption dưới ảnh.
- Footer dùng chung mọi trang: không còn logo, dòng Summerville/ZIP hoặc nhắc Call or text; địa chỉ footer chỉ hiển thị đường/suite. Liên kết mạng xã hội 16 px desktop, 15 px mobile; nút nổi không che chúng (socialBottom ~704 px, Booking top 746 px ở 390×844).
- Contact: bỏ câu giới thiệu địa chỉ trùng và toàn bộ khối location story, giữ thông tin liên hệ riêng + giờ + bản đồ.
- Gallery: thêm chính xác 10 ảnh từ thư mục local cũ, tổng 18 ảnh riêng biệt. Copy/tối ưu WebP; lazy loading và lightbox giữ nguyên. 18/18 ảnh tải thành công; kiểm tra ảnh 18 → Next vòng về 1 → Previous về 18, Escape/Close hoạt động.
- Build PASS. Không cuộn ngang trên 375/390/768/1440; footer không có logo, đúng cỡ social. Console production không có warning/error.
- Các thay đổi bỏ nội dung được ghi ở `CONTENT-OVERRIDES.md`; snapshot nguồn giữ nguyên. Đối chiếu dữ liệu gốc vẫn PASS.

## Xác nhận mới nhất — giữ địa chỉ đầy đủ ở footer

Footer chung giữ `CAROLINA NAILS` và đã khôi phục nguyên địa chỉ `1580 OLD TROLLEY RD, STE F, SUMMERVILLE, SC 29485`. Logo và câu nhắc đặt lịch vẫn bỏ theo yêu cầu trước. Production build PASS.

## Cập nhật — Services và vị trí mạng xã hội

- Trang `/service` và `/services`: luôn hiển thị đủ 7 nhóm / 67 dòng dịch vụ và Add Ons. Đã loại bỏ state accordion, nút +/−, hidden và aria-expanded tương ứng. Các nhóm dùng heading tĩnh và giá vẫn là `$`.
- Mạng xã hội được chuyển thành `SocialLinks` riêng ở cuối `main`, phía trên và ngoài Footer, dùng chung trên cả 7 trang. Trên Home, nó nằm sau các liên kết What Our Clients Say / Our Booking / Hours & Appointments.
- Icon mạng xã hội màu đỏ #DF4961, nhãn giữ cỡ 16 px desktop / 15 px mobile; URL và rel an toàn giữ nguyên. Footer không còn bản sao mạng xã hội.
- Footer: icon MapPin đỏ đứng trước CAROLINA NAILS; địa chỉ đầy đủ nằm dưới tên. Không có logo footer hoặc câu nhắc đặt lịch.
- Browser PASS ở 375/390/768/1440: 67 dòng có kích thước hiển thị, 0 nút trong nhóm dịch vụ, 0 nhóm hidden, 0 cuộn ngang. Xác minh layout footer/social trên cả 7 trang; tất cả đúng vị trí, không có bản sao ở footer.
- Build TypeScript/Vite PASS. Console không có warning/error. Chi tiết trong `static-services-check.json`, `social-footer-layout-check.json`.
- Ảnh mới: `screenshots/multipage/services-always-open-desktop.jpg`, `services-always-open-full.jpg`, `social-above-footer-desktop.jpg`, `social-above-footer-mobile.jpg`.

## Thay logo 04/11/2026

- Theo ảnh `carolina-logo.jpg` mới do người dùng cung cấp, Header và favicon chuyển sang logo chữ vàng trên nền đen. Áp dụng chung trên tất cả các trang.
- Bản JPG nguyên vẹn lưu ở `public/images/carolina-logo-original.jpg`; SHA-256 trùng file được cung cấp. File trong Downloads không bị sửa.
- Bản web 256×256 WebP (~12.5 KB), favicon 64×64 PNG; chỉ resize, không crop, không đổi màu, không vẽ lại. Header dùng object-fit contain, hiển thị 80×80 desktop / 62×62 mobile.
- Build TypeScript/Vite PASS. Browser 390/1440 px: ảnh tải thành công, đúng tỷ lệ 1:1, favicon mới, không cuộn ngang, console không có warning/error.
- Asset mới dùng tên riêng để tránh cache logo cũ; file logo cũ giữ làm lịch sử, không còn được Header tham chiếu. Chi tiết trong `logo-assets.json`.

## Logo nền trong suốt 04/11/2026

Đã bỏ nền đen hình vuông bên ngoài logo và phần phản chiếu phía dưới bằng ImageGen edit; giữ vòng vàng, chữ và nền tròn bên trong. PNG có alpha thật, đã kiểm tra góc ảnh alpha=0. Header và favicon chuyển sang tên asset mới; bản tối ưu giữ alpha. Build PASS, browser hiển thị logo không còn khối nền vuông; console không có lỗi. Prompt và chi tiết ở `LOGO-TRANSPARENCY.md`.
