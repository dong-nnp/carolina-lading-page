import fs from "node:fs/promises";
import sharp from "sharp";
await fs.mkdir("src/data", { recursive: true });
await fs.mkdir("public/images", { recursive: true });
const read = async (p) =>
  JSON.parse(await fs.readFile(`docs/source/${p}.json`, "utf8"));
const [home, services, gallery, contact] = await Promise.all(
  ["home", "services", "gallery", "contact"].map(read),
);
const headings = [
  "MANICURE",
  "GEL EXTENSIONS",
  "ARTIFICIAL NAILS",
  "PEDICURE",
  "KID SERVICES",
  "WAXING SERVICES",
  "ADDITIONAL SERVICES",
];
const groups = [];
let current;
for (const p of services.paragraphs) {
  if (headings.includes(p)) {
    current = { name: p, items: [] };
    groups.push(current);
  } else if (current && p === "Add Ons") current.items.push({ heading: p });
  else if (current && p.includes("| $"))
    current.items.push({ name: p.split("|")[0].trim(), price: "$" });
}
const testimonials = [];
for (let i = 0; i < home.paragraphs.length; i++) {
  const p = home.paragraphs[i];
  if (!/^\[.*\]$/.test(p)) continue;
  const name = p.slice(1, -1);
  const index = gallery.paragraphs.indexOf(p);
  const quote = home.paragraphs[i - 1];
  const galleryQuote = gallery.paragraphs[index - 1];
  testimonials.push({
    name,
    quote,
    href: home.links.find((l) => l.text === name).href,
    ...(quote !== galleryQuote ? { galleryQuote } : {}),
  });
}
const about = home.paragraphs.slice(10, 14);
const content = {
  tagline: home.paragraphs[1].trim(),
  about,
  locationStory: home.paragraphs.find((p) =>
    p.startsWith("Located in the hub"),
  ),
  serviceIntro: services.paragraphs[2],
  groups,
  testimonials,
  contactIntro: contact.paragraphs.find((p) => p.startsWith("We are located")),
  appointmentText: contact.paragraphs[3],
  originalHomeHours: home.paragraphs.find((p) => p.startsWith("Mon – Sat:")),
  mapEmbed: home.iframes[0],
};
await fs.writeFile("src/data/content.json", JSON.stringify(content, null, 2));
const selected = [
  ["hero", "Z web 1 (5).jpg", 2400],
  ["about", "nail 170424 (24).jpg", 1000],
  ["gallery-1", "nail 170424 (3).jpg", 1000],
  ["gallery-2", "nail 18112025 (11).jpg", 1000],
  ["gallery-3", "nail 170424 (25).jpg", 1000],
  ["gallery-4", "nail 17042024 (39).jpg", 1000],
  ["gallery-5", "nail 170424 (7).jpg", 1000],
  ["gallery-6", "warrp (40).jpg", 1000],
  ["gallery-7", "nail 170424 (28).jpg", 1000],
  ["gallery-8", "nail 18112025 (6).jpg", 1000],
  ["gallery-9", "nail 18112025 (1).jpg", 1000],
  ["gallery-10", "nail 18112025 (10).jpg", 1000],
  ["gallery-11", "nail 18112025 (12).jpg", 1000],
  ["gallery-12", "nail 18112025 (3).jpg", 1000],
  ["gallery-13", "nail 18112025 (4).jpg", 1000],
  ["gallery-14", "nail 18112025 (9).jpg", 1000],
  ["gallery-15", "warrp (12).jpg", 1000],
  ["gallery-16", "warrp (20).jpg", 1000],
  ["gallery-17", "warrp (47).jpg", 1000],
  ["gallery-18", "warrp (48).jpg", 1000],
];
const manifest = [];
for (const [name, source, width] of selected) {
  const image = sharp(
    `C:/dongnnp/study-work/TMS/Hinh Web/Hinh Web/${source}`,
  ).rotate();
  const info = await image
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 85 })
    .toFile(`public/images/${name}.webp`);
  manifest.push({ file: `/images/${name}.webp`, source, ...info });
  if (name === "hero")
    await sharp(`public/images/${name}.webp`)
      .resize({ width: 800 })
      .webp({ quality: 85 })
      .toFile("public/images/hero-small.webp");
}
await fs.copyFile(
  "C:/dongnnp/study-work/TMS/Logo icon/Logo icon/Carolina.png",
  "public/images/Carolina-original.png",
);
await sharp("public/images/Carolina-original.png")
  .trim()
  .png()
  .toFile("public/images/carolina-logo.png");
await sharp("public/images/carolina-logo.png")
  .resize(64, 64)
  .png()
  .toFile("public/favicon.png");
await fs.writeFile("docs/assets.json", JSON.stringify(manifest, null, 2));
console.log({
  services: groups.reduce(
    (n, g) => n + g.items.filter((x) => x.name).length,
    0,
  ),
  testimonials: testimonials.length,
  variants: testimonials.filter((x) => x.galleryQuote).map((x) => x.name),
  assets: manifest.length,
});
