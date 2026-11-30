// Analytics, Consent Mode v2, UTM/gclid Attribution & Core Web Vitals Helper

export interface AttributionData {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  gclid?: string;
  landing_path?: string;
  referrer?: string;
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

const ATTRIBUTION_KEY = "evenza_attribution";
const CONSENT_KEY = "evenza_analytics_consent";

export function captureAttribution(): AttributionData {
  if (typeof window === "undefined") return {};
  try {
    const existingRaw = sessionStorage.getItem(ATTRIBUTION_KEY);
    const existing: AttributionData = existingRaw ? JSON.parse(existingRaw) : {};
    const params = new URLSearchParams(window.location.search);
    const fresh: AttributionData = {
      ...existing,
      landing_path: existing.landing_path || window.location.pathname,
      referrer: existing.referrer || (document.referrer || "direct"),
    };
    const keys: (keyof AttributionData)[] = [
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_content",
      "utm_term",
      "gclid",
    ];
    for (const key of keys) {
      const val = params.get(key);
      if (val) fresh[key] = val.slice(0, 120);
    }
    sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(fresh));
    return fresh;
  } catch {
    return {};
  }
}

export function getAttribution(): AttributionData {
  if (typeof window === "undefined") return {};
  try {
    const raw = sessionStorage.getItem(ATTRIBUTION_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function observeCoreWebVitals(): void {
  if (typeof window === "undefined" || typeof PerformanceObserver === "undefined") return;
  try {
    let reportedLcp = false;
    const lcpObs = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const last = entries[entries.length - 1];
      if (last && !reportedLcp) {
        reportedLcp = true;
        trackEvent("web_vital", { metric_name: "LCP", value_ms: Math.round(last.startTime) });
      }
    });
    lcpObs.observe({ type: "largest-contentful-paint", buffered: true });

    let clsTotal = 0;
    const clsObs = new PerformanceObserver((list) => {
      for (const entry of list.getEntries() as (PerformanceEntry & { hadRecentInput?: boolean; value?: number })[]) {
        if (!entry.hadRecentInput && typeof entry.value === "number") {
          clsTotal += entry.value;
        }
      }
    });
    clsObs.observe({ type: "layout-shift", buffered: true });

    window.addEventListener(
      "pagehide",
      () => {
        trackEvent("web_vital", { metric_name: "CLS", value_score: Number(clsTotal.toFixed(4)) });
        lcpObs.disconnect();
        clsObs.disconnect();
      },
      { once: true }
    );
  } catch {
    // Browser lacks specific PerformanceObserver entry type
  }
}

export function updateAnalyticsConsent(granted: boolean): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(CONSENT_KEY, granted ? "granted" : "denied");
    if (typeof window.gtag === "function") {
      window.gtag("consent", "update", {
        analytics_storage: granted ? "granted" : "denied",
        ad_storage: "denied",
      });
    }
  } catch {
    // Ignore storage restriction
  }
}

export function initTelemetry(): void {
  if (typeof window === "undefined") return;
  captureAttribution();

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
  }

  let storedConsent = "denied";
  try {
    storedConsent = localStorage.getItem(CONSENT_KEY) || "denied";
  } catch {
    storedConsent = "denied";
  }

  window.gtag("consent", "default", {
    analytics_storage: storedConsent === "granted" ? "granted" : "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    wait_for_update: 500,
  });

  // Load Google Analytics 4 only when VITE_GA4_ID is configured by owner
  const ga4Id = import.meta.env.VITE_GA4_ID as string | undefined;
  if (ga4Id && /^G-[A-Z0-9]+$/i.test(ga4Id) && !document.getElementById("evenza-ga4-script")) {
    const s = document.createElement("script");
    s.id = "evenza-ga4-script";
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`;
    document.head.appendChild(s);
    window.gtag("js", new Date());
    window.gtag("config", ga4Id, { send_page_view: true });
  }

  observeCoreWebVitals();
}

export function trackEvent(eventName: string, params: Record<string, unknown> = {}): void {
  try {
    if (typeof window === "undefined") return;
    const attribution = getAttribution();
    const payload = {
      ...attribution,
      ...params,
      page_path: window.location.pathname,
      timestamp: new Date().toISOString(),
    };
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: eventName, ...payload });

    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, payload);
    }
  } catch {
    // Telemetry errors must never disrupt UX
  }
}

export const Analytics = {
  formSubmit: (formName: string, meta: Record<string, unknown> = {}) => {
    trackEvent("generate_lead", { form_name: formName, ...meta });
  },
  clickWhatsApp: (source: string, prefillText?: string) => {
    trackEvent("click_whatsapp", { source, prefill_length: prefillText?.length || 0 });
  },
  clickCall: (source: string, phone: string) => {
    trackEvent("click_call", { source, phone });
  },
  clickEmail: (source: string) => {
    trackEvent("click_email", { source });
  },
  viewServicePage: (service: string, city?: string) => {
    trackEvent("view_service_page", { service, city: city || "Jaipur" });
  },
};
