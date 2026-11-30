import { useMemo, useState } from "react";
import { SiteLayout } from "@/components/site-layout";

import imgBar from "@/assets/images/bar.png";
import imgClosets from "@/assets/images/closets.png";
import imgConsole from "@/assets/images/console.png";
import imgCountertops from "@/assets/images/countertops.png";
import imgFamilyRoom from "@/assets/images/family_roon.png";
import imgKitchenCabinets from "@/assets/images/kitchen_cabinets.png";
import imgHero from "@/assets/images/galaxy-hero-kitchen.png";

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
  { id: "k1", title: "Two-tone kitchen with waterfall island", category: "Kitchen Renovations", image: imgCountertops },
  { id: "k2", title: "Warm shaker kitchen refresh", category: "Kitchen Renovations", image: imgKitchenCabinets },
  { id: "k3", title: "Custom kitchen cabinetry", category: "Kitchen Renovations", image: imgHero },
  { id: "c1", title: "Cabinet refresh", category: "Cabinet Refreshes", image: imgKitchenCabinets },
  { id: "t1", title: "Quartz countertop install", category: "Countertops", image: imgCountertops },
  { id: "cl1", title: "Custom closet doors", category: "Custom Closets", image: imgClosets },
  { id: "tv1", title: "Feature wall TV console", category: "TV Consoles", image: imgConsole },
  { id: "tv2", title: "Slat-wall media unit", category: "TV Consoles", image: imgFamilyRoom },
  { id: "b1", title: "Bar and cabinet run", category: "Cabinet Refreshes", image: imgBar },
];

export default function PortfolioPage() {
  const [filter, setFilter] = useState<Filter>("All Projects");
  const items = useMemo(
    () => (filter === "All Projects" ? ITEMS : ITEMS.filter((i) => i.category === filter)),
    [filter],
  );

  return (
    <SiteLayout testId="page-portfolio">
      <section
        className="border-b border-white/10 bg-[radial-gradient(ellipse_at_80%_30%,rgba(212,160,36,0.25),transparent_55%)]"
        data-testid="section-portfolio-hero"
      >
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-8">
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
                className={`rounded-md px-4 py-2.5 text-xs font-semibold uppercase tracking-wide ${
                  filter === f ? "gx-gold-btn" : "text-black hover:text-[#b8860b]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-testid="grid-portfolio">
            {items.map((i) => (
              <figure
                key={i.id}
                className="group relative overflow-hidden rounded-lg bg-black"
                data-testid={`card-project-${i.id}`}
              >
                <img src={i.image} alt={i.title} loading="lazy" className="h-64 w-full object-cover transition group-hover:scale-105" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-4 text-sm text-white">
                  <div className="font-semibold">{i.title}</div>
                  <div className="text-xs text-[var(--gx-gold)]">{i.category}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </main>
    </SiteLayout>
  );
}
