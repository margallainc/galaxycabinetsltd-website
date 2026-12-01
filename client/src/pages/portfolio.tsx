import { useMemo, useState } from "react";
import { SiteLayout } from "@/components/site-layout";

import imgBar from "@/assets/images/bar.webp";
import imgClosets from "@/assets/images/closets.webp";
import imgIsland from "@/assets/images/countertop_island.webp";
import imgCountertops from "@/assets/images/countertops.webp";
import imgFamilyRoom from "@/assets/images/family_roon.webp";
import imgMediaWall from "@/assets/images/galaxy-hero-kitchen.webp";
import imgKitchenCabinets from "@/assets/images/kitchen_cabinets.webp";

const FILTERS = [
  "All Projects",
  "Kitchen Renovations",
  "Cabinet Refreshes",
  "Countertops",
  "Custom Closets",
  "TV Consoles",
] as const;
type Filter = (typeof FILTERS)[number];

type Item = { id: string; title: string; category: Exclude<Filter, "All Projects">; image: string; tall?: boolean };

// Existing site photos plus placeholders (reused images) until final project photos are supplied.
const ITEMS: Item[] = [
  { id: "k1", title: "Shaker kitchen with stainless appliances", category: "Kitchen Renovations", image: imgKitchenCabinets },
  { id: "k2", title: "Open shelving kitchen with marble island", category: "Kitchen Renovations", image: imgCountertops },
  { id: "c1", title: "Slat-wall bar cabinetry", category: "Cabinet Refreshes", image: imgBar },
  { id: "t1", title: "Marble waterfall countertop", category: "Countertops", image: imgIsland },
  { id: "cl1", title: "Built-in closet doors", category: "Custom Closets", image: imgClosets },
  { id: "tv1", title: "Slat-wall media wall with fireplace", category: "TV Consoles", image: imgMediaWall },
  { id: "tv2", title: "Slat-wall media console", category: "TV Consoles", image: imgFamilyRoom },
];

export default function PortfolioPage() {
  const [filter, setFilter] = useState<Filter>(() => {
    const c = typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("category") : null;
    return (FILTERS as readonly string[]).includes(c ?? "") ? (c as Filter) : "All Projects";
  });
  const items = useMemo(
    () => (filter === "All Projects" ? ITEMS : ITEMS.filter((i) => i.category === filter)),
    [filter],
  );

  return (
    <SiteLayout testId="page-portfolio">
      <section
        className="border-b border-white/10 bg-black bg-cover bg-center"
        style={{ backgroundImage: "url(/marble-gold.svg)" }}
        data-testid="section-portfolio-hero"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-20">
          <h1 className="gx-heading text-4xl font-bold sm:text-5xl" data-testid="text-portfolio-title">
            Our <span className="text-[var(--gx-gold)]">Portfolio</span>
          </h1>
          <div className="my-5 h-px w-16 bg-[var(--gx-gold)]" />
          <p className="max-w-lg text-white/85">
            Quality craftsmanship. Beautiful results.
            <br />
            Explore a selection of our recent projects in Calgary, AB.
          </p>
        </div>
      </section>

      <main className="bg-[#f6f3ec] text-black">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-8">
          <div className="flex flex-wrap items-center gap-2" data-testid="section-filters">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                data-testid={`button-filter-${f}`}
                className={`rounded-sm px-4 py-2.5 text-xs font-semibold uppercase tracking-wide ${
                  filter === f ? "gx-gold-btn" : "text-black hover:text-[#b8860b]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-12" data-testid="grid-portfolio">
            {items.map((i, idx) => {
              const all = filter === "All Projects";
              const spans = ["lg:col-span-3", "lg:col-span-5", "lg:col-span-4", "lg:col-span-3", "lg:col-span-3", "lg:col-span-3", "lg:col-span-3"];
              const span = all ? spans[idx] ?? "lg:col-span-4" : "lg:col-span-4";
              const height = all && idx >= 3 ? "h-56" : "h-64 lg:h-72";
              return (
                <figure key={i.id} className={`group relative overflow-hidden rounded-sm bg-black ${span}`} data-testid={`card-project-${i.id}`}>
                  <img src={i.image} alt={i.title} loading="lazy" className={`${height} w-full object-cover transition group-hover:scale-105`} />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-4 text-sm text-white">
                    <div className="font-semibold">{i.title}</div>
                    <div className="text-xs text-[var(--gx-gold)]">{i.category}</div>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </main>
    </SiteLayout>
  );
}
