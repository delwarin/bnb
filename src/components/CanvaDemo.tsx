import { PlayCircle } from "lucide-react";

export function CanvaDemo() {
  return (
    <section className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-none px-8 sm:px-12">
        <div className="mx-auto max-w-5xl text-center">
          <span
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium"
            style={{ backgroundColor: "color-mix(in oklab, #C2785C 18%, transparent)", color: "#C2785C" }}
          >
            <PlayCircle className="h-3.5 w-3.5" />
            See It In Action
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold leading-[1.2] tracking-tight text-foreground sm:text-4xl lg:whitespace-nowrap lg:text-[2.75rem]">
            Watch How Fast You Can Customize These in Canva
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Open a template, change the text, swap your colors, export. Watch the whole process, start to finish, in under two minutes.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-4xl rounded-3xl border border-border/60 bg-white p-2 shadow-card">
          <img
            src="/images/bnb/Image10_Edit_Templates_converted.webp"
            alt="Airbnb Host Bundle - Edit Templates Easily in Free Canva"
            loading="lazy"
            width={1024}
            height={1024}
            className="h-auto w-full rounded-2xl"
          />
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href="/checkout"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-primary px-7 py-3 text-base font-semibold text-primary-foreground shadow-soft transition hover:scale-[1.02] hover:bg-primary/90"
          >
            Download the Full Bundle for $9
          </a>
        </div>
      </div>
    </section>
  );
}
