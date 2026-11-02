import fs from "node:fs/promises";
const pages = JSON.parse(await fs.readFile("src/data/pages.json", "utf8"));
const template = await fs.readFile("index.html", "utf8");
const escape = (s) =>
  s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
for (const page of [
  ...pages,
  { ...pages.find((p) => p.path === "service"), path: "services" },
]) {
  await fs.mkdir(page.path, { recursive: true });
  const html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escape(page.title)}</title>`)
    .replace(
      /(<meta\s+name="description"\s+content=")[\s\S]*?("\s*\/?>)/,
      `$1${escape(page.description)}$2`,
    )
    .replace(
      /(<meta\s+property="og:title"\s+content=")[\s\S]*?("\s*\/?>)/,
      `$1${escape(page.title)}$2`,
    )
    .replace(
      /(<meta\s+property="og:description"\s+content=")[\s\S]*?("\s*\/?>)/,
      `$1${escape(page.description)}$2`,
    );
  await fs.writeFile(`${page.path}/index.html`, html);
}
console.log("Generated 7 independent HTML page entries + /services alias.");
