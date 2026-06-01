import { Package } from "lucide-react";
import { useCurrency } from "@/contexts/CurrencyContext";
const row1 = [
  "/images/bnb/Image2_Welcome_Book_converted.webp",
  "/images/bnb/Image3_Digital_Welcome_converted.webp",
  "/images/bnb/Image4_Signs_Bundle_converted.webp",
  "/images/bnb/Image5_Checklists_converted.webp",
  "/images/bnb/Image6_Social_Media_converted.webp",
  "/images/bnb/Image7_Property_Tracker_converted.webp",
];

const row2 = [
  "/images/bnb/Image8_eBook_converted.webp",
  "/images/bnb/Image9_Postcards_converted.webp",
  "/images/bnb/Image_Business_Cards_converted.webp",
  "/images/bnb/Image_Welcome_Letters_converted.webp",
  "/images/bnb/Image_Marketing_Flyers_converted.webp",
  "/images/bnb/Image10_Edit_Templates_converted.webp",
];

function MarqueeRow({ images, direction = "left" }: { images: string[]; direction?: "left" | "right" }) {
  const loop = [...images, ...images];
  return (
    <div className="group relative overflow-hidden">
      <div
        className="flex w-max gap-6"
        style={{
          animation: `${direction === "left" ? "marquee-left" : "marquee-right"} 60s linear infinite`,
        }}
      >
        {loop.map((src, i) => (
          <div key={i} className="h-64 w-64 flex-shrink-0 overflow-hidden rounded-2xl shadow-card sm:h-72 sm:w-72">
            <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function TemplatesMarquee() {
  const { format } = useCurrency();
  return (
    <section
      className="py-20 sm:py-28"
      style={{ background: "linear-gradient(120deg, #f9f3ef 0%, #fbf8f5 45%, #fcfcfc 100%)" }}
    >
      <style>{`
        @keyframes marquee-left {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes marquee-right {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }
      `}</style>
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <span
          className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium"
          style={{ backgroundColor: "color-mix(in oklab, #C2785C 18%, transparent)", color: "#C2785C" }}
        >
          <Package className="h-3.5 w-3.5" />
          Inside the Bundle
        </span>
        <h2 className="mt-5 font-display text-4xl font-bold leading-[1.15] text-foreground sm:text-5xl">
          500+ Templates. One Download.
        </h2>
        <p className="mt-5 text-lg text-muted-foreground">
          Everything you need to set up your Airbnb: designed, formatted, and ready to edit.
        </p>
      </div>

      <div className="mt-14 space-y-6">
        <MarqueeRow images={row1} direction="left" />
        <MarqueeRow images={row2} direction="right" />
      </div>

      <div className="mt-12 text-center px-6 sm:px-0">
        <a
          href="/checkout"
          className="inline-flex w-full sm:w-auto items-center justify-center whitespace-nowrap rounded-full bg-primary px-7 py-3 text-base font-semibold text-primary-foreground shadow-soft transition hover:scale-[1.02] hover:bg-primary/90"
        >
          Download the Full Bundle for {format(9)}
        </a>
      </div>
    </section>
  );
}
