import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Courses from "@/components/Courses";
import Metrics from "@/components/Metrics";
import Testimonials from "@/components/Testimonials";
import CallToAction from "@/components/CallToAction";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main
      id="top"
      className="mx-auto w-full max-w-6xl px-3 py-4 sm:px-5 sm:py-6 lg:px-6 lg:py-8"
    >
      <div className="space-y-4 sm:space-y-6">
        {/* 1. Hero — blue gradient, pill navbar, headline with avatar cluster */}
        <Hero />

        {/* 2. How it works — four simple steps */}
        <HowItWorks />

        {/* 3. Courses — usage example for PixelGradientBackground:
            the component wraps the section content and paints the animated
            pixelated gradient behind it (see components/PixelGradientBackground.tsx):

              <PixelGradientBackground>
                ...any content...
              </PixelGradientBackground> */}
        <Courses />

        {/* 4. Metrics — stats with a count-up animation on scroll */}
        <Metrics />

        {/* 5. Testimonials — three learners from Kenya */}
        <Testimonials />

        {/* 6. Call to action — WhatsApp chat */}
        <CallToAction />

        {/* 7. Contact — details, socials and footer */}
        <Contact />
      </div>
    </main>
  );
}
