import type { ReactNode } from "react";
import { contact, whatsappUrl } from "@/lib/farc/site-content";
import { trackEmailClick, trackWhatsAppClick } from "@/lib/farc/tracking";

type Source = Parameters<typeof trackWhatsAppClick>[0];

const whatsappLabel = "واتساب";
const instagramLabel = "إنستغرام";

function Icon({ children, fill = false }: { children: ReactNode; fill?: boolean }) {
  return (
    <svg
      className="cl-icon"
      viewBox="0 0 24 24"
      width="22"
      height="22"
      aria-hidden="true"
      focusable="false"
      fill={fill ? "currentColor" : "none"}
      stroke={fill ? "none" : "currentColor"}
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

const WHATSAPP_PATH =
  "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z";

function instagramHandle(url: string) {
  try {
    const name = new URL(url).pathname.replaceAll("/", "");
    return name ? `@${name}` : null;
  } catch {
    return null;
  }
}

/** Office details as icon rows: address, phone with its WhatsApp icon, email, Instagram. */
export function ContactLines({ address, source }: { address: string; source: Source }) {
  const handle = instagramHandle(contact.instagramUrl);
  return (
    <ul className="contact-lines">
      <li className="cl-address">
        <Icon>
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </Icon>
        <span>{address}</span>
      </li>
      <li>
        <Icon>
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </Icon>
        <a href={`tel:${contact.phoneTel}`} dir="ltr">
          {contact.phoneDisplay}
        </a>
        <a
          className="cl-chip"
          href={whatsappUrl()}
          target="_blank"
          rel="noreferrer"
          aria-label={whatsappLabel}
          onClick={() => trackWhatsAppClick(source)}
        >
          <Icon fill>
            <path d={WHATSAPP_PATH} />
          </Icon>
        </a>
      </li>
      <li>
        <Icon>
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </Icon>
        <a href={`mailto:${contact.email}`} dir="ltr" onClick={() => trackEmailClick(source)}>
          {contact.email}
        </a>
      </li>
      <li>
        <Icon>
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <path d="M17.5 6.5h.01" />
        </Icon>
        <a
          href={contact.instagramUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={instagramLabel}
          dir="ltr"
        >
          {handle ?? instagramLabel}
        </a>
      </li>
    </ul>
  );
}
