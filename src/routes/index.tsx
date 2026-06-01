import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { WhatsInside } from "@/components/WhatsInside";
import { WhyThisBundle } from "@/components/WhyThisBundle";
import { WhatsIncluded } from "@/components/WhatsIncluded";
import { TemplatesMarquee } from "@/components/TemplatesMarquee";
import { Bonus } from "@/components/Bonus";
import { HowItWorks } from "@/components/HowItWorks";
import { CanvaDemo } from "@/components/CanvaDemo";
import { Testimonials } from "@/components/Testimonials";
import { Pricing } from "@/components/Pricing";
import { FAQ } from "@/components/FAQ";
import { WhyHostsChoose } from "@/components/WhyHostsChoose";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileStickyCTA } from "@/components/MobileStickyCTA";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Airbnb Host Bundle — 500+ Templates for $9" },
      { name: "description", content: "Welcome Books, House Signs, Checklists, Social Media Kit, and P&L Tracker. 500+ editable Canva templates for Airbnb hosts. One download, $9." },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-screen bg-background pb-20 lg:pb-0">
      <SiteHeader />
      <main>
        <Hero />
        <TemplatesMarquee />
        <Features />
        <WhatsIncluded />
        <WhatsInside />
        <CanvaDemo />
        <Testimonials />
        <Bonus />
        <WhyThisBundle />
        <HowItWorks />
        <Pricing />
        <WhyHostsChoose />
        <FAQ />
      </main>
      <SiteFooter />
      <MobileStickyCTA />
    </div>
  );
}
