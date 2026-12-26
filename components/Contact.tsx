import SectionCard, { sectionPad } from "./SectionCard";
import {
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  TikTokIcon,
  YouTubeIcon,
} from "./icons";
import {
  BRAND,
  CONTACT_EMAIL,
  CONTACT_LOCATION,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
  INSTAGRAM_URL,
  TIKTOK_URL,
  YOUTUBE_URL,
} from "@/lib/site";

const SOCIALS = [
  { name: "Instagram", href: INSTAGRAM_URL, icon: InstagramIcon },
  { name: "TikTok", href: TIKTOK_URL, icon: TikTokIcon },
  { name: "YouTube", href: YOUTUBE_URL, icon: YouTubeIcon },
];

export default function Contact() {
  return (
    <SectionCard
      id="contact"
      labelledBy="contact-title"
      className={`border border-neutral-800 bg-black text-white ${sectionPad}`}
    >
      <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-400">
            Contact
          </p>
          <h2
            id="contact-title"
            className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            Let&rsquo;s talk about your next step
          </h2>
          <p className="mt-3 max-w-md text-base text-neutral-400">
            Questions about courses, certificates or payments? Send us a
            message — we usually reply within a few hours, Monday to Saturday.
          </p>

          <ul className="mt-8 space-y-4">
            <li>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-3 text-sm text-neutral-300 transition hover:text-white"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-sky-400">
                  <MailIcon className="h-4 w-4" />
                </span>
                {CONTACT_EMAIL}
              </a>
            </li>
            <li>
              <a
                href={`tel:${CONTACT_PHONE_TEL}`}
                className="inline-flex items-center gap-3 text-sm text-neutral-300 transition hover:text-white"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-sky-400">
                  <PhoneIcon className="h-4 w-4" />
                </span>
                {CONTACT_PHONE_DISPLAY}
              </a>
            </li>
            <li className="inline-flex items-center gap-3 text-sm text-neutral-300">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-sky-400">
                <MapPinIcon className="h-4 w-4" />
              </span>
              {CONTACT_LOCATION}
            </li>
          </ul>

          <div className="mt-8 flex items-center gap-3">
            {SOCIALS.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${BRAND} on ${social.name} — opens in a new tab`}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-neutral-300 transition hover:bg-white/10 hover:text-white"
              >
                <social.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-center rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
          <h3 className="text-lg font-semibold text-white">
            Ready to start learning?
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-neutral-400">
            Browse the courses, pick the one that fits your goal, and pay with
            M-Pesa. Your certificate is waiting at the end.
          </p>
          <a
            href="#courses"
            className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-sky-100"
          >
            Browse courses
          </a>
        </div>
      </div>

      {/* Footer line */}
      <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {BRAND}. All rights reserved.
        </p>
        <p>Proudly built in Nairobi, Kenya.</p>
      </div>
    </SectionCard>
  );
}
