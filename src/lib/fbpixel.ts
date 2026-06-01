// Facebook Pixel helper.
// Replace FB_PIXEL_ID with your actual Pixel ID from Meta Events Manager.
export const FB_PIXEL_ID = "YOUR_PIXEL_ID";

declare global {
  interface Window {
    fbq?: ((...args: unknown[]) => void) & { callMethod?: unknown; queue?: unknown[]; loaded?: boolean; version?: string; push?: unknown };
    _fbq?: unknown;
  }
}

export function initFbPixel(pixelId: string = FB_PIXEL_ID) {
  if (typeof window === "undefined") return;
  if (!pixelId || pixelId === "YOUR_PIXEL_ID") return;
  if (window.fbq) return;

  /* eslint-disable */
  (function (f: any, b: Document, e: string, v: string) {
    let n: any;
    let t: HTMLScriptElement;
    let s: HTMLScriptElement | null;
    if (f.fbq) return;
    n = f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    };
    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = true;
    n.version = "2.0";
    n.queue = [];
    t = b.createElement(e) as HTMLScriptElement;
    t.async = true;
    t.src = v;
    s = b.getElementsByTagName(e)[0] as HTMLScriptElement | null;
    s?.parentNode?.insertBefore(t, s);
  })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
  /* eslint-enable */

  (window.fbq as ((...args: unknown[]) => void) | undefined)?.("init", pixelId);
  (window.fbq as ((...args: unknown[]) => void) | undefined)?.("track", "PageView");
}

export function fbTrack(event: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined" || !window.fbq) return;
  window.fbq("track", event, params);
}
