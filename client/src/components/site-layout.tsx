import { Link, useLocation } from "wouter";
import { Menu, Phone, X } from "lucide-react";
import { useLayoutEffect, useState } from "react";
import { useSeo } from "@/lib/seo";

export const PHONE_DISPLAY = "+1 (587) 703-1010";
export const PHONE_HREF = "tel:+15877031010";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
] as const;

export function GoldButton({
  href,
  children,
  className = "",
  testId,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  testId?: string;
}) {
  const external = href.startsWith("tel:") || href.startsWith("mailto:");
  const cls = `gx-gold-btn inline-flex items-center justify-center gap-2 rounded-sm px-5 py-3 text-sm uppercase ${className}`;
  return external ? (
    <a href={href} className={cls} data-testid={testId}>
      {children}
    </a>
  ) : (
    <Link href={href} className={cls} data-testid={testId}>
      {children}
    </Link>
  );
}

export function SiteHeader() {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);
  return (
    <header className="relative z-20 bg-black" data-testid="site-header">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-8">
        <Link href="/" className="flex items-center gap-3" data-testid="link-brand">
          <img
            src="/logo-128.webp"
            width={48}
            height={48}
            alt="Galaxy Cabinets Ltd. logo"
            className="h-12 w-12 rounded-full object-cover"
            style={{ objectPosition: "center" }}
            data-testid="img-logo"
          />
          <span className="leading-none">
            <span className="gx-heading block text-2xl font-semibold tracking-wide text-[var(--gx-gold)]">
              GALAXY
            </span>
            <span className="block text-[10px] tracking-[0.25em] text-white">CABINETS LTD.</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" data-testid="nav-main">
          {NAV.map((n) => {
            const active = location === n.href;
            return (
              <Link
                key={n.href}
                href={n.href}
                data-testid={`link-nav-${n.label.toLowerCase()}`}
                className={`border-b-2 py-1 text-sm font-medium uppercase tracking-wide ${
                  active
                    ? "border-[var(--gx-gold)] text-[var(--gx-gold)]"
                    : "border-transparent text-white hover:text-[var(--gx-gold)]"
                }`}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <GoldButton href={PHONE_HREF} className="max-sm:!hidden" testId="button-header-phone">
            <Phone className="h-4 w-4" />
            {PHONE_DISPLAY}
          </GoldButton>
          <button
            aria-label="Menu"
            className="rounded-sm border border-white/20 p-2 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            data-testid="button-menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-white/10 px-4 pb-4 lg:hidden">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-sm uppercase tracking-wide text-white"
            >
              {n.label}
            </Link>
          ))}
          <a href={PHONE_HREF} className="block py-3 text-sm text-[var(--gx-gold)]">
            {PHONE_DISPLAY}
          </a>
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-black" data-testid="site-footer">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-8 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>© {new Date().getFullYear()} Galaxy Cabinets Ltd. Calgary, AB.</div>
        <div className="flex gap-5">
          <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
          <Link href="/terms-of-service" className="hover:text-white">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}

export function SiteLayout({ children, testId }: { children: React.ReactNode; testId: string }) {
  const [location] = useLocation();
  useSeo(location);
  // Client-side navigation keeps the previous scroll offset (the html element uses smooth scrolling),
  // so a link tapped far down the home page opened the next page part way down. Start each page at the top.
  useLayoutEffect(() => {
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    // Portfolio opened from a home category link: bring the filter bar and first results into view.
    const hasCategory = new URLSearchParams(window.location.search).has("category");
    if (hasCategory && location.replace(/\/+$/, "") === "/portfolio") {
      const bar = document.querySelector('[data-testid="section-filters"]');
      if (bar) {
        const top = bar.getBoundingClientRect().top + window.scrollY - 16;
        window.scrollTo({ top: Math.max(0, top), left: 0, behavior: "smooth" });
      }
    }
  }, [location]);
  return (
    <div className="gx min-h-dvh" data-testid={testId}>
      <SiteHeader />
      {children}
      <SiteFooter />
    </div>
  );
}
