import { SiteLayout } from "@/components/site-layout";
import { ContactDetails } from "@/components/contact-details";

export default function ContactPage() {
  return (
    <SiteLayout testId="page-contact">
      <main className="bg-[#f6f3ec] text-black">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-8">
          <h1 className="gx-heading text-4xl font-bold" data-testid="text-contact-title">
            Contact <span className="text-[#b8860b]">Galaxy Cabinets</span>
          </h1>
          <p className="mt-3 text-black/75">Call or email us and we'll reply with next steps.</p>
          <div className="mt-8">
            <ContactDetails />
          </div>
        </div>
      </main>
    </SiteLayout>
  );
}
