import { useCurrency } from "@/contexts/CurrencyContext";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "Do I need Canva Pro to use these?", a: "No. Every template works in the free version of Canva. Pro is not required to edit, customize, or export any of the files." },
  { q: "How do I get the files after I buy?", a: "Right after checkout you receive an email with a master PDF. Every template links straight to Canva so you can start editing immediately." },
  { q: "Can I change the colors, fonts, and text?", a: "Yes. Everything is fully editable in Canva: text, colors, fonts, and images. Match your brand in minutes." },
  { q: "Can I use this for more than one property?", a: "Yes. Use the bundle across every property you host. No per-listing fees and no extra licenses." },
  { q: "What exactly is in the bundle?", a: "500+ templates including a 20-page Welcome Book, 19-page digital welcome guide, 62 house signs, 25+ checklists, 80+ social media posts, P&L tracker, and the bonus eBook." },
  { q: "What's your refund policy?", a: "Because this is a digital product with instant access, all sales are final. If you have any issue accessing your files, reach out and we'll fix it." },
];

export function FAQ() {
  const { format } = useCurrency();
  return (
    <section id="faq" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold leading-[1.2] tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">Everything you need to know before you buy</p>
        </div>
        <Accordion type="single" collapsible className="mt-12 w-full space-y-6">
          {faqs.map((f, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="rounded-2xl border border-border/60 bg-white px-10 shadow-soft"
            >
              <AccordionTrigger className="py-6 my-4 text-left font-display text-lg font-semibold text-foreground transition-colors hover:bg-[#faf8f5] hover:no-underline -mx-10 px-10">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="pb-9 text-base text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <div className="mt-12 text-center">
          <a href="/checkout" className="inline-flex w-full sm:w-auto items-center justify-center whitespace-nowrap rounded-full bg-primary px-7 py-3 text-base font-semibold text-primary-foreground shadow-soft transition hover:scale-[1.02] hover:bg-primary/90">
            Download the Full Bundle for {format(9)}
          </a>
        </div>
      </div>
    </section>
  );
}
