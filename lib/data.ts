// ─────────────────────────────────────────────────────────────
// All editable marketing content lives here: courses,
// testimonials and the headline stats.
// ─────────────────────────────────────────────────────────────

export type CourseLevel = "Beginner" | "Intermediate" | "All levels";

export type Course = {
  title: string;
  category: string;
  level: CourseLevel;
  duration: string;
  /** One-time price in Kenyan shillings (KES). */
  price: number;
  blurb: string;
};

export const COURSES: Course[] = [
  {
    title: "Digital Marketing Kickstart",
    category: "Marketing",
    level: "Beginner",
    duration: "6 weeks",
    price: 2500,
    blurb:
      "Social media, ads and content that sells — run it all from your phone, even for a small shop.",
  },
  {
    title: "Computer Basics for Work",
    category: "Digital skills",
    level: "Beginner",
    duration: "4 weeks",
    price: 1500,
    blurb: "Files, email, typing and spreadsheets — everything an office expects you to know.",
  },
  {
    title: "Bookkeeping for Small Business",
    category: "Business",
    level: "Beginner",
    duration: "3 weeks",
    price: 1800,
    blurb: "Track every shilling: daily records, M-Pesa statements and simple monthly reports.",
  },
  {
    title: "Customer Care that Wins",
    category: "Business",
    level: "Beginner",
    duration: "3 weeks",
    price: 1200,
    blurb: "Handle customers like a pro — in person, on the phone and on WhatsApp.",
  },
  {
    title: "Data & Spreadsheets with Excel",
    category: "Data",
    level: "Intermediate",
    duration: "5 weeks",
    price: 2900,
    blurb: "Formulas, charts and clean data you can turn into reports people actually read.",
  },
  {
    title: "CV & Interview Ready",
    category: "Career",
    level: "All levels",
    duration: "2 weeks",
    price: 1000,
    blurb: "Write a CV that gets read, and answer the interview questions that always come up.",
  },
];

/** Formats a KES amount, e.g. 2500 → "KSh 2,500". */
export function formatPrice(kes: number): string {
  return `KSh ${kes.toLocaleString("en-KE")}`;
}

export type Testimonial = {
  name: string;
  location: string;
  course: string;
  quote: string;
  initials: string;
  /** Tailwind classes for the initials avatar. */
  accent: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Wanjiru Mwangi",
    location: "Nairobi",
    course: "Digital Marketing Kickstart",
    quote:
      "I took my lessons on matatu rides home. Two months later I was running the Instagram page for my aunt's shop — and getting paid for it.",
    initials: "WM",
    accent: "bg-sky-600",
  },
  {
    name: "Brian Otieno",
    location: "Kisumu",
    course: "Computer Basics for Work",
    quote:
      "The lessons were short and in plain language. I printed my certificate and took it to an interview at an ICT shop — and I got the job.",
    initials: "BO",
    accent: "bg-emerald-600",
  },
  {
    name: "Fatuma Ali",
    location: "Mombasa",
    course: "Bookkeeping for Small Business",
    quote:
      "I finally understand where my boutique's money goes every month. Paying for the course with M-Pesa took less than a minute.",
    initials: "FA",
    accent: "bg-rose-500",
  },
];

export type Stat = {
  value: number;
  suffix: string;
  label: string;
};

export const STATS: Stat[] = [
  { value: 120, suffix: "+", label: "Courses to choose from" },
  { value: 25000, suffix: "+", label: "Learners across Kenya" },
  { value: 38000, suffix: "+", label: "Certificates issued" },
  { value: 92, suffix: "%", label: "Learners who finish their course" },
];
