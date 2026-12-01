import { Phone, Mail } from "lucide-react";
import { SiteLayout, PHONE_DISPLAY, PHONE_HREF } from "@/components/site-layout";
import { ContactDetails, CONTACT_PERSON, INQUIRY_EMAIL } from "@/components/contact-details";
import heroImage from "@/assets/images/countertops.webp";

export default function QuotePage() {
  return (
    <SiteLayout testId="page-quote">
      <main className="grid lg:grid-cols-12">
        <section className="relative overflow-hidden lg:col-span-6" data-testid="section-quote-info">
          <img src={heroImage} alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/40" />
          <div className="relative px-4 py-12 sm:px-10 lg:py-20">
            <h1 className="gx-heading text-4xl font-bold" data-testid="text-quote-title">
              Request a <span className="text-[var(--gx-gold)]">Quote</span>
            </h1>
            <p className="mt-4 max-w-md text-sm text-white/85">
              Call or email {CONTACT_PERSON} with a few details about your project and we'll get back to you
              with a clear, no-obligation quote.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={PHONE_HREF} className="gx-gold-btn inline-flex items-center justify-center gap-2 rounded-sm px-5 py-3 text-sm uppercase" data-testid="button-quote-call">
                <Phone className="h-4 w-4" /> Call {PHONE_DISPLAY}
              </a>
              <a
                href={`mailto:${INQUIRY_EMAIL}?subject=${encodeURIComponent("Quote request")}`}
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/40 px-5 py-3 text-sm uppercase hover:border-[var(--gx-gold)] hover:text-[var(--gx-gold)]"
                data-testid="button-quote-email"
              >
                <Mail className="h-4 w-4 text-[var(--gx-gold)]" /> Email us
              </a>
            </div>
          </div>
        </section>
        <section className="bg-[#f6f3ec] px-4 py-12 text-black sm:px-10 lg:col-span-6 lg:py-20" data-testid="section-quote-contact">
          <h2 className="text-lg font-semibold">Contact details</h2>
          <div className="mt-6">
            <ContactDetails />
          </div>
          <p className="mt-8 text-sm text-black/70">
            Helpful to include: project type (kitchen, closets, countertops, TV console), rough size, your
            address area, and a few photos if you have them.
          </p>
        </section>
      </main>
    </SiteLayout>
  );
}
