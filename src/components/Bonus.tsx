import { useCurrency } from "@/contexts/CurrencyContext";
import { Check, Gift } from "lucide-react";

const bonuses = [
  "Skyrocket Your Airbnb Success (eBook, PDF)",
  "42 Reels and TikTok Video Templates",
  "9-Tab Bookkeeping Spreadsheet",
  "Guest Feedback Form",
  "Welcome and Thank You Card Bundle",
  "Promotional Marketing Flyers",
];

export function Bonus() {
  const { format } = useCurrency();
  return (
    <section className="bg-background py-20 sm:py-28">
      <div className="mx-auto grid max-w-none items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <img src="/images/bnb/Image8_eBook_converted.webp" alt="Airbnb Host Bundle - Bonus eBook" loading="lazy" width={1024} height={1024}
          className="rounded-3xl border border-border/60 bg-white p-2 shadow-card transition-transform duration-700 hover:scale-105" />
        <div>
          <span
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium"
            style={{ backgroundColor: "color-mix(in oklab, #C2785C 18%, transparent)", color: "#C2785C" }}
          >
            <Gift className="h-3.5 w-3.5" />
            Bonus Included
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold leading-[1.2] tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Bonus eBook: Skyrocket Your Airbnb Success
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            The eBook covers the tactics top-rated hosts use: pricing strategy, how to get more 5-star reviews, and how to grow direct bookings so you're not dependent on Airbnb's platform. Comes with 42 Reels templates and a 9-tab bookkeeping spreadsheet.
          </p>
          <ul className="mt-8 grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2">
            {bonuses.map((b) => (
              <li key={b} className="flex items-start gap-3 text-base leading-relaxed text-foreground">
                <Check className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <a href="/checkout" className="mt-8 inline-flex w-full sm:w-auto items-center justify-center whitespace-nowrap rounded-full bg-primary px-7 py-3 text-base font-semibold text-primary-foreground shadow-soft transition hover:scale-[1.02] hover:bg-primary/90">
            Download the Full Bundle for {format(9)}
          </a>
        </div>
      </div>
    </section>
  );
}
