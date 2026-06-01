import { FileText } from "lucide-react";
import { useCurrency } from "@/contexts/CurrencyContext";
type Item = {
  number: number;
  title: string;
  body: string;
  features: string[];
  img: string;
};

const items: Item[] = [
  {
    number: 1, title: "Printable Welcome Book (20 Pages)", img: "/images/bnb/Image2_Welcome_Book_converted.webp",
    body: "Guests who feel informed and welcomed leave better reviews. This 20-page book answers every question before they think to ask: house rules, local recommendations, WiFi, check-out steps, and more.",
    features: ["Table of Contents", "House Rules and Guidelines", "Local Area Guide", "WiFi and Access Instructions", "Emergency Contacts", "Check-Out Instructions", "Property Highlights", "Restaurant and Activity Recommendations", "Guest Feedback Page", "Available in A4 and US Letter"],
  },
  {
    number: 2, title: "House Signs and Decor Bundle (62 Signs)", img: "/images/bnb/Image4_Signs_Bundle_converted.webp",
    body: "62 signs that cover every corner of your property: WiFi, checkout reminders, kitchen rules, bathroom labels, do-not-disturb, and more. Print at home or at any print shop.",
    features: ["WiFi Password Signs", "Checkout Reminder Signs", "Welcome Signs", "House Rules Signs", "Bathroom and Kitchen Labels", "Do Not Disturb Signs", "Emergency Info Signs", "Available in A4, 8.5x11, 8x10, 5x7", "62 Total Designs"],
  },
  {
    number: 3, title: "Social Media Kit (80+ Templates)", img: "/images/bnb/Image6_Social_Media_converted.webp",
    body: "Direct bookings mean you're not dependent on Airbnb's algorithm. These 80+ templates make it easy to post consistently: promotions, reviews, seasonal posts, and more.",
    features: ["80+ Instagram Post Templates", "Instagram Story Templates", "Facebook Cover Photos", "Story Highlight Icons", "Promotional Post Templates", "Review Post Templates", "Seasonal Campaign Posts", "All Editable in Canva"],
  },
  {
    number: 4, title: "Digital Interactive Welcome Book (19 Pages)", img: "/images/bnb/Image3_Digital_Welcome_converted.webp",
    body: "The version guests open on their phone the moment they arrive. Every link is clickable: tap to call, tap to connect to WiFi, tap to navigate. YouTube setup tutorial included.",
    features: ["Clickable Interactive PDF", "Mobile-Optimized Layout", "House Rules and Local Guide", "Tap-to-Call Emergency Contacts", "Tap-to-Open WiFi", "Airbnb Check-In Link Ready", "YouTube Tutorial Included", "19 Editable Pages", "Available in Canva and PDF"],
  },
  {
    number: 5, title: "Cleaning and Inventory Checklists (25+ Pages)", img: "/images/bnb/Image5_Checklists_converted.webp",
    body: "Bad reviews from missed cleaning details cost you bookings. These checklists cover every room, every turnover, so nothing gets skipped whether you clean yourself or hand it to a cleaner.",
    features: ["Guest Turnover Checklist", "Deep Clean Checklist", "Staging Checklist", "Inventory Checklist", "Room-by-Room Sections", "Seasonal Maintenance List", "Supply Restock Tracker", "25+ Pages Total", "Available in A4 and US Letter"],
  },
  {
    number: 6, title: "Profit and Loss Property Tracker", img: "/images/bnb/Image7_Property_Tracker_converted.webp",
    body: "Most hosts don't know if they're actually profitable. They just hope. This Google Sheets tracker tells you exactly what each property earns, costs, and nets, month by month.",
    features: ["Income and Expense Tracking", "Monthly Revenue Dashboard", "Property Comparison View", "Annual Overview Dashboard", "5-Year Projections", "Automated Calculations", "Social Media Calendar Sheet", "9 Pre-Built Tabs", "Works with Free Google Sheets"],
  },
  {
    number: 7, title: "Welcome and Thank You Card Bundle", img: "/images/bnb/Image9_Postcards_converted.webp",
    body: "A small touch that sticks with guests long after checkout. Leave a printed Welcome Card on arrival and a Thank You Card at the end of their stay. Guests remember hosts who go the extra mile.",
    features: ["Welcome Card Designs", "Thank You Card Designs", "20 Total Card Templates", "Print-Ready Layouts", "Multiple Style Options", "Editable Text and Colors", "Works with Any Print Shop", "Available in Canva"],
  },
  {
    number: 8, title: "Business Card Bundle", img: "/images/bnb/Image_Business_Cards_converted.webp",
    body: "Hand these out at local restaurants, tour companies, and networking events. Every referral partner who has your card on hand is a booking channel that doesn't cost you a platform fee.",
    features: ["Multiple Professional Designs", "Front and Back Layouts", "QR Code Ready", "Contact Info Templates", "Social Media Handles", "Print-Ready Format", "Editable in Free Canva"],
  },
  {
    number: 9, title: "Welcome Letters and Letterhead", img: "/images/bnb/Image_Welcome_Letters_converted.webp",
    body: "A branded welcome letter sets the tone before guests even unpack. Use it as a printed page in your Welcome Book or email it ahead of arrival with check-in details and house rules.",
    features: ["Branded Letterhead Templates", "Welcome Letter Templates", "Pre-Arrival Email Format", "Check-In Instructions Layout", "Multiple Style Options", "Editable in Free Canva"],
  },
  {
    number: 10, title: "Promotional Marketing Flyers", img: "/images/bnb/Image_Marketing_Flyers_converted.webp",
    body: "Pin these at local cafes, tourist offices, and coworking spaces. One well-placed flyer in a high-traffic spot can bring direct bookings without paying Airbnb's service fee.",
    features: ["Property Promotion Flyers", "Seasonal Offer Templates", "Multiple Layout Options", "QR Code and Link Ready", "Print-Ready Sizes", "Editable in Free Canva"],
  },
];

export function WhatsInside() {
  const { format } = useCurrency();
  return (
    <section id="whats-inside" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-none px-8 sm:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <span
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium"
            style={{ backgroundColor: "color-mix(in oklab, #C2785C 18%, transparent)", color: "#C2785C" }}
          >
            <FileText className="h-3.5 w-3.5" />
            Inside Your Bundle
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold leading-[1.2] tracking-tight text-foreground sm:text-4xl lg:whitespace-nowrap lg:text-[2.75rem]">
            Everything in the Airbnb Host Bundle
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Every template is editable in free Canva. Change the text, colors, and logo to match your property.
          </p>
        </div>

        <div className="mt-16 space-y-20">
          {items.map((item, idx) => (
            <div key={item.number} className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${idx % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <div className="relative">
                <img src={item.img} alt={item.title} loading="lazy" width={1024} height={1024}
                  className="rounded-3xl border border-border/60 bg-white p-2 shadow-card transition-transform duration-700 hover:scale-105" />
              </div>
              <div>
                <h3 className="flex items-center gap-3 font-display text-3xl font-bold text-foreground sm:text-4xl">
                  <span
                    className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full font-display text-base font-semibold"
                    style={{ backgroundColor: "color-mix(in oklab, #C2785C 18%, transparent)", color: "#C2785C" }}
                  >
                    {item.number}
                  </span>
                  <span>{item.title}</span>
                </h3>
                <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{item.body}</p>
                <ul className="mt-8 grid gap-y-7 gap-x-6 sm:grid-cols-2">
                  {item.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 rounded-lg p-2 text-base leading-relaxed text-foreground transition-colors hover:bg-[#faf8f5]">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="mt-1 h-5 w-5 flex-shrink-0 text-primary">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a href="/checkout" className="inline-flex w-full sm:w-auto items-center justify-center whitespace-nowrap rounded-full bg-primary px-7 py-3 text-base font-semibold text-primary-foreground shadow-soft transition hover:scale-[1.02] hover:bg-primary/90">
            Download the Full Bundle for {format(9)}
          </a>
        </div>
      </div>
    </section>
  );
}
