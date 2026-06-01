import { Clock, ShieldCheck, PenTool, Sparkles, Share2, FileText } from "lucide-react";
import { useCurrency } from "@/contexts/CurrencyContext";

export function Features() {
  const { format } = useCurrency();
  const features = [
    { icon: Clock, title: "Set Up Your Property This Afternoon", body: "Open a template, swap your property name and WiFi password, export. No blank canvas, no hours lost." },
    { icon: ShieldCheck, title: "Costs Less Than One Hour of Design Work", body: `A designer charges ${format(75)}-${format(150)}/hr. This bundle is a one-time price you use across every property you own.` },
    { icon: PenTool, title: "No Design Experience Required", body: "Change the color, font, or text in free Canva. If you can click and type, you can make these your own." },
    { icon: Sparkles, title: "Guests Notice the Difference", body: "A printed Welcome Book and clear house signs make guests feel taken care of, and that shows up in your reviews." },
    { icon: Share2, title: "Every Template You Need, in One Place", body: "Welcome Books, Signs, Checklists, Social Media, Trackers. No hunting through five different marketplaces." },
    { icon: FileText, title: "Know What Your Property Actually Earns", body: "The P&L tracker and social calendar turn your hosting into a business you can measure and grow." },
  ];
  return (
    <section
      className="py-20 sm:py-28"
      style={{ background: "linear-gradient(120deg, #f9f3ef 0%, #fbf8f5 45%, #fcfcfc 100%)" }}
    >
      <div className="mx-auto max-w-none px-8 sm:px-12">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="font-display text-3xl font-bold leading-[1.2] tracking-tight text-foreground sm:text-4xl lg:whitespace-nowrap lg:text-[2.75rem]">
            What Does a Top-Rated Airbnb Actually Look Like?
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            It has a proper Welcome Book, clear signs, a clean turnover system, and a social presence. This bundle gives you all of it in one download.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="group rounded-2xl border border-border/60 px-10 pt-[30px] pb-[30px] transition duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-card"
              style={{ backgroundColor: "#fdfaf6" }}
            >
              <div className="flex items-start gap-4 sm:block">
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition group-hover:scale-110"
                  style={{ backgroundColor: "color-mix(in oklab, #C2785C 18%, transparent)", color: "#C2785C" }}
                >
                  <f.icon className="h-6 w-6" />
                </span>
                <h3 className="font-display text-[24px] font-semibold leading-snug text-foreground sm:mt-6">{f.title}</h3>
              </div>
              <p className="mt-3 text-[18px] leading-relaxed text-muted-foreground">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
