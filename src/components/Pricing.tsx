import { Check, Clock } from "lucide-react";
import { useCurrency } from "@/contexts/CurrencyContext";

const includes = [
  "20-Page Printable Welcome Book and 19-Page Digital Version",
  "62 House Signs in 4 Print Sizes",
  "25+ Cleaning and Inventory Checklists",
  "Social Media Kit (80+ posts and stories)",
  "P&L Tracker and Social Media Calendar",
  "Bonus eBook: Skyrocket Your Airbnb Success",
];

export function Pricing() {
  const { format } = useCurrency();
  return (
    <section
      id="pricing"
      className="py-20 sm:py-28"
      style={{ background: "linear-gradient(180deg, color-mix(in oklab, var(--primary) 20%, transparent) 0%, transparent 100%)" }}
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold leading-[1.2] tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            500+ Templates for Airbnb Hosts. <span className="text-primary">{format(9)}, One-Time.</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Everything on this page is included in a single download. No subscriptions. No upsells.
          </p>
        </div>

        <div className="mt-12 rounded-3xl border border-border/60 bg-white p-6 shadow-card sm:p-12">
          <div className="text-center">
            <span className="font-display text-7xl font-bold text-primary">{format(9)}</span>
            <p className="mt-3 text-sm text-muted-foreground">
              One-time payment <span className="text-primary">•</span> Instant access
            </p>
          </div>
          <ul className="mx-auto mt-8 max-w-md space-y-4">
            {includes.map((i) => (
              <li key={i} className="flex items-start gap-3 text-[15px] leading-relaxed text-foreground">
                <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" strokeWidth={2.5} />
                <span>{i}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col items-center">
            <a
              href="/checkout"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-primary px-6 py-4 text-base sm:text-lg sm:px-10 font-semibold text-primary-foreground shadow-soft transition hover:scale-[1.02] hover:bg-primary/90"
            >
              Download the Full Bundle for {format(9)}
            </a>
            <p className="mt-5 inline-flex items-center gap-2 text-xs text-muted-foreground">
              <Clock className="h-3.5 w-3.5" />
              Instant digital download • Works with free Canva • One-time payment
            </p>
          </div>
        </div>
        <p className="mt-6 text-center text-xs text-muted-foreground">
          This is a digital product with immediate access after purchase. No refunds on digital downloads.
        </p>
      </div>
    </section>
  );
}
