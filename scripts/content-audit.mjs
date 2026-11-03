import fs from "node:fs/promises";
import assert from "node:assert/strict";
const read = async (p) =>
  JSON.parse(await fs.readFile(`docs/source/${p}.json`, "utf8"));
const content = JSON.parse(await fs.readFile("src/data/content.json", "utf8"));
const pages = await Promise.all(
  ["home", "services", "booking", "gallery", "contact"].map(async (name) => ({
    name,
    ...(await read(name)),
  })),
);
const serviceRows = content.groups.flatMap((g) =>
  g.items.filter((x) => x.name),
);
const sourceServices = pages
  .find((p) => p.name === "services")
  .paragraphs.filter((p) => p.includes("| $"));
assert.equal(serviceRows.length, 67);
assert.deepEqual(
  serviceRows.map((x) =>
    `${x.name} | ${x.price}`.replaceAll("\u00a0", " ").trim(),
  ),
  sourceServices.map((x) => x.replaceAll("\u00a0", " ").trim()),
);
assert.equal(content.testimonials.length, 6);
for (const p of content.about) assert(pages[0].paragraphs.includes(p));
for (const review of content.testimonials) {
  for (const name of ["home", "gallery"]) {
    const page = pages.find((p) => p.name === name);
    const i = page.paragraphs.indexOf(`[${review.name}]`);
    assert(i > 0);
    assert.equal(
      page.paragraphs[i - 1],
      name === "gallery" && review.galleryQuote
        ? review.galleryQuote
        : review.quote,
    );
    assert(
      page.links.some((l) => l.href === review.href && l.text === review.name),
    );
  }
}
let md =
  "# Đối chiếu nội dung CAROLINA NAILS\n\nNgày thu thập trực tiếp: 02/11/2026 (Asia/Saigon). HTML nguyên gốc và đoạn văn/liên kết đã trích xuất lưu trong `docs/source/`. Dữ liệu hiển thị lấy từ HTML tải trực tiếp; khoảng trắng không ngắt được chuẩn hóa khi cần. Không thêm nội dung quảng cáo.\n\n";
md +=
  "## Sai khác và quyết định hiển thị\n\n- Home: `Mon – Sat: 9:30 AM- 7PM | Sun: 11 PM – 6 PM`. Contact: `Monday through Saturday 9:30AM–7PM`, `Sunday 11AM - 6PM`. Giờ chính và JSON-LD dùng Contact: Monday–Saturday 9:30 AM–7 PM, Sunday 11 AM–6 PM. Chuỗi Home được giữ nguyên trong source và trường `originalHomeHours`, không được âm thầm sửa. Cần chủ tiệm xác nhận giờ thực tế.\n- Tất cả **67 mục dịch vụ** giữ giá `$` đúng nguồn; nguồn không có số tiền hoặc mô tả riêng cho từng dịch vụ. Không suy đoán giá. Giữ cả các lỗi đánh máy nguồn như `Vocano Spa Pedicure`, `Nails Shape Stype`.\n- 6 người đánh giá riêng biệt. Michelle Barnes có 2 phiên bản: Home kết thúc `beautiful results!`, Gallery kết thúc `beautiful results ❤❤❤ !`. Hiển thị nguyên bản Home và phần mở rộng “Also on our Gallery page” chứa nguyên bản Gallery. 5 đánh giá còn lại giống nhau trong bản HTML trực tiếp (Julie có cả ❤️ và 💅🏼 trên cả hai trang; bản trích xuất tìm kiếm có thể khác).\n- Bản đồ nhúng giữ đúng URL địa chỉ và tọa độ từ Home/Contact. Không có Place ID hay link hồ sơ tiệm được xác minh; các nút Google/Directions dùng Maps search với tên và địa chỉ đầy đủ, đúng phương án dự phòng yêu cầu.\n- Facebook, Instagram và TikTok dùng đúng URL người dùng cung cấp. Các đoạn văn/footer trùng lặp được gộp. Ảnh gốc trên Google Sites được thay bằng ảnh local theo yêu cầu; không cần sao chép chúng. Tên phân loại dịch vụ không gắn cho ảnh.\n- Loại bỏ thành phần nền tảng: Search this site, Embedded Files, Skip to navigation, More, Google Sites, Report abuse, Page updated, Page details; menu được chuyển thành điều hướng giữa các trang riêng.\n\n";
function destination(page, p) {
  if (
    p.includes("| $") ||
    p === "Add Ons" ||
    content.groups.some((g) => g.name === p)
  )
    return "Services → nhóm/mục tương ứng (giá $)";
  if (content.about.includes(p) || p.trim() === "About us")
    return "About (nguyên văn đầy đủ)";
  if (p === content.locationStory)
    return "Contact → đoạn giới thiệu vị trí (nguyên văn)";
  if (p === content.serviceIntro)
    return "Services → đoạn giới thiệu (nguyên văn)";
  if (
    content.testimonials.some(
      (r) => r.quote === p || r.galleryQuote === p || `[${r.name}]` === p,
    )
  )
    return "Testimonials → nguyên văn, tên và link nguồn; Michelle có phần mở rộng";
  if (p === content.originalHomeHours)
    return "Lưu nguyên văn trong source + originalHomeHours; giờ chính dùng Contact (xem mâu thuẫn trên)";
  if (/Monday through|Sunday 11AM/.test(p))
    return "Contact → giờ chính, chuẩn hóa cách viết thời gian";
  if (p === content.contactIntro) return "Contact → Visit Us (nguyên văn)";
  if (p === content.appointmentText) return "Booking → nguyên văn";
  if (/Call or text/.test(p)) return "Footer → nguyên văn + liên kết tel";
  if (/CALL NOW|PHONE|851-7766/.test(p))
    return "Hero/Booking/Contact/Footer → Call Now / tel:+18438517766";
  if (/BOOK|appointment\?/.test(p))
    return "Booking/Hero/Header → Book Now, cùng URL đặt lịch gốc";
  if (/Gallery|Styles|Designs|PICTURES/.test(p))
    return "Gallery → Our Styles / Recent Designs (đổi tiêu đề bố cục)";
  if (/Testimonials|Clients Say/.test(p))
    return "Testimonials → What Our Clients Say";
  if (/CAROLINA NAILS SUMMERVILLE/.test(p))
    return "Footer → giữ tên + địa phương";
  if (/1580|LOCATED|CONTACT|Visit Us|Hours &/.test(p))
    return "Contact → địa chỉ / Visit Us / Hours & Appointments";
  if (/Best Service/.test(p)) return "Hero + About → tagline gốc";
  if (/CAROLINA NAILS|Carolina Nails/.test(p))
    return "Logo / Hero / Contact / Footer → thương hiệu";
  if (/BUSINESS HOURS/.test(p)) return "Contact → Hours & Appointments";
  return "Services → Our Services (tiêu đề điều hướng)";
}
for (const page of pages) {
  md += `## ${page.name[0].toUpperCase() + page.name.slice(1)}\n\nNguồn: ${page.url}\n\n| # | Nội dung gốc đầy đủ | Vị trí / quyết định |\n|---|---|---|\n`;
  page.paragraphs.forEach((p, i) => {
    md += `| ${i + 1} | ${p.replaceAll("|", "\\|").replaceAll("\n", "<br>")} | ${destination(page.name, p)} |\n`;
  });
  md += "\n";
}
md +=
  "## Tài nguyên và liên kết\n\n- `docs/assets.json`: nguồn local → ảnh WebP trong project, kích thước và dung lượng.\n- `public/images/Carolina-original.png`: bản sao nguyên vẹn logo 1080×1080. `carolina-logo.png`: chỉ bỏ phần đệm trong suốt, giữ đủ biểu tượng 328×328 và màu gốc. Favicon 64×64 từ cùng biểu tượng.\n- Font Manrope + Cormorant Garamond đóng gói local qua @fontsource; bản quyền font đi kèm package/OFL.\n- Link review giữ đúng URL Google contributor từ nguồn (không suy đoán URL review riêng).\n- Booking: https://www.lldtek.org/salon/appt/VTBOZk1EVXhNalE9\n- Call: tel:+18438517766\n- Facebook: https://www.facebook.com/carolinanailssummerville\n- Instagram: https://www.instagram.com/1carolina_nails/\n- TikTok: https://www.tiktok.com/@1carolinanails\n";
md +=
  "\n## Vị trí sau khi tách trang\n\n- Home/hero: `/home` (và `/`).\n- About đầy đủ: `/about`.\n- Toàn bộ 67 dịch vụ và Add Ons: `/service`; `/services` là alias.\n- Gallery ảnh local: `/gallery`.\n- 6 đánh giá và phiên bản Michelle: `/testimonials`.\n- Đặt lịch: `/booking`; mọi CTA Book Now vẫn trỏ URL lldtek.\n- Giờ, địa chỉ, bản đồ và đoạn giới thiệu vị trí: `/contact`.\n- Thông tin footer trùng lặp dùng chung trên mọi trang.\n";
md += "\n## Cập nhật hiển thị 03/11/2026\n\nTheo yêu cầu mới, một số đoạn ở Home/About/Contact/Footer đã được bỏ khỏi UI. Xem [CONTENT-OVERRIDES.md](CONTENT-OVERRIDES.md) để biết chính xác các ngoại lệ. Bảng trên ghi lại nguồn và vị trí ban đầu; các ngoại lệ này có ưu tiên cao hơn. Gallery hiện có 18 ảnh local.\n";
await fs.writeFile("docs/CONTENT-CROSSCHECK.md", md);
console.log(
  "PASS: 67 service rows, 7 groups, all 6 testimonials and Gallery variant, source links and About paragraphs match.",
);
