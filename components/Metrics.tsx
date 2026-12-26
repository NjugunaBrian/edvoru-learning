"use client";

/**
 * Metrics: headline stats on a pale blue tab, with the numbers counting
 * up the first time the section scrolls into view. Honours
 * prefers-reduced-motion by jumping straight to the final values.
 */

import { useEffect, useRef, useState } from "react";
import SectionCard, { sectionPad } from "./SectionCard";
import { STATS, type Stat } from "@/lib/data";

/** Counts from 0 to `target` with an ease-out curve once `active` is true. */
function useCountUp(target: number, active: boolean, duration = 1800): number {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(target);
      return;
    }

    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(raf);
  }, [active, target, duration]);

  return value;
}

export default function Metrics() {
  const gridRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(false);

  // Start the count-up the first time the stats grid becomes visible.
  useEffect(() => {
    const element = gridRef.current;
    if (!element) return;

    if (typeof IntersectionObserver === "undefined") {
      setActive(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(true);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <SectionCard
      labelledBy="metrics-title"
      className={`border border-sky-100 bg-[rgb(238,249,255)] shadow-[0_24px_60px_-48px_rgba(2,32,71,0.35)] ${sectionPad}`}
    >
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-600">
          Our numbers
        </p>
        <h2
          id="metrics-title"
          className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
        >
          Learning that adds up
        </h2>
        <p className="mt-3 text-base text-slate-600">
          A growing community of Kenyans turning spare minutes into skills,
          certificates and new opportunities.
        </p>
      </div>

      <div
        ref={gridRef}
        className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4"
      >
        {STATS.map((stat) => (
          <StatTile key={stat.label} stat={stat} active={active} />
        ))}
      </div>
    </SectionCard>
  );
}

function StatTile({ stat, active }: { stat: Stat; active: boolean }) {
  const value = useCountUp(stat.value, active);

  return (
    <div className="rounded-2xl border border-white bg-white/80 p-6 shadow-[0_16px_40px_-32px_rgba(2,32,71,0.45)]">
      <p className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-[2.6rem]">
        {value.toLocaleString("en-KE")}
        <span className="text-sky-600">{stat.suffix}</span>
      </p>
      <p className="mt-2 text-sm text-slate-600">{stat.label}</p>
    </div>
  );
}
