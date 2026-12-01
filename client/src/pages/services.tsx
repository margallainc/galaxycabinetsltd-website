import { ArrowRight, Archive, Bath, Layers, LayoutGrid, Phone, Shirt, Tv } from "lucide-react";
import { GoldButton, PHONE_DISPLAY, PHONE_HREF, SiteLayout } from "@/components/site-layout";
import imgKitchen from "@/assets/images/kitchen_cabinets.webp";
import imgClosets from "@/assets/images/closets.webp";
import imgConsole from "@/assets/images/galaxy-hero-kitchen.webp";
import imgCounter from "@/assets/images/countertop_island.webp";
import imgBar from "@/assets/images/bar.webp";

const SERVICES = [
  { title: "Kitchen Cabinets", icon: LayoutGrid, image: imgKitchen, desc: "Custom kitchen cabinets designed for style, function, and everyday living.", bullets: ["Custom design", "Quality materials", "Expert installation"] },
  { title: "Bathroom Vanities", icon: Bath, image: null, desc: "Beautiful, durable vanities that elevate your bathroom's look and storage.", bullets: ["Modern styles", "Durable finishes", "Perfect fit"] },
  { title: "Closet Organizers", icon: Shirt, image: imgClosets, desc: "Smart storage solutions that maximize space and bring organization to your home.", bullets: ["Custom layouts", "Shelving & drawers", "Premium hardware"] },
  { title: "Custom Cabinetry", icon: Archive, image: imgBar, desc: "Bespoke cabinetry for any space, built to match your needs and style.", bullets: ["Built-in units", "Wall systems", "Specialty spaces"] },
  { title: "Countertops", icon: Layers, image: imgCounter, desc: "Quartz, granite, and laminate countertops with precise templating and seamless fit.", bullets: ["Quartz & granite", "Precise install", "Backsplash-ready"] },
  { title: "TV Console Builds", icon: Tv, image: imgConsole, desc: "Custom TV consoles and media units that combine storage with style.", bullets: ["Modern designs", "Custom sizes", "Clean finish"] },
] as const;

export default function ServicesPage() {
  return (
    <SiteLayout testId="page-services">
      <main className="bg-[#f6f3ec] text-black">
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-8">
          <h1 className="gx-heading text-3xl font-bold sm:text-4xl" data-testid="text-services-title">
            Calgary Cabinet &amp; Renovation <span className="text-[#b8860b]">Services</span>
          </h1>
          <p className="mt-3 max-w-2xl text-black/75">
            Six core services, one standard: clean work, durable materials, and a result that feels
            intentional. Proudly serving Calgary homeowners.
          </p>
          <div className="mt-8 grid gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-6">
            {SERVICES.map((s) => (
              <article
                key={s.title}
                className="relative overflow-hidden rounded-sm border border-black/10 bg-white shadow-sm"
                data-testid={`card-service-${s.title}`}
              >
                {s.image ? (
                  <img src={s.image} alt={s.title} className="h-36 w-full object-cover" loading="lazy" />
                ) : (
                  <div className="grid h-36 w-full place-items-center bg-neutral-900 text-xs uppercase tracking-widest text-[var(--gx-gold)]" data-testid="placeholder-vanity">
                    Photo coming soon
                  </div>
                )}
                <div className="absolute left-1/2 top-[6.75rem] grid h-14 w-14 -translate-x-1/2 place-items-center rounded-full border-2 border-[var(--gx-gold)] bg-black text-[var(--gx-gold)]">
                  <s.icon className="h-6 w-6" strokeWidth={1.5} />
                </div>
                <div className="px-4 pb-6 pt-10 text-center">
                  <h2 className="text-base font-semibold">{s.title}</h2>
                  <p className="mt-2 text-xs leading-relaxed text-black/70">{s.desc}</p>
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-left text-xs text-black/80">
                    {s.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
      <section className="bg-black" data-testid="section-cta">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-8 md:flex-row md:items-center">
          <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-[var(--gx-gold)] text-black">
            <Phone className="h-7 w-7" />
          </div>
          <div className="md:flex-1">
            <h2 className="gx-heading text-2xl font-semibold" data-testid="text-cta-title">
              Ready to upgrade your kitchen or closets?
            </h2>
            <p className="mt-2 max-w-xl text-sm text-white/70">
              Tell us what you're building. We'll respond with next steps and a clear path from idea to
              finish, serving homeowners across Calgary, AB.
            </p>
          </div>
          <GoldButton href="/contact" testId="button-services-contact">
            Contact us <ArrowRight className="h-4 w-4" />
          </GoldButton>
          <div className="text-sm text-white/70 md:border-l md:border-white/20 md:pl-6">
            <div className="font-semibold text-white">Quick contact</div>
            <div className="mt-1 max-w-[16rem]">Prefer a quick call? We're happy to talk through your project.</div>
            <a href={PHONE_HREF} className="mt-1 inline-block text-lg text-[var(--gx-gold)]">
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
