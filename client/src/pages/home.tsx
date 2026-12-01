import { ArrowRight, Phone, Hammer, Ruler, Wrench, ShieldCheck, ClipboardList } from "lucide-react";
import { Link } from "wouter";
import heroImage from "@/assets/images/kitchen_cabinets.webp";
import { GoldButton, PHONE_DISPLAY, PHONE_HREF, SiteLayout } from "@/components/site-layout";

const FACTS = [
  { icon: Hammer, label: "Project types", value: "Kitchens • Closets • Tops" },
  { icon: Ruler, label: "Focus", value: "Craftsmanship & clean lines" },
  { icon: Wrench, label: "Service", value: "Clear quotes, tight timelines" },
  { icon: ShieldCheck, label: "Trusted", value: "Trusted by homeowners for tidy, on-time work" },
] as const;

export default function HomePage() {
  return (
    <SiteLayout testId="page-home">
      <main>
        <section className="relative overflow-hidden" data-testid="section-hero">
          <div className="mx-auto grid max-w-7xl lg:grid-cols-12">
            <div className="relative z-10 px-4 py-12 sm:px-8 lg:col-span-6 lg:py-20">
              <h1 className="gx-heading text-4xl font-bold leading-tight sm:text-5xl" data-testid="text-hero-title">
                Kitchen Cabinet
                <br />
                Renovations in
                <br />
                <span className="text-[var(--gx-gold)]">Calgary, AB</span>
              </h1>
              <p className="mt-6 text-lg font-medium" data-testid="text-hero-tagline">
                Renovations that feel custom, because they are.
              </p>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/80" data-testid="text-hero-subtitle">
                Calgary homeowners trust Galaxy Cabinets Ltd. for clean installs and thoughtful
                craftsmanship. We specialize in kitchen cabinet renovations, quartz and granite countertops,
                custom closets, and TV console builds, right here in Calgary, AB.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <GoldButton href="/contact" testId="button-hero-quote">
                  Request a quote <ArrowRight className="h-4 w-4" />
                </GoldButton>
                <Link
                  href="/portfolio"
                  data-testid="button-hero-portfolio"
                  className="inline-flex items-center gap-2 rounded-sm border border-white/40 px-5 py-3 text-sm uppercase hover:border-[var(--gx-gold)] hover:text-[var(--gx-gold)]"
                >
                  Explore portfolio <ArrowRight className="h-4 w-4 text-[var(--gx-gold)]" />
                </Link>
              </div>
              <a
                href={PHONE_HREF}
                className="mt-6 inline-flex items-center gap-2 text-[var(--gx-gold)]"
                data-testid="link-hero-phone"
              >
                <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
              </a>
            </div>
            <div className="gx-clip-hero-gold relative min-h-[320px] bg-[var(--gx-gold)] lg:col-span-6 lg:min-h-[560px]">
              <div className="gx-clip-hero absolute inset-y-0 left-[5px] right-0">
                <img
                  src={heroImage}
                  alt="Kitchen with custom cabinetry and quartz countertops"
                  className="h-full w-full object-cover"
                  fetchPriority="high"
                  width={1200}
                  height={900}
                  data-testid="img-hero"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#f6f3ec] text-black" data-testid="section-facts">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
            {FACTS.map((f) => (
              <div key={f.label} className="flex items-start gap-4">
                <f.icon className="h-9 w-9 shrink-0 text-[#b8860b]" strokeWidth={1.4} />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wide">{f.label}</div>
                  <div className="mt-1 text-sm text-black/70">{f.value}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-[#0f0f0f]" data-testid="section-services-links">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-8">
            <h2 className="gx-heading text-2xl font-semibold sm:text-3xl">
              Cabinet and renovation services in <span className="text-[var(--gx-gold)]">Calgary</span>
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {([
                ["Kitchen Cabinets", "/portfolio/?category=Kitchen%20Renovations"],
                ["Bathroom Vanities", "/services"],
                ["Closet Organizers", "/portfolio/?category=Custom%20Closets"],
                ["Custom Cabinetry", "/portfolio/?category=Cabinet%20Refreshes"],
                ["Countertops", "/portfolio/?category=Countertops"],
                ["TV Console Builds", "/portfolio/?category=TV%20Consoles"],
              ] as const).map(([n, to]) => (
                <li key={n}>
                  <Link href={to} className="flex items-center justify-between rounded-sm border border-white/15 px-4 py-3 text-sm hover:border-[var(--gx-gold)] hover:text-[var(--gx-gold)]">
                    {n} <ArrowRight className="h-4 w-4" />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-white/70">
              See recent work in our <Link href="/portfolio" className="text-[var(--gx-gold)] underline">portfolio</Link> or{" "}
              <Link href="/contact" className="text-[var(--gx-gold)] underline">request a quote</Link>.
            </p>
          </div>
        </section>

        <section className="bg-black" data-testid="section-scope">
          <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-6 sm:px-8">
            <ClipboardList className="h-9 w-9 shrink-0 text-[var(--gx-gold)]" strokeWidth={1.4} />
            <div className="text-xs font-bold uppercase tracking-wide text-white">Typical scope</div>
            <div className="text-sm text-white/80" data-testid="text-hero-scope">
              Cabinet updates, counters, trim details, clean finish work
            </div>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}
