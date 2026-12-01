import { Clock, Mail, MapPin, Phone, User } from "lucide-react";
import { PHONE_DISPLAY, PHONE_HREF } from "@/components/site-layout";

export const CONTACT_PERSON = "Waqas Ali";
export const INQUIRY_EMAIL = "info@galaxycabinetsltd.com";

export function ContactDetails({ onDark = false }: { onDark?: boolean }) {
  const label = onDark ? "text-white" : "text-black";
  const sub = onDark ? "text-white/80" : "text-black/75";
  const link = "text-[#b8860b] hover:underline " + (onDark ? "!text-[var(--gx-gold)]" : "");
  return (
    <dl className="space-y-6 text-sm" data-testid="contact-details">
      <div className="flex gap-4">
        <User className="h-6 w-6 shrink-0 text-[#b8860b]" />
        <div>
          <dt className={`font-semibold ${label}`}>Contact person</dt>
          <dd className={sub} data-testid="text-contact-person">{CONTACT_PERSON}</dd>
        </div>
      </div>
      <div className="flex gap-4">
        <Phone className="h-6 w-6 shrink-0 text-[#b8860b]" />
        <div>
          <dt className={`font-semibold ${label}`}>Phone</dt>
          <dd>
            <a href={PHONE_HREF} className={`${link} inline-block py-1 text-base`} data-testid="link-contact-phone">
              {PHONE_DISPLAY}
            </a>
          </dd>
        </div>
      </div>
      <div className="flex gap-4">
        <Mail className="h-6 w-6 shrink-0 text-[#b8860b]" />
        <div>
          <dt className={`font-semibold ${label}`}>Email</dt>
          <dd>
            <a href={`mailto:${INQUIRY_EMAIL}`} className={`${link} inline-block break-all py-1 text-base`} data-testid="link-contact-email">
              {INQUIRY_EMAIL}
            </a>
          </dd>
        </div>
      </div>
      <div className="flex gap-4">
        <Clock className="h-6 w-6 shrink-0 text-[#b8860b]" />
        <div>
          <dt className={`font-semibold ${label}`}>Hours</dt>
          <dd className={sub}>Monday - Saturday<br />8:00 AM - 5:00 PM</dd>
        </div>
      </div>
      <div className="flex gap-4">
        <MapPin className="h-6 w-6 shrink-0 text-[#b8860b]" />
        <div>
          <dt className={`font-semibold ${label}`}>Service Area</dt>
          <dd className={sub}>Calgary, AB and surrounding areas</dd>
        </div>
      </div>
    </dl>
  );
}
