import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
const pagePaths = new Set([
  "home",
  "about",
  "service",
  "services",
  "gallery",
  "testimonials",
  "booking",
  "contact",
]);
const cleanPageUrls: Plugin = {
  name: "clean-page-urls",
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      const [pathname, query] = (req.url || "/").split("?");
      const page = pathname.replace(/^\/+|\/+$/g, "");
      if (pagePaths.has(page))
        req.url = `/${page}/index.html${query ? `?${query}` : ""}`;
      next();
    });
  },
  configurePreviewServer(server) {
    server.middlewares.use((req, _res, next) => {
      const [pathname, query] = (req.url || "/").split("?");
      const page = pathname.replace(/^\/+|\/+$/g, "");
      if (pagePaths.has(page))
        req.url = `/${page}/index.html${query ? `?${query}` : ""}`;
      next();
    });
  },
};
export default defineConfig({
  plugins: [react(), cleanPageUrls],
  optimizeDeps: { entries: ["index.html"] },
  build: {
    rollupOptions: {
      input: [
        "index.html",
        "home/index.html",
        "about/index.html",
        "service/index.html",
        "services/index.html",
        "gallery/index.html",
        "testimonials/index.html",
        "booking/index.html",
        "contact/index.html",
      ],
    },
  },
});
