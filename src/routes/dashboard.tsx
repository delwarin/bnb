import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Download, Loader2, LogOut, FileText, FileArchive } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { downloadAllAsZip } from "@/lib/download-bundle";

export const Route = createFileRoute("/dashboard")({
  component: DashboardPage,
  head: () => ({
    meta: [
      { title: "Your Dashboard — BNB Host Bundle" },
      { name: "description", content: "Download your Airbnb Host Bundle files." },
      { name: "robots", content: "noindex" },
    ],
  }),
});

const FILES: { name: string; label: string; description: string }[] = [
  { name: "welcome-book.pdf", label: "Airbnb Welcome Book", description: "Branded guest welcome guide template." },
  { name: "cleaning-checklists.pdf", label: "Cleaning Checklists", description: "Turnover checklists for spotless stays." },
  { name: "house-signs.pdf", label: "House Signs Pack", description: "Printable signs for kitchen, bath, Wi-Fi & more." },
  { name: "social-media-kit.pdf", label: "Social Media Kit", description: "Captions and post templates for promotions." },
  { name: "pnl-tracker.pdf", label: "P&L Tracker", description: "Income & expense tracker for hosts." },
];

interface OrderRow {
  id: string;
  total: number;
  status: string;
  created_at: string;
  payment_method: string;
  items: Array<{ name: string; qty: number; price: number }>;
}

function DashboardPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [downloading, setDownloading] = useState<string | null>(null);
  const [zipping, setZipping] = useState(false);

  useEffect(() => {
    (async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate({ to: "/login" });
        return;
      }
      setEmail(session.user.email ?? "");
      const { data, error } = await supabase
        .from("orders")
        .select("id,total,status,created_at,payment_method,items")
        .order("created_at", { ascending: false });
      if (error) toast.error(error.message);
      else setOrders((data ?? []) as OrderRow[]);
      setLoading(false);
    })();
  }, [navigate]);

  const hasPaidOrder = orders.some((o) => o.status === "paid");

  async function handleDownload(fileName: string) {
    setDownloading(fileName);
    const { data, error } = await supabase.storage
      .from("bundle-files")
      .createSignedUrl(fileName, 60);
    setDownloading(null);
    if (error || !data?.signedUrl) {
      toast.error(error?.message ?? "Could not generate download link.");
      return;
    }
    window.open(data.signedUrl, "_blank");
  }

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

  async function handleLogout() {
    await supabase.auth.signOut();
    navigate({ to: "/" });
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-warm">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-warm py-10">
      <div className="mx-auto max-w-5xl px-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">← Back to site</Link>
            <h1 className="mt-2 font-display text-3xl font-bold text-foreground">Your Dashboard</h1>
            <p className="text-sm text-muted-foreground">Signed in as {email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground hover:bg-secondary"
          >
            <LogOut className="h-4 w-4" /> Log out
          </button>
        </div>

        {!hasPaidOrder ? (
          <div className="mt-8 rounded-2xl border border-border bg-card p-8 text-center shadow-card">
            <h2 className="font-display text-xl font-bold text-foreground">No active order yet</h2>
            <p className="mt-2 text-sm text-muted-foreground">Get the bundle to unlock your downloads.</p>
            <Link
              to="/checkout"
              className="mt-5 inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
            >
              Get the bundle
            </Link>
          </div>
        ) : (
          <>
            <div className="mt-8 rounded-2xl border border-border bg-card shadow-card">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-6 py-4">
                <div>
                  <h2 className="font-display text-xl font-bold text-foreground">Your downloads</h2>
                  <p className="text-xs text-muted-foreground">Click to download — links are valid for 60 seconds.</p>
                </div>
                <button
                  onClick={handleZipDownload}
                  disabled={zipping}
                  className="inline-flex items-center gap-2 rounded-lg bg-foreground px-4 py-2 text-xs font-semibold text-primary-foreground hover:bg-foreground/90 disabled:opacity-60"
                >
                  {zipping ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileArchive className="h-4 w-4" />}
                  Download all (ZIP)
                </button>
              </div>
              <ul className="divide-y divide-border">
                {FILES.map((file) => (
                  <li key={file.name} className="flex items-center justify-between gap-4 px-6 py-4">
                    <div className="flex items-start gap-3">
                      <FileText className="mt-0.5 h-5 w-5 text-primary" />
                      <div>
                        <p className="text-sm font-semibold text-foreground">{file.label}</p>
                        <p className="text-xs text-muted-foreground">{file.description}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDownload(file.name)}
                      disabled={downloading === file.name}
                      className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-60"
                    >
                      {downloading === file.name ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Download className="h-4 w-4" />
                      )}
                      Download
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 rounded-2xl border border-border bg-card shadow-card">
              <div className="border-b border-border px-6 py-4">
                <h2 className="font-display text-xl font-bold text-foreground">Order history</h2>
              </div>
              <ul className="divide-y divide-border">
                {orders.map((o) => (
                  <li key={o.id} className="px-6 py-4 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-foreground">
                        {new Date(o.created_at).toLocaleDateString()} — {o.payment_method.toUpperCase()}
                      </span>
                      <span className="font-semibold text-primary">${Number(o.total).toFixed(2)}</span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {o.items.map((i) => `${i.name} ×${i.qty}`).join(" · ")}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
