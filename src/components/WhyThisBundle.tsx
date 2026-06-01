import { useCurrency } from "@/contexts/CurrencyContext";
import { Clock, ShieldCheck, PenTool, Sparkles } from "lucide-react";

const cards = [
  {
    icon: Clock,
    title: "SET UP THIS AFTERNOON",
    body: "Every template is built and formatted. Open it in Canva, add your property details, and export. No design work, no starting from scratch.",
  },
  {
    icon: ShieldCheck,
    title: "ONE PRICE, ALL PROPERTIES",
    body: "Pay once and use the templates across every property you host. No per-listing fees, no subscriptions.",
  },
  {
    icon: PenTool,
    title: "FREE CANVA IS ALL YOU NEED",
    body: "The free version of Canva is enough to edit every template in this bundle. Works on any device.",
  },
];

export function WhyThisBundle() {
  const { format } = useCurrency();
  return (
    <section className="py-20 sm:py-28" style={{ background: "linear-gradient(180deg, #FAF8F5 0%, #F9F2EE 100%)" }}>
      <div className="mx-auto w-full lg:w-[67%] max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <span
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium"
            style={{ backgroundColor: "color-mix(in oklab, #C2785C 18%, transparent)", color: "#C2785C" }}
          >
            <Sparkles className="h-3.5 w-3.5" />
            Why This Bundle
          </span>
          <h2 className="mt-5 font-display text-3xl font-bold leading-[1.2] tracking-tight text-foreground sm:text-4xl lg:whitespace-nowrap lg:text-[2.75rem]">
            You'll Get 500+ Templates in One Download
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Edit in free Canva on your computer, tablet, or phone. Change the text, colors, and logo, then export.
          </p>
        </div>

        <div className="mt-14 grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 items-stretch auto-rows-fr">
          {cards.map((c) => (
            <div
              key={c.title}
              className="group flex h-full w-full min-h-[320px] flex-col rounded-2xl border border-border/60 bg-white p-8 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-card"
            >
              <span
                className="flex h-12 w-12 items-center justify-center rounded-full transition group-hover:scale-110"
                style={{ backgroundColor: "color-mix(in oklab, #C2785C 18%, transparent)", color: "#C2785C" }}
              >
                <c.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-6 font-display text-xl font-semibold text-foreground">
                {c.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="/checkout"
            className="inline-flex w-full sm:w-auto items-center justify-center whitespace-nowrap rounded-full bg-primary px-7 py-3 text-base font-semibold text-primary-foreground shadow-soft transition hover:scale-[1.02] hover:bg-primary/90"
          >
            Download the Full Bundle for {format(9)}
          </a>
        </div>
      </div>
    </section>
  );
}
