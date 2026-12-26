import type { ReactNode } from "react";

/**
 * The "tab-like" container every section sits in: softly rounded corners,
 * a visible 1px border and generous inner padding, so the page reads as a
 * stack of clean cards.
 *
 * Each caller passes its own background / border / shadow via `className`
 * so light, dark and coloured sections never fight over Tailwind classes.
 */
export const sectionPad = "p-6 sm:p-10 lg:p-14";

type SectionCardProps = {
  /** Anchor id for in-page navigation (e.g. "#courses"). */
  id?: string;
  /** id of the heading inside this section, for aria-labelledby. */
  labelledBy?: string;
  /** Tailwind classes: background, border colour, shadow, padding... */
  className?: string;
  children: ReactNode;
};

export default function SectionCard({
  id,
  labelledBy,
  className = "",
  children,
}: SectionCardProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`relative scroll-mt-6 overflow-hidden rounded-3xl ${className}`}
    >
      {children}
    </section>
  );
}
