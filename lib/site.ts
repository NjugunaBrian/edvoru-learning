// ─────────────────────────────────────────────────────────────
// Single source of truth for the brand, contact details and
// navigation. Edit the constants here and the whole site updates.
// ─────────────────────────────────────────────────────────────

/** Brand name shown everywhere on the site (navbar, copy, footer). */
export const BRAND = "Edvoru";

// ── WhatsApp ──────────────────────────────────────────────────
/** WhatsApp number in international format: no "+", spaces or dashes. */
export const WHATSAPP_NUMBER = "254710268389"; // 0710 268 389 with Kenya's code (254)
export const WHATSAPP_DISPLAY = "0710 268 389";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

// ── Contact details ───────────────────────────────────────────
export const CONTACT_EMAIL = "hello@edvoru.co.ke";
export const CONTACT_PHONE_DISPLAY = "+254 710 268 389";
export const CONTACT_PHONE_TEL = "+254710268389";
export const CONTACT_LOCATION = "Westlands, Nairobi, Kenya";

// ── Social media ──────────────────────────────────────────────
export const INSTAGRAM_URL = "https://www.instagram.com/edvoru";
export const TIKTOK_URL = "https://www.tiktok.com/@edvoru";
export const YOUTUBE_URL = "https://www.youtube.com/@edvoru";

// ── Navigation (floating pill navbar in the hero) ─────────────
export const NAV_LINKS = [
  { label: "Courses", href: "#courses" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
] as const;
