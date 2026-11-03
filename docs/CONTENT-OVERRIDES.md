# Thay đổi hiển thị theo yêu cầu 03/11/2026

Các thay đổi dưới đây được người dùng yêu cầu sau lần đối chiếu website gốc. Chúng thay thế yêu cầu giữ nguyên các đoạn tương ứng trên giao diện. Snapshot và dữ liệu nguồn vẫn được lưu để đối chiếu lịch sử.

- Home: bỏ dòng `CAROLINA NAILS / Summerville, SC` ở trên About Us.
- About: bỏ caption `CAROLINA NAILS` / `Summerville, SC` dưới ảnh.
- Footer chung: bỏ logo, dòng thương hiệu kèm `SUMMERVILLE, SC 29485` và câu `Call or text to book an appointment: (843) 851-7766`. Theo xác nhận mới nhất, footer giữ địa chỉ đầy đủ: `1580 OLD TROLLEY RD, STE F, SUMMERVILLE, SC 29485` và tên `CAROLINA NAILS`. Giữ menu nhanh, tên thương hiệu ở chân trang và các mạng xã hội.
- Các liên kết Facebook, Instagram, TikTok, Google Maps tăng từ 10–11 px lên 16 px desktop / 15 px mobile; vùng bấm tối thiểu 48 px.
- Contact: bỏ câu `We are located at 1580 OLD TROLLEY RD, STE F, SUMMERVILLE, SC 29485.` khỏi đoạn mở đầu. Giữ `We're looking forward to your visit!` và địa chỉ liên hệ riêng, số điện thoại, giờ mở cửa, bản đồ và CTA.
- Contact: bỏ toàn bộ khối `Carolina Nails` + đoạn bắt đầu `Located in the hub...` và kết thúc `See ya then!`.
- Gallery: thêm 10 ảnh local mới, tăng 8 → 18 ảnh. Danh sách hiển thị ở `src/data/gallery.json`; nguồn, kích thước và dung lượng ở `docs/assets.json`. Không sửa ảnh gốc, không thêm nhãn dịch vụ cho ảnh.

Các đoạn đã bỏ vẫn tồn tại trong `docs/source/` và một số trường `content.json` để bảo toàn nguồn, nhưng không được render ra giao diện. Bảng `CONTENT-CROSSCHECK.md` cần được đọc cùng tài liệu này.


## Yêu cầu bố cục mới nhất

Services chuyển sang danh sách hiển thị sẵn toàn bộ 67 mục. Social links chuyển ra khỏi footer thành hàng riêng ngay trước footer. Tên CAROLINA NAILS và địa chỉ đầy đủ được nhóm cùng icon địa chỉ ở footer; tên đứng trên địa chỉ. Các icon social dùng màu đỏ.

## Logo mới 04/11/2026

Logo hiện tại là ảnh `carolina-logo.jpg` do người dùng cung cấp ngày 04/11/2026, thay thế logo nền trắng từ nguồn ban đầu. Dùng cho Header chung và favicon; footer vẫn không có logo. Bản gốc và các bản tối ưu nằm trong project, giữ đầy đủ nội dung, màu sắc và tỷ lệ.

Logo hiện tại dùng bản tách nền trong suốt ngoài vòng vàng, tạo từ ảnh JPG người dùng cung cấp. File master `public/images/carolina-logo-transparent.png`; Header WebP và favicon giữ kênh alpha. Xem `LOGO-TRANSPARENCY.md`.
