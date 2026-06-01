import { useCurrency } from "@/contexts/CurrencyContext";
import { Sparkles } from "lucide-react";
export function WhyHostsChoose() {
  const { format } = useCurrency();
  return (
    <section
      className="py-20 sm:py-28"
      style={{ background: "linear-gradient(180deg, transparent 0%, color-mix(in oklab, var(--primary) 20%, transparent) 100%)" }}
    >
      <div className="mx-auto max-w-none px-8 sm:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <span
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium"
            style={{ backgroundColor: "color-mix(in oklab, #C2785C 18%, transparent)", color: "#C2785C" }}
          >
            <Sparkles className="h-3.5 w-3.5" />
            Why This Bundle
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold leading-[1.2] tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Why Hosts Choose This Bundle
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            One download. Every template your Airbnb needs, from the first guest impression to the end-of-month profit report.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-4xl rounded-3xl border border-border/60 bg-white p-2 shadow-card">
          <img
            src="/images/bnb/Image_Why_This_Bundle_converted.webp"
            alt="Why Hosts Choose This Bundle - 500+ Templates, Instant Download, Edit in Canva"
            loading="lazy"
            width={1024}
            height={1024}
            className="h-auto w-full rounded-2xl"
          />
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
