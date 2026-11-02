import fs from "node:fs/promises";
import path from "node:path";
import { load } from "cheerio";
import sharp from "sharp";
await fs.mkdir("docs/source", { recursive: true });
await fs.mkdir("work", { recursive: true });
for (const page of ["home", "services", "booking", "gallery", "contact"]) {
  const url = `https://sites.google.com/view/carolinanail/${page}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url}: ${response.status}`);
  const html = await response.text();
  await fs.writeFile(`docs/source/${page}.html`, html);
  const $ = load(html);
  const content = $("body");
  const paragraphs = content
    .find("h1,h2,h3,p")
    .map((_, e) => $(e).text())
    .get()
    .filter((x) => x.trim());
  const links = content
    .find("a[href]")
    .map((_, e) => ({ text: $(e).text(), href: $(e).attr("href") }))
    .get();
  const iframes = content
    .find("iframe")
    .map((_, e) => $(e).attr("src"))
    .get();
  await fs.writeFile(
    `docs/source/${page}.json`,
    JSON.stringify(
      { url, retrieved: "2026-11-02", paragraphs, links, iframes },
      null,
      2,
    ),
  );
  console.log(page, JSON.stringify({ paragraphs, links, iframes }));
}
const root = "C:/dongnnp/study-work/TMS/Hinh Web/Hinh Web";
const files = (await fs.readdir(root)).filter((f) =>
  /\.(jpe?g|png|webp)$/i.test(f),
);
await fs.writeFile("work/image-index.json", JSON.stringify(files, null, 2));
const cells = await Promise.all(
  files.map(async (f, i) => {
    const thumb = await sharp(path.join(root, f))
      .rotate()
      .resize(150, 125, { fit: "contain", background: "#eeeeee" })
      .png()
      .toBuffer();
    const label = Buffer.from(
      `<svg width="160" height="30"><rect width="160" height="30" fill="white"/><text x="5" y="19" font-size="12">${i}: ${f.replaceAll("&", "&amp;")}</text></svg>`,
    );
    return [
      { input: thumb, left: (i % 8) * 160 + 5, top: Math.floor(i / 8) * 160 },
      { input: label, left: (i % 8) * 160, top: Math.floor(i / 8) * 160 + 125 },
    ];
  }),
);
await sharp({
  create: {
    width: 1280,
    height: Math.ceil(files.length / 8) * 160,
    channels: 3,
    background: "#dddddd",
  },
})
  .composite(cells.flat())
  .jpeg()
  .toFile("work/contact-sheet.jpg");
