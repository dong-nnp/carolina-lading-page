# CAROLINA NAILS

Website nhiều trang React + TypeScript + Vite, giao diện tiếng Anh, đen–đỏ theo phong cách beauty editorial. Source tại `C:\dongnnp\study-work\code\carolina-lading-page`.

## Chạy project

Yêu cầu Node.js 20.19+ hoặc 22.12+ (đã kiểm tra với Node 24), npm.

```powershell
cd C:\dongnnp\study-work\code\carolina-lading-page
npm ci
npm run dev
```

Mở URL Local Vite in ra (mặc định [http://127.0.0.1:5173](http://127.0.0.1:5173)).

```powershell
npm run build
npm run preview
```

Các URL riêng: `/home`, `/about`, `/service`, `/gallery`, `/testimonials`, `/booking`, `/contact`. `/` hiển thị Home; `/services` là đường dẫn phụ của Services. Menu dùng URL trang, không cuộn đến section. Book Now vẫn mở đúng hệ thống đặt lịch bên ngoài; mục Booking trong menu mở trang `/booking`.

Build production nằm trong `dist/`, mỗi trang có `index.html` riêng (ví dụ `dist/service/index.html`). Dev/preview hỗ trợ cả URL có và không có dấu `/` cuối. Khi triển khai static hosting, bật phục vụ directory index cho `/service` → `/service/index.html` (host có thể chuyển hướng tới `/service/`). Không ghi đè mọi URL bằng HTML Home nếu muốn giữ metadata SEO riêng. Có thể phục vụ thư mục này trên static hosting. Cấu hình hiện tại dành cho tên miền gốc; nếu deploy dưới một subpath cần chỉnh Vite `base` và đường dẫn tài nguyên tương ứng. Không cần backend, biến môi trường, API key hay tài khoản. Cần HTTP server; không mở `index.html` bằng `file://`.

## Cấu trúc và cập nhật

- `src/App.tsx`: chọn trang theo URL, dùng chung Header/Footer và các nút nổi Booking/Call trên mobile.
- `src/pages/`: Home, About, Testimonials, Booking, Contact.
- `src/data/pages.json`: danh sách trang và metadata SEO.
- `scripts/generate-pages.mjs`: tạo các HTML entry riêng trước dev/build.
- `src/components/`: Header, menu Services hiển thị đầy đủ, Gallery và các nút hành động dùng chung.
- `src/data/content.json`: toàn bộ đoạn giới thiệu, 67 mục dịch vụ, 6 đánh giá và phiên bản Gallery của Michelle.
- `src/data/links.ts`: URL đặt lịch, số điện thoại, địa chỉ và mạng xã hội.
- `src/styles.css`: màu sắc, bố cục, responsive, reduced motion và focus states.
- `public/images/`: tài nguyên độc lập đã copy/tối ưu; không tham chiếu ổ C khi chạy website. Logo gốc cũng được giữ nguyên trong project.
- `docs/source/`: HTML và JSON trích xuất đầy đủ 5 trang, thu thập 02/11/2026.
- `docs/CONTENT-CROSSCHECK.md`: bảng đối chiếu từng đoạn và từng dịch vụ, ghi rõ mâu thuẫn nguồn.
- `docs/QA-REPORT.md`: kết quả kiểm thử và giới hạn xác minh.
- `docs/screenshots/`: ảnh chụp desktop, tablet và mobile.

Font Manrope và Cormorant Garamond được đóng gói local bằng `@fontsource`, không gọi Google Fonts. License font nằm trong package tương ứng trong `node_modules`.

Kiểm tra tính toàn vẹn nội dung so với snapshot đã lưu:

```powershell
node scripts/content-audit.mjs
```

Lệnh này đối chiếu 67 dòng dịch vụ, 6 đánh giá, phiên bản Gallery và các đoạn About, đồng thời tái tạo bảng đối chiếu. Khi sửa nội dung đã được chủ tiệm xác nhận, cập nhật snapshot/tài liệu quyết định tương ứng để kiểm tra không báo sai.

`scripts/collect-source.mjs` và `scripts/prepare-content.mjs` là công cụ thu thập một lần, có tham chiếu đường dẫn tài nguyên gốc. **Không cần chạy chúng để cài đặt/build/chạy website.** Chỉ chạy lại có chủ đích sau khi backup `content.json`; chúng ghi lại snapshot hoặc dữ liệu và cần truy cập thư mục ảnh gốc.

## Dữ liệu cần lưu ý

- **Giá giữ nguyên `$`** vì nguồn chưa có số tiền. Không tự điền giá.
- **Giờ chính dùng trang Contact**: Monday–Saturday 9:30 AM–7 PM; Sunday 11 AM–6 PM. Home gốc ghi Sunday 11 PM–6 PM. Chuỗi Home được lưu nguyên trong snapshot, trường `originalHomeHours` và tài liệu đối chiếu. Cần chủ tiệm xác nhận thực tế.
- Maps nhúng dùng đúng URL/tọa độ nguồn. Link Google Maps/Directions tìm theo tên và địa chỉ đầy đủ vì chưa xác minh được hồ sơ Place ID cụ thể.
- Tất cả Booking dùng URL lldtek do người dùng cung cấp; Call dùng `tel:+18438517766`. Không có form gửi giả.
- Chưa xuất bản lên hosting công khai; đây là project local hoàn chỉnh kèm build production.


## Điều chỉnh nội dung 03/11/2026

Xem `docs/CONTENT-OVERRIDES.md` cho các đoạn người dùng yêu cầu bỏ khỏi giao diện. Gallery hiện có 18 ảnh, chỉnh danh sách tại `src/data/gallery.json`. Ảnh mới đã nằm trong project.

## Hiển thị Services và social links

Services hiển thị sẵn cả 67 mục, không còn accordion hoặc nút +/−. `src/components/SocialLinks.tsx` là hàng mạng xã hội riêng ở cuối nội dung mỗi trang, ngay trên Footer. Footer đặt icon địa chỉ trước CAROLINA NAILS, địa chỉ đầy đủ bên dưới.

## Logo hiện tại

Logo mới ngày 04/11/2026: `public/images/carolina-logo-original.jpg` (bản gốc do người dùng cung cấp), `carolina-logo-gold.webp` (Header) và `public/favicon-carolina.png`. Có thể tái tạo hai bản tối ưu bằng `node scripts/prepare-logo.mjs`. Không cần truy cập thư mục Downloads khi chạy/build website.

Logo đã được tách nền vuông bên ngoài: master `public/images/carolina-logo-transparent.png`, Header `public/images/carolina-logo-transparent.webp`, favicon `public/favicon-carolina-transparent.png`. Lệnh `node scripts/prepare-logo.mjs` dùng master PNG này và giữ alpha; JPG gốc vẫn lưu riêng. Prompt chỉnh ảnh nằm trong `docs/LOGO-TRANSPARENCY.md`.
