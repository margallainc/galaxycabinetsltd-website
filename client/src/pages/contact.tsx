import { Mail, Phone } from "lucide-react";
import { SiteLayout, PHONE_DISPLAY, PHONE_HREF } from "@/components/site-layout";
import { ContactDetails, CONTACT_PERSON, INQUIRY_EMAIL } from "@/components/contact-details";
import heroImage from "@/assets/images/bar.webp";

export default function ContactPage() {
  return (
    <SiteLayout testId="page-contact">
      <main className="grid lg:grid-cols-12">
        <section className="relative overflow-hidden lg:col-span-6" data-testid="section-contact-info">
          <img src={heroImage} alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/50" />
          <div className="relative px-4 py-12 sm:px-10 lg:py-20">
            <h1 className="gx-heading text-4xl font-bold" data-testid="text-contact-title">
              Contact <span className="text-[var(--gx-gold)]">Us</span>
            </h1>
            <p className="mt-4 max-w-md text-sm text-white/85">
              Tell us about your project and we'll get back to you with a clear, no-obligation quote.
            </p>
            <div className="mt-8">
              <ContactDetails onDark />
            </div>
          </div>
        </section>
        <section className="gx-clip-contact-gold bg-[var(--gx-gold)] lg:col-span-6">
          <div className="gx-clip-contact h-full bg-[#f6f3ec] px-4 py-12 text-black sm:px-10 lg:py-20 lg:pl-24">
            <h2 className="gx-heading text-2xl font-semibold">
              Talk to <span className="text-[#b8860b]">{CONTACT_PERSON}</span>
            </h2>
            <p className="mt-3 max-w-md text-sm text-black/75">
              Call or email with a few details about your project: type of work (kitchen, closets, countertops, TV
              console), rough size, your area of Calgary, and photos if you have them.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={PHONE_HREF} className="gx-gold-btn inline-flex items-center justify-center gap-2 rounded-sm px-5 py-4 text-sm uppercase" data-testid="button-contact-call">
                <Phone className="h-4 w-4" /> Call {PHONE_DISPLAY}
              </a>
              <a href={`mailto:${INQUIRY_EMAIL}`} className="inline-flex items-center justify-center gap-2 rounded-sm border border-black/30 px-5 py-4 text-sm uppercase hover:border-[#b8860b]" data-testid="button-contact-email">
                <Mail className="h-4 w-4 text-[#b8860b]" /> Email us
              </a>
            </div>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}
