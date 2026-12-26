"use client";

/**
 * Hero: the vivid blue gradient "tab" that opens the page.
 * Contains the floating pill navbar, the headline with the inline
 * avatar cluster, supporting copy and the two call-to-action buttons.
 */

import { useState } from "react";
import SectionCard from "./SectionCard";
import { ArrowRightIcon, CloseIcon, MenuIcon } from "./icons";
import { BRAND, NAV_LINKS } from "@/lib/site";

export default function Hero() {
  return (
    <SectionCard className="border border-white/25 shadow-[0_30px_80px_-40px_rgba(13,71,161,0.55)]">
      {/* Vivid blue gradient: royal blue top-left/centre easing to sky blue
          towards the right and bottom, plus a soft glowing light patch on the right. */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background: [
            "radial-gradient(56rem 30rem at 88% 68%, rgba(214,238,255,0.95) 0%, rgba(124,196,255,0.55) 34%, rgba(124,196,255,0) 68%)",
            "radial-gradient(40rem 24rem at 72% 8%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 60%)",
            "linear-gradient(135deg, #1d6ff2 0%, #2b7fff 42%, #55a7ff 74%, #7cc4ff 100%)",
          ].join(", "),
        }}
      />

      {/* Faint, thin vertical lines — an evenly spaced column grid (~12% white). */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(255,255,255,0.12) 0px, rgba(255,255,255,0.12) 1px, transparent 1px, transparent 88px)",
        }}
      />

      <div className="relative">
        <PillNavbar />

        <div className="mx-auto max-w-4xl px-4 pb-16 pt-10 text-center sm:px-6 sm:pb-24 sm:pt-14">
          <h1
            id="hero-title"
            className="text-5xl font-medium leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            Unlock
            <AvatarCluster /> Your Potential
            <br />
            Through Learning
          </h1>

          <p className="mx-auto mt-5 max-w-[560px] text-base text-sky-100 sm:mt-6 sm:text-lg">
            Discover expert-led courses, build in-demand skills, and get a
            certificate you can show employers — all from your phone or laptop.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-9">
            <a
              href="#courses"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#1454c4] shadow-[0_14px_30px_-12px_rgba(2,32,71,0.55)] transition hover:bg-sky-50 sm:text-base"
            >
              Browse courses
              <ArrowRightIcon className="h-4 w-4" />
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20 sm:text-base"
            >
              How it works
            </a>
          </div>

          <p className="mt-5 text-sm text-white/85 sm:mt-6">
            Join 25,000+ learners across Kenya · pay with M-Pesa · learn on any
            phone
          </p>
        </div>
      </div>
    </SectionCard>
  );
}

/* ── Floating pill navbar ──────────────────────────────────────────── */

function PillNavbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav
      aria-label="Main navigation"
      className="relative z-20 mx-auto w-full max-w-[780px] px-3 pt-3 sm:px-4 sm:pt-5"
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <div className="flex items-center justify-between gap-2 rounded-full bg-white py-2 pl-5 pr-2 shadow-[0_18px_45px_-18px_rgba(4,32,80,0.6)]">
        {/* Brand wordmark */}
        <a
          href="#top"
          className="shrink-0 text-lg font-bold tracking-tight text-slate-900"
        >
          {BRAND}
        </a>

        {/* Centre links */}
        <ul className="hidden items-center md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-full px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Glossy gradient CTA + mobile menu button */}
        <div className="flex items-center gap-2">
          <a
            href="#courses"
            className="hidden items-center gap-1.5 rounded-full bg-gradient-to-b from-[#4d94ff] to-[#1d6ff2] px-4 py-2.5 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_10px_22px_-10px_rgba(29,111,242,0.9)] ring-1 ring-white/50 transition hover:brightness-110 md:inline-flex"
          >
            Explore courses
            <ArrowRightIcon className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav-menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-700 transition hover:bg-slate-100 md:hidden"
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            {open ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Simple mobile dropdown */}
      {open ? (
        <div
          id="mobile-nav-menu"
          className="mt-2 rounded-3xl border border-slate-100 bg-white p-3 shadow-[0_18px_45px_-18px_rgba(4,32,80,0.6)] md:hidden"
        >
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#courses"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-b from-[#4d94ff] to-[#1d6ff2] px-4 py-3 text-sm font-semibold text-white ring-1 ring-white/50"
          >
            Explore courses
            <ArrowRightIcon className="h-4 w-4" />
          </a>
        </div>
      ) : null}
    </nav>
  );
}

/* ── Overlapping avatar cluster inside the headline ───────────────── */

function AvatarCluster() {
  return (
    <span
      aria-hidden="true"
      className="mx-[0.16em] inline-flex -space-x-[0.28em] align-middle"
    >
      <Avatar id="hero-avatar-1" bg="#fcd34d" skin="#8d5524" hair="#1c1917" shirt="#1d6ff2" />
      <Avatar id="hero-avatar-2" bg="#5eead4" skin="#a9713d" hair="#292524" shirt="#7c3aed" />
      <Avatar id="hero-avatar-3" bg="#fda4af" skin="#e0ac69" hair="#1c1917" shirt="#0f766e" />
    </span>
  );
}

/**
 * Simple head-and-shoulders silhouette drawn as inline SVG (no photos).
 * Sized in `em` so the avatars scale with the headline text.
 */
function Avatar({
  id,
  bg,
  skin,
  hair,
  shirt,
}: {
  id: string;
  bg: string;
  skin: string;
  hair: string;
  shirt: string;
}) {
  return (
    <svg
      viewBox="0 0 40 40"
      className="h-[1.05em] w-[1.05em] rounded-full ring-2 ring-white/90"
    >
      <circle cx="20" cy="20" r="20" fill={bg} />
      <clipPath id={id}>
        <circle cx="20" cy="20" r="20" />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        {/* Head */}
        <circle cx="20" cy="15.5" r="7" fill={skin} />
        {/* Hair cap */}
        <path
          d="M13 15c0-4.6 3-7.2 7-7.2s7 2.6 7 7.2c-1-3.3-3.5-4.8-7-4.8s-6 1.5-7 4.8Z"
          fill={hair}
        />
        {/* Shoulders */}
        <path
          d="M6.5 40c1.2-7.4 6.9-11.6 13.5-11.6S32.3 32.6 33.5 40H6.5Z"
          fill={shirt}
        />
      </g>
    </svg>
  );
}
