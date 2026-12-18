import { useState } from "react";
import { FarcLogo } from "./farc-logo";
import { contact, flags } from "@/lib/farc/site-content";

const label = { map: "الخريطة", close: "إغلاق" };

/** Google Maps address used for both the embedded map and the "open in maps" link. */
export function mapLinks() {
  const { lat, lng, query } = contact.map;
  const q = lat != null && lng != null ? `${lat},${lng}` : query;
  return {
    embed: `https://www.google.com/maps?q=${encodeURIComponent(q)}&z=16&output=embed&hl=${flags.englishEnabled ? "en" : "ar"}`,
    open:
      contact.mapUrl ?? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`,
  };
}

/**
 * The Google map loads with the page. Set the initial state to false to load it only after a click:
 * until then a drawn map panel with the office card is shown.
 */
export function OfficeMap({ address }: { address: string }) {
  const [live, setLive] = useState(true);
  const [card, setCard] = useState(true);
  const { embed } = mapLinks();
  return (
    <div className={`office-map${live ? " is-live" : ""}`}>
      {live ? (
        <iframe
          title={label.map}
          src={embed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          className="office-map-start"
          aria-label={label.map}
          onClick={() => setLive(true)}
        >
          <span className="office-map-grid" aria-hidden="true" />
          <span className="office-map-pin" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" fill="currentColor" />
              <circle cx="12" cy="10" r="2.6" fill="#fff" />
            </svg>
          </span>
        </button>
      )}
      {card && (
        <div className="office-map-card">
          <button type="button" aria-label={label.close} onClick={() => setCard(false)}>
            {"×"}
          </button>
          <FarcLogo variant="wordmark" className="office-map-mark" />
          <p>{address}</p>
        </div>
      )}
    </div>
  );
}
