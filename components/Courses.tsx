import SectionCard, { sectionPad } from "./SectionCard";
import PixelGradientBackground from "./PixelGradientBackground";
import { COURSES, formatPrice, type Course } from "@/lib/data";
import { ArrowRightIcon, ClockIcon, LevelIcon } from "./icons";

/** Level colours keep the cards readable on the dark pixel gradient. */
const LEVEL_CLASSES: Record<Course["level"], string> = {
  Beginner: "text-emerald-300",
  Intermediate: "text-amber-300",
  "All levels": "text-sky-300",
};

export default function Courses() {
  return (
    <SectionCard
      id="courses"
      labelledBy="courses-title"
      className="border border-white/10 bg-[#060b1a] shadow-[0_30px_80px_-48px_rgba(2,10,30,0.9)]"
    >
      {/*
        PixelGradientBackground usage example: it wraps the section content
        and paints the animated, pixelated gradient behind it.
      */}
      <PixelGradientBackground>
        <div className={`relative z-10 ${sectionPad}`}>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">
              Courses
            </p>
            <h2
              id="courses-title"
              className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            >
              Courses that get you job-ready
            </h2>
            <p className="mt-3 text-base text-sky-100/70">
              Short lessons in plain language, with a certificate at the end.
              Every price below is a one-time payment — pay with M-Pesa and
              keep access for life.
            </p>
          </div>

          <ul className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3">
            {COURSES.map((course) => (
              <li
                key={course.title}
                className="group flex flex-col rounded-2xl border border-white/15 bg-[#020617]/45 p-5 backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-sky-300/40 hover:bg-[#020617]/60"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-sky-300/30 bg-sky-400/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-sky-200">
                    {course.category}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 text-[11px] font-medium ${LEVEL_CLASSES[course.level]}`}
                  >
                    <LevelIcon className="h-3.5 w-3.5" />
                    {course.level}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-semibold text-white">
                  {course.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-sky-100/75">
                  {course.blurb}
                </p>

                <div className="mt-5 inline-flex items-center gap-2 text-xs text-sky-100/70">
                  <ClockIcon className="h-3.5 w-3.5" />
                  {course.duration}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
                  <p className="text-white">
                    <span className="text-base font-semibold">
                      {formatPrice(course.price)}
                    </span>
                    <span className="ml-1.5 text-xs text-sky-100/60">
                      one-time
                    </span>
                  </p>
                  <a
                    href="#contact"
                    aria-label={`Enrol in ${course.title}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-900 transition hover:bg-sky-100"
                  >
                    Enrol now
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </a>
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-6 text-sm text-sky-100/60">
            Showing 6 of 120+ courses — new courses are added every month.
          </p>
        </div>
      </PixelGradientBackground>
    </SectionCard>
  );
}
