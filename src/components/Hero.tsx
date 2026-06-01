import { PlayCircle, Check, Star } from "lucide-react";
import { useCurrency } from "@/contexts/CurrencyContext";

const bullets = [
  "A 20-page Welcome Book guests actually read",
  "62 House Signs in 4 print sizes, ready to hang",
  "25+ Cleaning and Staging Checklists, room by room",
  "Editable in free Canva on any device",
];

export function Hero() {
  const { format } = useCurrency();
  return (
    <section style={{ background: "linear-gradient(120deg, #f9f3ef 0%, #fbf8f5 45%, #fcfcfc 100%)" }}>
      <div className="mx-auto grid max-w-none gap-12 px-6 py-16 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-[50px] lg:py-24">
        <div className="text-center lg:text-left">
          <div className="mb-3 flex items-center justify-center gap-1 lg:justify-start">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} className="h-6 w-6 fill-[#f5b400] text-[#f5b400]" />
            ))}
          </div>
          <img
            src="/images/bnb/hero-testimonial.jpg"
            alt="Customer Testimonial"
            width={520}
            height={180}
            className="mx-auto w-[calc(100%-2rem)] max-w-md rounded-xl sm:w-full lg:mx-0"
          />

          <h1 className="mt-8 font-display text-[1.875rem] font-bold leading-[1.3] tracking-tight text-foreground sm:text-[2.5rem] sm:leading-[1.2] lg:text-[3.25rem]">
            Stop Losing 5-Star Guests to a{" "}
            <span className="text-highlight">Poorly Set Up</span> Property
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-[1.0625rem] leading-[1.8] text-muted-foreground sm:text-lg sm:leading-relaxed lg:mx-0">
            Most hosts lose repeat bookings because they look unprofessional, not because
            of their space. This bundle gives you a 20-page Welcome Book, 62 House Signs,
            25+ Checklists, a Social Media Kit, and a P&amp;L Tracker in one download.
          </p>

          <ul className="mx-auto mt-8 grid max-w-xl gap-3 sm:grid-cols-2 sm:text-left lg:mx-0">
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-3 text-sm text-foreground">
                <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                <span className="flex-1 text-center sm:text-left">{b}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center lg:justify-start">
            <a
              href="/checkout"
              className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-full bg-primary px-7 py-3 text-base font-semibold text-primary-foreground shadow-soft transition hover:scale-[1.02] hover:bg-primary/90 sm:w-auto"
            >
              Download the Full Bundle for {format(9)}
            </a>
            <a
              href="#whats-inside"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-card px-7 py-3 text-base font-medium text-foreground transition sm:w-auto"
            >
              <PlayCircle className="h-5 w-5" /> See What's Inside
            </a>
          </div>

          <p className="mt-4 text-xs text-muted-foreground">
            Instant download • Works with free Canva • One-time payment
          </p>
        </div>

        <div className="relative -mx-2 sm:-mx-4 lg:mx-0">
          <div className="absolute -right-4 -top-4 z-10 hidden h-28 w-28 items-center justify-center rounded-full bg-card shadow-card ring-1 ring-border md:flex">
            <div className="text-center">
              <div className="font-display text-3xl font-bold text-primary">500+</div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground">Templates</div>
            </div>
          </div>
          <img
            src="/images/bnb/Image1_Hero_v2_converted.webp"
            alt="Airbnb Host Bundle - 500+ Templates"
            width={1280}
            height={1280}
            className="w-full rounded-3xl border border-border/60 bg-white p-2 shadow-card"
          />
        </div>
      </div>

      <div className="border-y border-border/60 py-8">
        <div className="mx-auto flex max-w-none flex-wrap items-center justify-center gap-x-10 gap-y-4 px-4 text-sm font-medium text-muted-foreground">
          <span className="uppercase tracking-wider text-muted-foreground">Works on every platform you host on</span>
          <span className="flex items-center gap-2 text-foreground">
            <img src="https://cdn.simpleicons.org/airbnb/FF5A5F" alt="Airbnb" className="h-5 w-5" /> Airbnb
          </span>
          <span className="flex items-center gap-2 text-foreground">
            <img src="https://cdn.simpleicons.org/bookingdotcom/003580" alt="Booking.com" className="h-5 w-5" /> Booking.com
          </span>
          <span className="flex items-center gap-2 text-foreground">
            <span className="flex h-5 w-5 items-center justify-center rounded bg-[#3D52A1] text-[10px] font-bold text-white">VP</span> VRBO
          </span>
          <span className="flex items-center gap-2 text-foreground">
            <img src="https://cdn.simpleicons.org/expedia/000099" alt="Expedia" className="h-5 w-5" /> Expedia
          </span>
          <span className="flex items-center gap-2 text-foreground">
            <img src="https://cdn.simpleicons.org/tripadvisor/00AF87" alt="TripAdvisor" className="h-5 w-5" /> TripAdvisor
          </span>
        </div>
      </div>
    </section>
  );
}
