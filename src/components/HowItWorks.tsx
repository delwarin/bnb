import { useCurrency } from "@/contexts/CurrencyContext";
const steps = [
  { n: 1, title: "Purchase", body: "Complete your secure checkout" },
  { n: 2, title: "Download", body: "Get instant access to PDF with links" },
  { n: 3, title: "Customize", body: "Edit in Canva (Free or Pro)" },
  { n: 4, title: "Launch", body: "Start using your new assets" },
];

export function HowItWorks() {
  const { format } = useCurrency();
  return (
    <section className="py-20 sm:py-28" style={{ backgroundColor: "#FAF8F5" }}>
      <div className="mx-auto max-w-none px-8 sm:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold leading-[1.2] tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            How It Works
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">Get started in minutes with instant digital access</p>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-8 lg:grid-cols-4">
          {steps.map((s) => (
            <div key={s.n} className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full font-display text-xl font-bold text-white" style={{ backgroundColor: "#C2785C" }}>
                {s.n}
              </div>
              <h4 className="mt-5 font-display text-xl font-semibold text-foreground">{s.title}</h4>
              <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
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
