import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, CreditCard, Banknote, Lock, Check, ShoppingCart, Loader2, FileArchive } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { downloadAllAsZip } from "@/lib/download-bundle";
import { useCurrency } from "@/contexts/CurrencyContext";
import reelsUpsell from "@/assets/reels-upsell.png";
import incomeUpsell from "@/assets/income-upsell.png";
import { SiteHeader } from "@/components/SiteHeader";
import { fbTrack } from "@/lib/fbpixel";

export const Route = createFileRoute("/checkout")({
  component: CheckoutPage,
  head: () => ({
    meta: [
      { title: "Checkout — Airbnb Host Bundle ($9)" },
      { name: "description", content: "Complete your order for the 500+ template Airbnb Host Bundle. Pay by card or cash on delivery." },
      { name: "robots", content: "noindex" },
    ],
  }),
});

type Step = 1 | 2;
type PaymentMethod = "card" | "cod";

const COUNTRIES: string[] = ["Afghanistan","Albania","Algeria","Andorra","Angola","Antigua and Barbuda","Argentina","Armenia","Australia","Austria","Azerbaijan","Bahamas","Bahrain","Bangladesh","Barbados","Belarus","Belgium","Belize","Benin","Bhutan","Bolivia","Bosnia and Herzegovina","Botswana","Brazil","Brunei","Bulgaria","Burkina Faso","Burundi","Cabo Verde","Cambodia","Cameroon","Canada","Central African Republic","Chad","Chile","China","Colombia","Comoros","Congo","Costa Rica","Croatia","Cuba","Cyprus","Czechia","Denmark","Djibouti","Dominica","Dominican Republic","Ecuador","Egypt","El Salvador","Equatorial Guinea","Eritrea","Estonia","Eswatini","Ethiopia","Fiji","Finland","France","Gabon","Gambia","Georgia","Germany","Ghana","Greece","Grenada","Guatemala","Guinea","Guinea-Bissau","Guyana","Haiti","Honduras","Hungary","Iceland","India","Indonesia","Iran","Iraq","Ireland","Israel","Italy","Jamaica","Japan","Jordan","Kazakhstan","Kenya","Kiribati","Kuwait","Kyrgyzstan","Laos","Latvia","Lebanon","Lesotho","Liberia","Libya","Liechtenstein","Lithuania","Luxembourg","Madagascar","Malawi","Malaysia","Maldives","Mali","Malta","Marshall Islands","Mauritania","Mauritius","Mexico","Micronesia","Moldova","Monaco","Mongolia","Montenegro","Morocco","Mozambique","Myanmar","Namibia","Nauru","Nepal","Netherlands","New Zealand","Nicaragua","Niger","Nigeria","North Korea","North Macedonia","Norway","Oman","Pakistan","Palau","Palestine","Panama","Papua New Guinea","Paraguay","Peru","Philippines","Poland","Portugal","Qatar","Romania","Russia","Rwanda","Saint Kitts and Nevis","Saint Lucia","Saint Vincent and the Grenadines","Samoa","San Marino","Sao Tome and Principe","Saudi Arabia","Senegal","Serbia","Seychelles","Sierra Leone","Singapore","Slovakia","Slovenia","Solomon Islands","Somalia","South Africa","South Korea","South Sudan","Spain","Sri Lanka","Sudan","Suriname","Sweden","Switzerland","Syria","Taiwan","Tajikistan","Tanzania","Thailand","Timor-Leste","Togo","Tonga","Trinidad and Tobago","Tunisia","Turkey","Turkmenistan","Tuvalu","Uganda","Ukraine","United Arab Emirates","United Kingdom","United States","Uruguay","Uzbekistan","Vanuatu","Vatican City","Venezuela","Vietnam","Yemen","Zambia","Zimbabwe"];

function CheckoutPage() {
  const navigate = useNavigate();
  const { format } = useCurrency();
  const [step, setStep] = useState<Step>(1);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [addReels, setAddReels] = useState(false);
  const [addSheet, setAddSheet] = useState(false);
  const [coupon, setCoupon] = useState("");
  const [payment, setPayment] = useState<PaymentMethod>("card");
  const [zipping, setZipping] = useState(false);

  async function handleZipDownload() {
    setZipping(true);
    try {
      await downloadAllAsZip();
      toast.success("Downloading bundle as ZIP…");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not build ZIP.");
    } finally {
      setZipping(false);
    }
  }

  const [contact, setContact] = useState({ name: "", email: "", phone: "", password: "" });
  const [card, setCard] = useState({ number: "", exp: "", cvc: "", country: "United States", zip: "" });
  const [shipping, setShipping] = useState({ address: "", city: "", state: "", zip: "", country: "United States" });

  const basePrice = 9;
  const upsellPrice = 9;
  const sheetPrice = 9;
  const codFee = 2;
  const subtotal = basePrice + (addReels ? upsellPrice : 0) + (addSheet ? sheetPrice : 0);
  const vat = subtotal * 0.2;
  const total = subtotal + vat + (payment === "cod" ? codFee : 0);

  function handleStep1(e: React.FormEvent) {
    e.preventDefault();
    if (!contact.name || !contact.email || !contact.phone || contact.password.length < 6) return;
    setStep(2);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    try {
      const redirectUrl = `${window.location.origin}/dashboard`;
      let userId: string | undefined;

      // 1. Try signing in first (handles returning customers in one click)
      const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
        email: contact.email,
        password: contact.password,
      });

      if (signInData?.session) {
        userId = signInData.user?.id;
      } else {
        // 2. Not an existing user — sign up
        const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
          email: contact.email,
          password: contact.password,
          options: {
            emailRedirectTo: redirectUrl,
            data: { full_name: contact.name, phone: contact.phone },
          },
        });

        if (signUpError) {
          if (signUpError.message.toLowerCase().includes("already")) {
            toast.error("This email is registered. Please use your existing password.");
          } else {
            toast.error(signUpError.message);
          }
          setSubmitting(false);
          return;
        }

        userId = signUpData?.user?.id;

        // If no session yet (email confirmation required), force sign-in to get one for RLS
        if (!signUpData?.session && userId) {
          const { data: postSignUp } = await supabase.auth.signInWithPassword({
            email: contact.email,
            password: contact.password,
          });
          if (postSignUp?.user?.id) userId = postSignUp.user.id;
        }
      }

      if (!userId) {
        toast.error(signInError?.message || "Could not create your account. Please try again.");
        setSubmitting(false);
        return;
      }

      // Ensure session is fully ready before inserting (RLS needs auth.uid())
      await supabase.auth.getSession();

      // 2. Build order items
      const items: Array<{ name: string; qty: number; price: number }> = [
        { name: "BNB Hosting Bundle", qty: 1, price: basePrice },
      ];
      if (addReels) items.push({ name: "BNB Reels Pack", qty: 1, price: upsellPrice });
      if (addSheet) items.push({ name: "BNB Income & Expense Sheet", qty: 1, price: sheetPrice });

      // 3. Insert order
      const { error: orderError } = await supabase.from("orders").insert({
        user_id: userId,
        email: contact.email,
        full_name: contact.name,
        phone: contact.phone,
        items,
        subtotal,
        vat,
        cod_fee: payment === "cod" ? codFee : 0,
        total,
        payment_method: payment,
        shipping_address: payment === "cod" ? shipping : null,
        status: "paid",
      });
      if (orderError) {
        toast.error(`Order failed: ${orderError.message}`);
        setSubmitting(false);
        return;
      }

      fbTrack("Purchase", {
        value: total,
        currency: "USD",
        content_ids: items.map((i: { id?: string; name?: string }) => i.id ?? i.name),
        content_type: "product",
        num_items: items.length,
      });
      setSubmitted(true);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong");
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-background">
        <SiteHeader />
        <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-20 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Check className="h-8 w-8" />
          </div>
          <h1 className="mt-6 font-display text-4xl font-bold text-foreground">Order Confirmed</h1>
          <p className="mt-3 text-muted-foreground">
            Thanks, {contact.name.split(" ")[0] || "friend"}! A confirmation has been sent to{" "}
            <span className="font-medium text-foreground">{contact.email}</span>.
          </p>
          <div className="mt-8 w-full rounded-2xl border border-border bg-card p-6 text-left shadow-card">
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Payment method</span>
              <span className="font-medium text-foreground">
                {payment === "card" ? "Credit / Debit Card" : "Cash on Delivery"}
              </span>
            </div>
            <div className="mt-2 flex justify-between text-sm text-muted-foreground">
              <span>Total charged</span>
              <span className="font-medium text-foreground">${total.toFixed(2)}</span>
            </div>
            {payment === "cod" && (
              <p className="mt-4 rounded-lg bg-accent/40 p-3 text-xs text-foreground">
                Pay ${total.toFixed(2)} in cash to the courier on delivery in {shipping.country}.
              </p>
            )}
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleZipDownload}
              disabled={zipping}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-base font-semibold text-primary-foreground shadow-soft transition hover:bg-primary/90 disabled:opacity-60"
            >
              {zipping ? <Loader2 className="h-5 w-5 animate-spin" /> : <FileArchive className="h-5 w-5" />}
              Download All Files (ZIP)
            </button>
            <Link
              to="/dashboard"
              className="inline-flex items-center justify-center rounded-full border border-border bg-background px-7 py-4 text-base font-semibold text-foreground transition hover:bg-secondary"
            >
              Go to Your Dashboard
            </Link>
          </div>
          <Link
            to="/"
            className="mt-3 text-sm text-muted-foreground hover:text-foreground"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="mx-auto max-w-5xl px-4 py-10">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to site
        </Link>

        <div className="mt-6 overflow-hidden rounded-3xl border border-border bg-card shadow-card">
          <div className="bg-[#6b6b6b] px-6 py-5 text-center">
            <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
              Get Access For {format(9)}
            </h1>
          </div>

          <div className="grid gap-0 lg:grid-cols-2">
            {/* Left: product preview */}
            <div className="hidden bg-secondary/40 p-8 lg:block">
              <img
                src="/images/bnb/Image1_Hero_v2_converted.webp"
                alt="500+ Ultimate Airbnb Host Bundle"
                className="rounded-2xl border border-border/60 bg-white p-2"
              />
              <div className="mt-6 rounded-2xl border border-border bg-card p-5">
                <h3 className="font-display text-lg font-bold text-foreground">You're saving {format(1700)}+</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Bonuses delivered instantly. Get full access right away.
                </p>
              </div>
            </div>

            {/* Right: checkout form */}
            <div className="p-6 sm:p-8">
              {/* Stepper */}
              <div className="grid grid-cols-2 border-b border-border pb-3 text-center">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className={`text-sm font-semibold transition ${
                    step === 1 ? "text-[#6b6b6b]" : "text-muted-foreground"
                  }`}
                >
                  <div>Step #1</div>
                  <div className="text-xs font-normal">Contact Details</div>
                </button>
                <div
                  className={`text-sm font-semibold ${
                    step === 2 ? "text-[#6b6b6b]" : "text-muted-foreground"
                  }`}
                >
                  <div>Step #2</div>
                  <div className="text-xs font-normal">Billing Info</div>
                </div>
              </div>
              <div className="grid grid-cols-2">
                <div className={`h-1 ${step >= 1 ? "bg-[#6b6b6b]" : "bg-border"}`} />
                <div className={`h-1 ${step >= 2 ? "bg-[#6b6b6b]" : "bg-border"}`} />
              </div>

              {step === 1 && (
                <form onSubmit={handleStep1} className="mt-6 space-y-4">
                  <input
                    required
                    value={contact.name}
                    onChange={(e) => setContact({ ...contact, name: e.target.value })}
                    placeholder="Full Name..."
                    className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
                  />
                  <input
                    required
                    type="email"
                    value={contact.email}
                    onChange={(e) => setContact({ ...contact, email: e.target.value })}
                    placeholder="Email Address..."
                    className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
                  />
                  <input
                    required
                    type="tel"
                    value={contact.phone}
                    onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                    placeholder="Phone Number..."
                    className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
                  />
                  <input
                    required
                    type="password"
                    minLength={6}
                    value={contact.password}
                    onChange={(e) => setContact({ ...contact, password: e.target.value })}
                    placeholder="Create a password (min 6 chars)..."
                    className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
                  />
                  <p className="text-xs text-muted-foreground">
                    We'll create your account so you can access your downloads anytime.
                  </p>
                  <button
                    type="submit"
                    className="w-full cursor-pointer rounded-lg bg-[#6b6b6b] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#5a5a5a]"
                  >
                    Go To Step #2
                  </button>
                  <p className="text-center text-xs text-muted-foreground">
                    We Respect Your Privacy &amp; Information.
                  </p>
                </form>
              )}

              {step === 2 && (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
                  >
                    <ArrowLeft className="h-3 w-3" /> Edit Contact Details
                  </button>

                  {/* Upsell */}
                  <label
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border-2 border-dashed p-4 text-sm transition ${
                      addReels ? "border-primary bg-accent/40" : "border-border bg-secondary/20"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={addReels}
                      onChange={(e) => setAddReels(e.target.checked)}
                      className="mt-1 h-4 w-4 accent-primary"
                    />
                    <span className="block">
                      <span className="font-semibold text-foreground">25 BNB Reels Pack</span>{" "}
                      <span className="font-semibold text-primary">— One Time Offer +{format(upsellPrice)}:</span>{" "}
                      <span className="text-xs leading-relaxed text-muted-foreground">
                        Boost your BNB Host Bundle content strategy with our{" "}
                        <span className="font-semibold text-foreground">Airbnb Instagram Reels Bundle</span>, now available as{" "}
                        <span className="font-semibold text-foreground">editable Canva templates</span> designed to look clean and modern. This exclusive collection includes more than{" "}
                        <span className="font-semibold text-foreground">15 ready-made reel templates</span> created specifically for Airbnb hosts, VRBO owners, realtors, and vacation rental businesses. With content focused on{" "}
                        <span className="font-semibold text-foreground">property showcases, booking promotions, guest highlights</span> and{" "}
                        <span className="font-semibold text-foreground">rental updates</span>, these templates are perfect for improving your{" "}
                        <span className="font-semibold text-foreground">social media presence</span> and making your listings stand out.
                      </span>
                      <img
                        src={reelsUpsell}
                        alt="Airbnb Instagram Video Reels — Canva template pack preview"
                        loading="lazy"
                        width={1024}
                        height={1024}
                        className="mt-4 w-full rounded-lg border border-border/60"
                      />
                    </span>
                  </label>

                  <label
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border-2 border-dashed p-4 text-sm transition ${
                      addSheet ? "border-primary bg-accent/40" : "border-border bg-secondary/20"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={addSheet}
                      onChange={(e) => setAddSheet(e.target.checked)}
                      className="mt-1 h-4 w-4 accent-primary"
                    />
                    <span className="block">
                      <span className="font-semibold text-foreground">BNB Income &amp; Expense Sheet</span>{" "}
                      <span className="font-semibold text-primary">— One Time Offer +{format(sheetPrice)}:</span>{" "}
                      <span className="text-xs leading-relaxed text-muted-foreground">
                        Simplify your BNB rental bookkeeping with our{" "}
                        <span className="font-semibold text-foreground">Airbnb Income and Expense Spreadsheet</span>, now available as an{" "}
                        <span className="font-semibold text-foreground">editable Google Sheets template</span> designed to stay clean and easy to manage. This practical tracker includes more than{" "}
                        <span className="font-semibold text-foreground">7 organised tabs</span> created specifically for Airbnb hosts, vacation rental owners, landlords, and property managers. With sections for{" "}
                        <span className="font-semibold text-foreground">income tracking, expense logging, monthly overviews</span> and{" "}
                        <span className="font-semibold text-foreground">property dashboards</span>, this template is perfect for improving your{" "}
                        <span className="font-semibold text-foreground">rental management system</span> and keeping your finances organised.
                      </span>
                      <img
                        src={incomeUpsell}
                        alt="Ultimate Airbnb Income + Expenses Google Sheets template preview"
                        loading="lazy"
                        width={1024}
                        height={1024}
                        className="mt-4 w-full rounded-lg border border-border/60"
                      />
                    </span>
                  </label>

                  {/* Payment method */}
                  <div>
                    <h3 className="mb-2 text-sm font-semibold text-foreground">Payment Method</h3>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setPayment("card")}
                        className={`flex flex-col items-center gap-1 rounded-xl border-2 p-3 text-xs font-medium transition ${
                          payment === "card"
                            ? "border-primary bg-accent/40 text-foreground"
                            : "border-border text-muted-foreground hover:border-primary/50"
                        }`}
                      >
                        <CreditCard className="h-5 w-5" />
                        Credit / Debit Card
                      </button>
                      <button
                        type="button"
                        onClick={() => setPayment("cod")}
                        className={`flex flex-col items-center gap-1 rounded-xl border-2 p-3 text-xs font-medium transition ${
                          payment === "cod"
                            ? "border-primary bg-accent/40 text-foreground"
                            : "border-border text-muted-foreground hover:border-primary/50"
                        }`}
                      >
                        <Banknote className="h-5 w-5" />
                        Cash on Delivery
                      </button>
                    </div>
                  </div>

                  {/* Card fields */}
                  {payment === "card" && (
                    <div className="space-y-3">
                      <div>
                        <label className="text-xs font-medium text-foreground">Card number</label>
                        <input
                          required
                          inputMode="numeric"
                          value={card.number}
                          onChange={(e) => setCard({ ...card, number: e.target.value })}
                          placeholder="1234 1234 1234 1234"
                          className="mt-1 w-full rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs font-medium text-foreground">Expiration</label>
                          <input
                            required
                            value={card.exp}
                            onChange={(e) => setCard({ ...card, exp: e.target.value })}
                            placeholder="MM / YY"
                            className="mt-1 w-full rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-medium text-foreground">Security code</label>
                          <input
                            required
                            value={card.cvc}
                            onChange={(e) => setCard({ ...card, cvc: e.target.value })}
                            placeholder="CVC"
                            className="mt-1 w-full rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs font-medium text-foreground">Country</label>
                          <select
                            value={card.country}
                            onChange={(e) => setCard({ ...card, country: e.target.value })}
                            className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-3 text-sm outline-none focus:border-primary"
                          >
                            <option>United States</option>
                            <option>Canada</option>
                            <option>United Kingdom</option>
                            <option>Australia</option>
                            <option>Other</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-xs font-medium text-foreground">ZIP code</label>
                          <input
                            required
                            value={card.zip}
                            onChange={(e) => setCard({ ...card, zip: e.target.value })}
                            placeholder="12345"
                            className="mt-1 w-full rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* COD fields */}
                  {payment === "cod" && (
                    <div className="space-y-3 rounded-xl border border-border bg-secondary/20 p-4">
                      <p className="text-xs text-muted-foreground">
                        Pay in cash to the courier on delivery. A ${codFee.toFixed(2)} handling fee applies.
                      </p>
                      <select
                        required
                        value={shipping.country}
                        onChange={(e) => setShipping({ ...shipping, country: e.target.value })}
                        className="w-full rounded-lg border border-border bg-background px-3 py-3 text-sm outline-none focus:border-primary"
                      >
                        <option value="">Select country...</option>
                        {COUNTRIES.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                  )}

                  {/* Coupon code */}
                  <div className="flex items-stretch gap-2">
                    <input
                      type="text"
                      value={coupon}
                      onChange={(e) => setCoupon(e.target.value)}
                      placeholder="Enter Coupon Code"
                      className="flex-1 rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
                    />
                    <button
                      type="button"
                      className="rounded-lg border border-border bg-background px-5 text-sm font-semibold text-foreground transition hover:border-primary hover:text-primary"
                    >
                      Apply
                    </button>
                  </div>

                  {/* Order Summary */}
                  <div className="pt-2">
                    <div className="relative mb-3 text-center">
                      <span className="relative z-10 bg-card px-3 text-sm font-medium text-foreground">
                        Order Summary
                      </span>
                      <span className="absolute left-0 right-0 top-1/2 -z-0 h-px bg-border" />
                    </div>
                    <div className="grid grid-cols-[1fr_80px_90px] gap-2 border-b border-border pb-2 text-xs font-bold uppercase tracking-wide text-foreground">
                      <span>Item</span>
                      <span className="text-center">Quantity</span>
                      <span className="text-right">Amount</span>
                    </div>
                    <div className="grid grid-cols-[1fr_80px_90px] items-center gap-2 border-b border-border py-3 text-sm">
                      <span className="font-medium text-foreground">BNB Hosting Bundle</span>
                      <span className="text-center text-primary">1</span>
                      <span className="text-right font-semibold text-primary">{format(basePrice, { decimals: 2 })}</span>
                    </div>
                    {addReels && (
                      <div className="grid grid-cols-[1fr_80px_90px] items-center gap-2 border-b border-border py-3 text-sm">
                        <span className="font-medium text-foreground">BNB Reels Pack</span>
                        <span className="text-center text-primary">1</span>
                        <span className="text-right font-semibold text-primary">{format(upsellPrice, { decimals: 2 })}</span>
                      </div>
                    )}
                    {addSheet && (
                      <div className="grid grid-cols-[1fr_80px_90px] items-center gap-2 border-b border-border py-3 text-sm">
                        <span className="font-medium text-foreground">BNB Income &amp; Expense Sheet</span>
                        <span className="text-center text-primary">1</span>
                        <span className="text-right font-semibold text-primary">{format(sheetPrice, { decimals: 2 })}</span>
                      </div>
                    )}
                    <div className="grid grid-cols-[1fr_80px_90px] items-center gap-2 border-b border-border py-3 text-sm">
                      <span className="font-bold text-foreground">Order Subtotal</span>
                      <span />
                      <span className="text-right font-semibold text-primary">{format(subtotal, { decimals: 2 })}</span>
                    </div>
                    <div className="grid grid-cols-[1fr_80px_90px] items-center gap-2 border-b border-border py-3 text-sm">
                      <span className="font-bold text-foreground">VAT (20%)</span>
                      <span />
                      <span className="text-right font-semibold text-primary">{format(vat, { decimals: 2 })}</span>
                    </div>
                    {payment === "cod" && (
                      <div className="grid grid-cols-[1fr_80px_90px] items-center gap-2 border-b border-border py-3 text-sm">
                        <span className="font-bold text-foreground">COD Handling Fee</span>
                        <span />
                        <span className="text-right font-semibold text-primary">{format(codFee, { decimals: 2 })}</span>
                      </div>
                    )}
                    <div className="grid grid-cols-[1fr_80px_90px] items-center gap-2 py-4 text-sm">
                      <span className="font-bold text-foreground">Order Total</span>
                      <span />
                      <span className="text-right font-bold text-primary">{format(total, { decimals: 2 })}</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#6b6b6b] px-5 py-4 text-base font-semibold text-white shadow-soft transition hover:bg-[#5a5a5a]"
                  >
                    <ShoppingCart className="h-5 w-5" />
                    {payment === "cod" ? "Place Order (Cash on Delivery)" : "Complete Order"}
                  </button>
                  <p className="flex items-center justify-center gap-1 text-center text-xs text-muted-foreground">
                    <Lock className="h-3 w-3" /> 100% Secure &amp; Safe Payments
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
