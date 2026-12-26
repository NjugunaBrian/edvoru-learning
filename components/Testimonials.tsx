import SectionCard, { sectionPad } from "./SectionCard";
import { StarIcon } from "./icons";
import { TESTIMONIALS } from "@/lib/data";

export default function Testimonials() {
  return (
    <SectionCard
      id="testimonials"
      labelledBy="testimonials-title"
      className={`border border-slate-200/90 bg-white shadow-[0_24px_60px_-48px_rgba(2,32,71,0.4)] ${sectionPad}`}
    >
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-600">
          Testimonials
        </p>
        <h2
          id="testimonials-title"
          className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
        >
          Learners from across Kenya
        </h2>
        <p className="mt-3 text-base text-slate-600">
          Real courses, real certificates, real new opportunities — in their
          own words.
        </p>
      </div>

      <ul className="mt-8 grid gap-4 sm:mt-10 md:grid-cols-3">
        {TESTIMONIALS.map((testimonial) => (
          <li
            key={testimonial.name}
            className="flex flex-col rounded-2xl border border-slate-200/80 bg-slate-50/70 p-6 transition hover:-translate-y-0.5 hover:border-sky-200 hover:bg-white hover:shadow-[0_18px_40px_-30px_rgba(2,32,71,0.45)]"
          >
            <div className="flex gap-0.5 text-amber-400" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, index) => (
                <StarIcon key={index} className="h-4 w-4" />
              ))}
            </div>
            <span className="sr-only">Rated 5 out of 5 stars.</span>

            <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-700">
              &ldquo;{testimonial.quote}&rdquo;
            </blockquote>

            <footer className="mt-5 flex items-center gap-3">
              <span
                aria-hidden="true"
                className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white ${testimonial.accent}`}
              >
                {testimonial.initials}
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  {testimonial.name}
                </p>
                <p className="text-xs text-slate-500">
                  {testimonial.location} · {testimonial.course}
                </p>
              </div>
            </footer>
          </li>
        ))}
      </ul>
    </SectionCard>
  );
}
