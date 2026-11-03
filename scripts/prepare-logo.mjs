import sharp from "sharp";
import fs from "node:fs/promises";

const source = "public/images/carolina-logo-transparent.png";
const metadata = await sharp(source).metadata();
const web = await sharp(source)
  .rotate()
  .resize({ width: 256, height: 256, fit: "inside", withoutEnlargement: true })
  .webp({ quality: 95 })
  .toFile("public/images/carolina-logo-transparent.webp");
await sharp(source)
  .rotate()
  .resize(64, 64, {
    fit: "contain",
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  })
  .png()
  .toFile("public/favicon-carolina-transparent.png");
await fs.writeFile(
  "docs/logo-assets.json",
  JSON.stringify(
    {
      source:
        "User-provided carolina-logo.jpg; exterior background extracted with ImageGen (04/11/2026)",
      transparentMaster: {
        file: "/images/carolina-logo-transparent.png",
        width: metadata.width,
        height: metadata.height,
      },
      original: "/images/carolina-logo-original.jpg",
      header: { file: "/images/carolina-logo-transparent.webp", ...web },
      favicon: "/favicon-carolina-transparent.png",
      processing:
        "Transparent exterior, retain gold emblem and black circular interior. Web/favicons resized preserving alpha and aspect ratio.",
    },
    null,
    2,
  ),
);
