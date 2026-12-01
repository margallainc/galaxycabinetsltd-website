import type { Plugin } from "vite";
import fs from "fs";
import path from "path";
import { PAGES, SITE_URL } from "./client/src/lib/seo";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// Writes dist/public/<route>/index.html with route-specific title, description, canonical and
// social tags. The app is a client-rendered SPA, so this gives non-JS crawlers correct metadata.
export function routeHtmlPlugin(): Plugin {
  let outDir = "dist/public";
  return {
    name: "route-html",
    apply: "build",
    configResolved(cfg) {
      outDir = path.resolve(cfg.root, cfg.build.outDir);
    },
    closeBundle() {
      const src = path.join(outDir, "index.html");
      if (!fs.existsSync(src)) return;
      const base = fs.readFileSync(src, "utf-8");
      for (const p of PAGES) {
        if (p.path === "/") continue;
        const url = SITE_URL + p.path + "/";
        let html = base
          .replace(/<title>.*?<\/title>/, `<title>${esc(p.title)}</title>`)
          .replace(/(<meta name="description"\s+content=")[^"]*(")/, `$1${esc(p.description)}$2`)
          .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
          .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
          .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(p.title)}$2`)
          .replace(/(<meta property="og:description"\s+content=")[^"]*(")/, `$1${esc(p.description)}$2`)
          .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(p.title)}$2`)
          .replace(/(<meta name="twitter:description"\s+content=")[^"]*(")/, `$1${esc(p.description)}$2`);
        const dir = path.join(outDir, p.path);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, "index.html"), html);
      }
    },
  };
}
