import JSZip from "jszip";
import { supabase } from "@/integrations/supabase/client";

export const BUNDLE_FILES: { name: string; label: string }[] = [
  { name: "welcome-book.pdf", label: "Airbnb Welcome Book" },
  { name: "cleaning-checklists.pdf", label: "Cleaning Checklists" },
  { name: "house-signs.pdf", label: "House Signs Pack" },
  { name: "social-media-kit.pdf", label: "Social Media Kit" },
  { name: "pnl-tracker.pdf", label: "P&L Tracker" },
];

export async function downloadAllAsZip(): Promise<void> {
  const zip = new JSZip();

  await Promise.all(
    BUNDLE_FILES.map(async (file) => {
      const { data, error } = await supabase.storage
        .from("bundle-files")
        .createSignedUrl(file.name, 120);
      if (error || !data?.signedUrl) {
        throw new Error(error?.message ?? `Could not fetch ${file.name}`);
      }
      const res = await fetch(data.signedUrl);
      if (!res.ok) throw new Error(`Failed to download ${file.name}`);
      const blob = await res.blob();
      zip.file(file.name, blob);
    }),
  );

  const zipBlob = await zip.generateAsync({ type: "blob" });
  const url = URL.createObjectURL(zipBlob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "bnb-host-bundle.zip";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
