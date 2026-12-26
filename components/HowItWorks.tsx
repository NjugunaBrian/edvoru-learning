import SectionCard, { sectionPad } from "./SectionCard";
import {
  AwardIcon,
  BookIcon,
  ClipboardCheckIcon,
  PlayCircleIcon,
} from "./icons";

const STEPS = [
  {
    number: "01",
    title: "Pick a course",
    body: "Browse 120+ courses in business, digital skills and more. Every course page tells you exactly what you will learn and what it costs — no hidden charges.",
    icon: BookIcon,
    accent: "bg-sky-100 text-sky-700",
  },
  {
    number: "02",
    title: "Learn at your pace",
    body: "Short lessons that stream smoothly even on 2G or 3G. Start on your phone during the commute and finish on a laptop — we remember where you stopped.",
    icon: PlayCircleIcon,
    accent: "bg-violet-100 text-violet-700",
  },
  {
    number: "03",
    title: "Pass the assessment",
    body: "Finish with a short, friendly quiz in plain language. Retake it as many times as you need at no extra cost, until you feel confident.",
    icon: ClipboardCheckIcon,
    accent: "bg-amber-100 text-amber-700",
  },
  {
    number: "04",
    title: "Get certified",
    body: "Download your certificate the moment you pass and share it with employers on WhatsApp or LinkedIn. Every certificate carries a verification link.",
    icon: AwardIcon,
    accent: "bg-emerald-100 text-emerald-700",
  },
];

export default function HowItWorks() {
  return (
    <SectionCard
      id="how-it-works"
      labelledBy="how-it-works-title"
      className={`border border-slate-200/90 bg-white shadow-[0_24px_60px_-48px_rgba(2,32,71,0.4)] ${sectionPad}`}
    >
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-600">
          How it works
        </p>
        <h2
          id="how-it-works-title"
          className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
        >
          From sign-up to certificate in four simple steps
        </h2>
        <p className="mt-3 text-base text-slate-600">
          No complicated apps and no long lectures. Sign up with your phone
          number, learn in short sessions, and earn a certificate employers can
          verify.
        </p>
      </div>

      <ol className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step) => (
          <li
            key={step.number}
            className="group rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 transition hover:-translate-y-0.5 hover:border-sky-200 hover:bg-white hover:shadow-[0_18px_40px_-30px_rgba(2,32,71,0.45)]"
          >
            <div className="flex items-center justify-between">
              <span
                className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${step.accent}`}
              >
                <step.icon className="h-5 w-5" />
              </span>
              <span className="text-sm font-semibold text-slate-300 transition group-hover:text-sky-400">
                {step.number}
              </span>
            </div>
            <h3 className="mt-4 text-base font-semibold text-slate-900">
              {step.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {step.body}
            </p>
          </li>
        ))}
      </ol>
    </SectionCard>
  );
}
