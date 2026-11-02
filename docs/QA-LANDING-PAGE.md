# Báo cáo kiểm thử và bàn giao

Ngày: 02/11/2026, Asia/Saigon. Project: `C:\dongnnp\study-work\code\carolina-lading-page`.

## Kết quả

| Hạng mục                    | Kết quả                                                                                                                                                                                |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cài đặt và production build | PASS — React 19, TypeScript 5.9, Vite 7; `npm run build` hoàn tất. Bản `dist/` được chạy bằng Vite preview và kiểm tra trong trình duyệt.                                              |
| Nội dung                    | PASS — `node scripts/content-audit.mjs`: khớp đủ 67 dòng dịch vụ/7 nhóm, toàn bộ About, 6 đánh giá, 1 phiên bản Gallery của Michelle, tên và link nguồn.                               |
| 375 px                      | PASS — xem hero, tiêu đề, CTA; menu mobile, đóng sau chọn mục; mở đầy đủ 67 dịch vụ, Add Ons, đóng/mở bằng Enter; không cuộn ngang.                                                    |
| 390 px                      | PASS — hero, thanh Booking/Call, menu Escape, gallery mở ảnh/chuyển ảnh/đóng nút và trả focus, review mở rộng; không cuộn ngang.                                                       |
| 768 px                      | PASS — hero, About chia cột, menu thu gọn, Services chia cột, Gallery, Testimonials, Contact; không cuộn ngang.                                                                        |
| 1440 px                     | PASS — điều hướng desktop, hero, toàn bộ bố cục, gallery 8 ảnh, bản đồ và footer; không cuộn ngang.                                                                                    |
| Font và ảnh                 | PASS — font local tải xong; logo giữ tỷ lệ/màu; 10 ảnh local WebP riêng biệt; 8/8 gallery tải khi cuộn tới. Hero 1600 px ~118 KB, bản 800 px ~39 KB. Các ảnh dưới hero lazy loading.   |
| Header/menu/anchor          | PASS — chọn About, Services, Gallery, Testimonials, Contact tới đúng phần; menu đóng sau chọn; Escape đóng menu. Đích điều hướng không bị header che.                                  |
| Accordion                   | PASS — cả 7 nhóm mở được, có 67 hàng hiển thị cùng lúc; Pedicure đủ 9 dịch vụ + 5 Add Ons; giữ `$` ở từng hàng.                                                                        |
| Lightbox                    | PASS — mở ảnh, Next/Previous, Escape, nút Close, trả focus về ảnh; dialog native giữ focus, che giao diện nền. Trên mobile, thanh hành động ẩn khi mở ảnh; nút Close 48×48 ở lớp trên. |
| Booking                     | PASS — tất cả CTA dùng cùng URL bắt buộc; bấm Book Now mở tab `LLDTEK Inc.` ở đúng URL. HTTP GET 200. Không gửi lịch hẹn.                                                              |
| Call                        | PASS — tất cả link gọi trỏ `tel:+18438517766`; thanh mobile hai vùng bấm cao 46 px. Không thực hiện cuộc gọi thật.                                                                     |
| Social                      | PASS — href đúng 3 URL người dùng cung cấp; GET Facebook/Instagram/TikTok đều trả HTTP 200. Có nhãn truy cập; mọi link tab mới có `noopener noreferrer`.                               |
| Maps                        | PASS — bản đồ hiển thị ghim 1580 Old Trolley Rd F, Summerville; URL nhúng giữ từ nguồn, tọa độ 32.966097, -80.167775. Nút Maps/Directions dùng tìm kiếm tên + địa chỉ đầy đủ.          |
| Link không hợp lệ           | PASS — 0 anchor không có đích, 0 link `#` rỗng, 0 link tab mới thiếu rel an toàn.                                                                                                      |
| Console                     | PASS — 0 cảnh báo/lỗi trong lần kiểm tra bản production.                                                                                                                               |
| Dependency audit            | PASS — npm audit: 0 vulnerabilities sau cập nhật sharp; production audit cũng 0.                                                                                                       |
| SEO                         | PASS — title, description, lang=en, favicon từ logo; NailSalon JSON-LD đúng số điện thoại/địa chỉ/giờ Contact; không thêm rating/price giả.                                            |

Chi tiết số đo responsive trong `responsive-check.json`. Viewport lần lượt 375/390/768/1440; client width nhỏ hơn 15 px do thanh cuộn trình duyệt Windows, scrollWidth bằng clientWidth ở cả bốn.

## Tài liệu và tài nguyên

- `CONTENT-CROSSCHECK.md`: đối chiếu từng đoạn của cả 5 trang, bao gồm toàn bộ tên dịch vụ và giá.
- `source/*.html`, `source/*.json`: snapshot tải trực tiếp và dữ liệu trích xuất để rà soát về sau.
- `assets.json`: tên ảnh local gốc, đường dẫn copy, kích thước và dung lượng kết quả.
- `screenshots/`: ảnh desktop, mobile và tablet. Ảnh chụp toàn trang được lưu sau khi cuộn để tải các ảnh lazy và bản đồ.
- `README.md` ở thư mục gốc: cài đặt, chạy, build, chỉnh nội dung.

## Các điểm cần xác nhận / giới hạn

1. **Giờ Chủ nhật mâu thuẫn**: Home ghi `11 PM – 6 PM`; Contact ghi `11AM - 6PM`. Giao diện chính và structured data dùng **11 AM–6 PM theo Contact**, đúng chỉ dẫn. Nội dung Home vẫn lưu nguyên trong snapshot/trường dữ liệu/tài liệu. Chưa xác minh giờ thực tế qua chủ tiệm.
2. **Nguồn chưa có giá số**: tất cả chỉ có `$`. Giữ nguyên, không suy đoán. Không có mô tả riêng cho từng dịch vụ trong nguồn tải trực tiếp.
3. **Chưa xác minh hồ sơ Google Maps cụ thể của doanh nghiệp**: dùng tìm kiếm tên và địa chỉ đầy đủ, không tự đoán Place ID. Bản đồ nhúng xác minh được địa chỉ, không dùng nó để khẳng định đã xác minh hồ sơ doanh nghiệp.
4. HTTP 200 của mạng xã hội xác nhận URL phản hồi; không khẳng định quyền sở hữu tài khoản, nội dung sau đăng nhập hay tài khoản có thể hiển thị giống nhau ở mọi quốc gia. Link review là Google contributor đúng như nguồn, không phải URL review riêng.
5. Đã kiểm tra trình duyệt desktop với viewport responsive; chưa kiểm tra trên máy iPhone/Android thật. CSS có safe-area và `prefers-reduced-motion`; chưa giả lập notch/vùng an toàn phần cứng hoặc kiểm toán WCAG đầy đủ.
6. Chưa thực hiện đặt lịch, gọi điện thật hoặc xuất bản hosting. Bản local và production build hoàn chỉnh; không có backend hoặc form gửi giả.
