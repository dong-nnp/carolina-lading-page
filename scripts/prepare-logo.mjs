import sharp from "sharp";
import fs from "node:fs/promises";

const source = "public/images/carolina-logo-original.jpg";
const metadata = await sharp(source).metadata();
const web = await sharp(source)
  .rotate()
  .resize({ width: 256, height: 256, fit: "inside", withoutEnlargement: true })
  .webp({ quality: 95 })
  .toFile("public/images/carolina-logo-gold.webp");
await sharp(source)
  .rotate()
  .resize(64, 64, { fit: "contain", background: "#000000" })
  .png()
  .toFile("public/favicon-carolina.png");
await fs.writeFile(
  "docs/logo-assets.json",
  JSON.stringify(
    {
      source: "User-provided carolina-logo.jpg (04/11/2026)",
      original: {
        file: "/images/carolina-logo-original.jpg",
        width: metadata.width,
        height: metadata.height,
      },
      header: { file: "/images/carolina-logo-gold.webp", ...web },
      favicon: "/favicon-carolina.png",
      processing:
        "Resize only; preserve full image, aspect ratio and original colors.",
    },
    null,
    2,
  ),
);
