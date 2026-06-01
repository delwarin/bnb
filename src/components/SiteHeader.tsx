import { Home, ChevronDown, DollarSign, IndianRupee } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useCurrency } from "@/contexts/CurrencyContext";

export function SiteHeader() {
  const [isAuthed, setIsAuthed] = useState(false);
  const { currency, setCurrency, symbol } = useCurrency();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setIsAuthed(!!data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setIsAuthed(!!session);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-white">
      <div className="mx-auto flex h-16 max-w-none items-center justify-between px-4 sm:px-5 lg:px-[50px]">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Home className="h-5 w-5" />
          </span>
          <span className="font-display text-xl font-bold tracking-tight text-foreground">
            Airbnb Host Bundle
          </span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
          <a href="#whats-inside" className="hover:text-foreground">What's Inside</a>
          <a href="#reviews" className="hover:text-foreground">Reviews</a>
          <a href="#faq" className="hover:text-foreground">FAQ</a>
        </nav>
        <div className="flex items-center gap-4 text-sm">
          <div ref={menuRef} className="relative">
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="flex items-center gap-1 text-muted-foreground hover:text-foreground"
            >
              <span>{symbol} {currency}</span>
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {open && (
              <div className="absolute right-0 top-full z-50 mt-2 w-32 rounded-xl border border-border/60 bg-white p-1 shadow-lg">
                {(["USD", "INR"] as const).map((c) => {
                  const Icon = c === "USD" ? DollarSign : IndianRupee;
                  const active = currency === c;
                  return (
                    <button
                      key={c}
                      type="button"
                      onClick={() => { setCurrency(c); setOpen(false); }}
                      className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm ${active ? "bg-muted text-foreground" : "text-foreground hover:bg-muted/60"}`}
                    >
                      <Icon className="h-4 w-4 text-muted-foreground" />
                      <span>{c}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
          <Link
            to={isAuthed ? "/dashboard" : "/login"}
            className="hidden font-medium text-foreground hover:text-primary sm:inline"
          >
            {isAuthed ? "My Dashboard" : "Login"}
          </Link>
        </div>
      </div>
    </header>
  );
}
