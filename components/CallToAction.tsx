import SectionCard, { sectionPad } from "./SectionCard";
import { ArrowUpRightIcon, WhatsAppIcon } from "./icons";
import { BRAND, WHATSAPP_URL } from "@/lib/site";

export default function CallToAction() {
  return (
    <SectionCard
      labelledBy="cta-title"
      className={`border border-amber-300/60 bg-[#FCCB06] shadow-[0_24px_60px_-44px_rgba(120,78,0,0.6)] ${sectionPad}`}
    >
      {/* Small dark dots, evenly spaced on a 22px grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(rgba(97, 61, 0, 0.16) 1.5px, transparent 1.5px)",
          backgroundSize: "22px 22px",
        }}
      />

      <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between md:gap-10">
        <div className="max-w-xl">
          <h2
            id="cta-title"
            className="text-3xl font-semibold tracking-tight text-[#241600] sm:text-4xl"
          >
            Have a question? We are one message away.
          </h2>
          <p className="mt-3 text-base text-[#3d2a00]">
            Chat with a real person on WhatsApp — we will help you pick the
            right course and sort out M-Pesa payment in minutes.
          </p>
          <p className="mt-2 text-sm text-[#5c4400]">
            Monday to Saturday, 8am – 8pm EAT.
          </p>
        </div>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat with the ${BRAND} team on WhatsApp — opens in a new tab`}
          className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-base font-semibold text-slate-900 shadow-[0_16px_35px_-16px_rgba(97,61,0,0.55)] transition hover:bg-amber-50"
        >
          <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
          Chat on WhatsApp
          <ArrowUpRightIcon className="h-4 w-4" />
        </a>
      </div>
    </SectionCard>
  );
}
