import { Heart, Gift, Sparkles } from "lucide-react";
import { useCurrency } from "@/contexts/CurrencyContext";
const highlights = [
  {
    title: "Printable Welcome Book (20 Pages)",
    body: "House rules, local guide, WiFi details, emergency contacts, check-out instructions, and a guest feedback page. Print it, leave it on the table, done.",
  },
  {
    title: "Digital Interactive Welcome Book (19 Pages)",
    body: "A clickable PDF guests open on their phone. Tap to call, tap to get WiFi, tap to review. YouTube tutorial included.",
  },
  {
    title: "Cleaning and Inventory Checklists (25+ Pages)",
    body: "Covers every room, every turnover. Guest checklist, deep clean checklist, staging checklist, and a supply restock tracker.",
  },
];

const alsoIncluded = [
  "Business Card Bundle (Multiple Designs)",
  "Social Media Kit (80+ Posts and Stories)",
  "House Signs and Decor Bundle (62 Signs)",
  "Welcome Letters and Letterhead",
  "Bonus eBook: Skyrocket Your Airbnb Success",
  "Welcome and Thank You Card Bundle",
  "Promotional Marketing Flyers",
  "Guest Feedback Form",
];

export function WhatsIncluded() {
  const { format } = useCurrency();
  return (
    <section
      className="py-20 sm:py-28"
      style={{ background: "linear-gradient(120deg, #f9f3ef 0%, #fbf8f5 45%, #fcfcfc 100%)" }}
    >
      <div className="mx-auto max-w-none px-8 sm:px-12">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div className="space-y-8">
            <div>
              <span
                className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium"
                style={{ backgroundColor: "color-mix(in oklab, #C2785C 18%, transparent)", color: "#C2785C" }}
              >
                <Heart className="h-3.5 w-3.5" />
                What's Included
              </span>
              <h2 className="mt-5 font-display text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl">
                500+ Templates. Everything Listed.
              </h2>
            </div>
            {highlights.map((h) => (
              <div key={h.title} className="flex gap-4">
                <span
                  className="mt-1 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full"
                  style={{ backgroundColor: "color-mix(in oklab, #C2785C 18%, transparent)", color: "#C2785C" }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-foreground">{h.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-muted-foreground">{h.body}</p>
                </div>
              </div>
            ))}

            <div className="mt-8 border-t border-border/60 pt-8">
              <h3 className="flex items-center gap-2 font-display text-2xl font-semibold text-foreground">
                <Gift className="h-6 w-6" style={{ color: "#C2785C" }} />
                Also Included
              </h3>
              <ul className="mt-5 grid gap-y-4 gap-x-6 sm:grid-cols-2">
                {alsoIncluded.map((label) => (
                  <li key={label} className="flex items-start gap-2.5 text-base text-foreground">
                    <Sparkles className="mt-1 h-5 w-5 flex-shrink-0" style={{ color: "#C2785C" }} />
                    <span>{label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:mt-24 lg:sticky lg:top-24">
            <img
              src="/images/bnb/Image_Whats_Included_converted.webp"
              alt="Airbnb Host Bundle - What's Included Overview"
              loading="lazy"
              className="w-full rounded-3xl border border-border/60 bg-white p-2 shadow-card"
            />
          </div>
        </div>

        <div className="mt-14 text-center">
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
