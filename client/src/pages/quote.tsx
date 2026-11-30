import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { SiteLayout, PHONE_DISPLAY, PHONE_HREF } from "@/components/site-layout";
import heroImage from "@/assets/images/countertops.webp";

const TYPES = ["Kitchen Cabinets", "Bathroom Vanities", "Closet Organizers", "Custom Cabinetry", "Countertops", "TV Console Builds"] as const;
const SOURCES = ["Google search", "Referral", "Social media", "Drove by a project", "Other"] as const;

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(10, "Please enter your phone number"),
  type: z.enum(TYPES),
  address: z.string().optional(),
  message: z.string().min(10, "Please add a bit more detail"),
  source: z.string().optional(),
});
type Values = z.infer<typeof schema>;

const field = "w-full rounded-sm border border-black/15 bg-white px-3 py-3 text-sm text-black placeholder:text-black/50 focus:border-[#b8860b] focus:outline-none";

export default function QuotePage() {
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", phone: "", type: "Kitchen Cabinets", address: "", message: "", source: "" },
    mode: "onTouched",
  });
  const err = form.formState.errors;

  const [preview, setPreview] = useState<Values | null>(null);

  // No submission backend exists yet. Keep the entered data, say so, and offer an email fallback.
  function onSubmit(values: Values) {
    setPreview(values);
  }

  const mailto = preview
    ? `mailto:info@galaxycabinetsltd.com?subject=${encodeURIComponent("Quote request: " + preview.type)}&body=${encodeURIComponent(
        `Name: ${preview.name}\nEmail: ${preview.email}\nPhone: ${preview.phone}\nProject type: ${preview.type}\nAddress: ${preview.address ?? ""}\nHeard about us: ${preview.source ?? ""}\n\n${preview.message}`,
      )}`
    : "";

  return (
    <SiteLayout testId="page-quote">
      <main className="grid lg:grid-cols-12">
        <section className="relative overflow-hidden lg:col-span-5" data-testid="section-quote-info">
          <img src={heroImage} alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/40" />
          <div className="relative px-4 py-12 sm:px-10">
            <h1 className="gx-heading text-4xl font-bold" data-testid="text-quote-title">
              Request a <span className="text-[var(--gx-gold)]">Quote</span>
            </h1>
            <p className="mt-4 max-w-sm text-sm text-white/85">
              Tell us about your project and we'll get back to you with a clear, no-obligation quote.
            </p>
            <dl className="mt-8 space-y-6 text-sm">
              <div className="flex gap-4"><Phone className="h-6 w-6 text-[var(--gx-gold)]" /><div><dt className="font-semibold">Phone</dt><dd><a href={PHONE_HREF} className="text-[var(--gx-gold)]">{PHONE_DISPLAY}</a></dd></div></div>
              <div className="flex gap-4"><Mail className="h-6 w-6 text-[var(--gx-gold)]" /><div><dt className="font-semibold">Email</dt><dd><a href="mailto:info@galaxycabinetsltd.com">info@galaxycabinetsltd.com</a></dd></div></div>
              <div className="flex gap-4"><Clock className="h-6 w-6 text-[var(--gx-gold)]" /><div><dt className="font-semibold">Hours</dt><dd>Monday - Saturday<br />8:00 AM - 5:00 PM</dd></div></div>
              <div className="flex gap-4"><MapPin className="h-6 w-6 text-[var(--gx-gold)]" /><div><dt className="font-semibold">Service Area</dt><dd>Calgary, AB and surrounding areas</dd></div></div>
            </dl>
          </div>
        </section>

        <section className="bg-[#f6f3ec] px-4 py-10 text-black sm:px-10 lg:col-span-7" data-testid="section-quote-form">
          <h2 className="text-lg font-semibold">Project Information</h2>
          <form onSubmit={form.handleSubmit(onSubmit)} className="mt-5 grid gap-4 sm:grid-cols-2" noValidate>
            <div>
              <input className={field} placeholder="Full Name" data-testid="input-name" {...form.register("name")} />
              {err.name && <p className="mt-1 text-xs text-red-600">{err.name.message}</p>}
            </div>
            <div>
              <input className={field} placeholder="Email Address" type="email" data-testid="input-email" {...form.register("email")} />
              {err.email && <p className="mt-1 text-xs text-red-600">{err.email.message}</p>}
            </div>
            <div>
              <input className={field} placeholder="Phone Number" type="tel" data-testid="input-phone" {...form.register("phone")} />
              {err.phone && <p className="mt-1 text-xs text-red-600">{err.phone.message}</p>}
            </div>
            <div>
              <label className="block text-xs text-black/70">Project Type</label>
              <select aria-label="Project type" className={field} data-testid="select-type" {...form.register("type")}>
                {TYPES.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="sm:col-span-2">
              <input className={field} placeholder="Project Address" data-testid="input-address" {...form.register("address")} />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm">Tell us about your project</label>
              <textarea rows={5} className={field} placeholder="Share your ideas, style preferences, and any details that will help us understand your project." data-testid="input-message" {...form.register("message")} />
              {err.message && <p className="mt-1 text-xs text-red-600">{err.message.message}</p>}
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm">How did you hear about us?</label>
              <select aria-label="How did you hear about us?" className={field} data-testid="select-source" {...form.register("source")}>
                <option value="">Please select</option>
                {SOURCES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
            <button type="submit" className="gx-gold-btn sm:col-span-2 rounded-sm py-4 text-sm uppercase" data-testid="button-submit">
              Send request →
            </button>
            {preview && (
              <div
                role="status"
                className="rounded-sm border border-[#b8860b] bg-white p-4 text-sm sm:col-span-2"
                data-testid="notice-preview-only"
              >
                <p className="font-semibold">Your request has not been sent yet.</p>
                <p className="mt-1 text-black/75">
                  Online submission is not connected on this preview. Your details are kept above. To
                  send them now, use the email button below, or call {PHONE_DISPLAY}.
                </p>
                <a href={mailto} className="gx-gold-btn mt-3 inline-block rounded-sm px-4 py-2 text-xs uppercase" data-testid="link-email-request">
                  Email this request
                </a>
              </div>
            )}
          </form>
        </section>
      </main>
    </SiteLayout>
  );
}
