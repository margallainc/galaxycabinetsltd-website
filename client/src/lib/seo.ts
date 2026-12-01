import { useEffect } from "react";

export const SITE_URL = "https://galaxycabinetsltd.com";
export const SITE_NAME = "Galaxy Cabinets Ltd.";

export type PageSeo = { path: string; title: string; description: string; noindex?: boolean };

// Single source of truth. The build step (vite-plugin-route-html.ts) reads the same list
// to write route-specific HTML, so crawlers that do not run JavaScript still see the right tags.
export const PAGES: PageSeo[] = [
  {
    path: "/",
    title: "Kitchen Cabinet Renovations Calgary | Galaxy Cabinets Ltd.",
    description:
      "Calgary kitchen cabinet renovations, quartz and granite countertops, custom closets and TV console builds. Clean installs and clear quotes. Call +1 (587) 703-1010.",
  },
  {
    path: "/portfolio",
    title: "Cabinet & Countertop Portfolio Calgary | Galaxy Cabinets Ltd.",
    description:
      "Browse recent kitchen, cabinet, countertop, closet and TV console projects by Galaxy Cabinets Ltd. in Calgary, AB.",
  },
  {
    path: "/services",
    title: "Cabinet & Renovation Services Calgary | Galaxy Cabinets Ltd.",
    description:
      "Kitchen cabinets, bathroom vanities, closet organizers, custom cabinetry, countertops and TV console builds for Calgary homeowners.",
  },
  {
    path: "/quote",
    title: "Request a Cabinet Quote in Calgary | Galaxy Cabinets Ltd.",
    description:
      "Call or email Waqas Ali at Galaxy Cabinets Ltd. for a clear, no-obligation quote on kitchen cabinets, closets, countertops and TV consoles in Calgary, AB.",
  },
  {
    path: "/contact",
    title: "Contact Galaxy Cabinets Ltd. | Calgary, AB",
    description:
      "Call +1 (587) 703-1010 or email info@galaxycabinetsltd.com. Open Monday to Saturday, 8 AM to 5 PM. Serving Calgary, AB and surrounding areas.",
  },
  {
    path: "/privacy-policy",
    title: "Privacy Policy | Galaxy Cabinets Ltd.",
    description: "How Galaxy Cabinets Ltd. handles information collected through this website.",
  },
  {
    path: "/terms-of-service",
    title: "Terms of Service | Galaxy Cabinets Ltd.",
    description: "Terms of use for the Galaxy Cabinets Ltd. website.",
  },
];

function setMeta(selector: string, attr: string, value: string) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

export function useSeo(path: string, opts?: { title?: string; noindex?: boolean }) {
  useEffect(() => {
    const page = PAGES.find((p) => p.path === path);
    const title = opts?.title ?? page?.title ?? SITE_NAME;
    const description = page?.description;
    // The static host 308-redirects /route to /route/, so canonical URLs use the trailing slash.
    const url = SITE_URL + (path === "/" ? "/" : path + "/");
    document.title = title;
    if (description) {
      setMeta('meta[name="description"]', "content", description);
      setMeta('meta[property="og:description"]', "content", description);
      setMeta('meta[name="twitter:description"]', "content", description);
    }
    setMeta('link[rel="canonical"]', "href", url);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="robots"]', "content", opts?.noindex ? "noindex, follow" : "index, follow");
  }, [path, opts?.title, opts?.noindex]);
}
