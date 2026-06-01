export function Testimonials() {
  return (
    <section id="reviews" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-none px-8 sm:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold leading-[1.2] tracking-tight text-foreground sm:text-4xl lg:text-5xl">What Hosts Are Saying</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">Real reviews from Airbnb hosts who've used the bundle</p>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          <img src="/images/bnb/testimonials-1.png" alt="Real user reviews and results 1" loading="lazy" className="w-full rounded-2xl shadow-soft" />
          <img src="/images/bnb/testimonials-2.png" alt="Real user reviews and results 2" loading="lazy" className="w-full rounded-2xl shadow-soft" />
        </div>
      </div>
    </section>
  );
}
