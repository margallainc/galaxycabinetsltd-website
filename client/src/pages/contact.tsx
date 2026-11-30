import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { GoldButton, PHONE_DISPLAY, PHONE_HREF, SiteLayout } from "@/components/site-layout";

export default function ContactPage() {
  return (
    <SiteLayout testId="page-contact">
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-8">
        <h1 className="gx-heading text-4xl font-bold" data-testid="text-contact-title">
          Contact <span className="text-[var(--gx-gold)]">Galaxy Cabinets</span>
        </h1>
        <p className="mt-3 text-white/75">Call us, email us, or send a quote request. We'll reply with next steps.</p>
        <ul className="mt-8 space-y-5 text-sm">
          <li className="flex gap-4"><Phone className="text-[var(--gx-gold)]" /><a href={PHONE_HREF}>{PHONE_DISPLAY}</a></li>
          <li className="flex gap-4"><Mail className="text-[var(--gx-gold)]" /><a href="mailto:info@galaxycabinetsltd.com">info@galaxycabinetsltd.com</a></li>
          <li className="flex gap-4"><Clock className="text-[var(--gx-gold)]" />Monday - Saturday, 8:00 AM - 5:00 PM</li>
          <li className="flex gap-4"><MapPin className="text-[var(--gx-gold)]" />Calgary, AB and surrounding areas</li>
        </ul>
        <div className="mt-10"><GoldButton href="/quote">Request a quote</GoldButton></div>
      </main>
    </SiteLayout>
  );
}
