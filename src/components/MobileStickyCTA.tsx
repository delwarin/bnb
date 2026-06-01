import { Download } from "lucide-react";
import { useCurrency } from "@/contexts/CurrencyContext";

export function MobileStickyCTA() {
  const { format } = useCurrency();
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 px-4 py-3 shadow-[0_-8px_24px_-12px_rgba(0,0,0,0.15)] backdrop-blur lg:hidden">
      <div className="mx-auto flex max-w-md items-center justify-between gap-3">
        <div className="flex items-baseline gap-2">
          <span className="font-display text-lg text-muted-foreground line-through">{format(297)}</span>
          <span className="font-display text-2xl font-bold text-foreground">{format(9)} only</span>
        </div>
        <a
          href="/checkout"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-soft transition hover:bg-primary/90"
        >
          <Download className="h-4 w-4" /> Get Access
        </a>
      </div>
    </div>
  );
}
