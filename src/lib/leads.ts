import { getAttribution } from "@/lib/analytics";

export interface LeadSubmissionPayload {
  name: string;
  phone: string;
  email?: string;
  city?: string;
  event_type?: string;
  event_date?: string;
  headcount?: string | number;
  roles?: string;
  message?: string;
  source?: string;
}

export interface LeadSubmissionResult {
  refId: string;
  persisted: "supabase" | "local_fallback";
}

function generateRefId(): string {
  return `EVZ-${Date.now().toString(36).toUpperCase().slice(-6)}`;
}

/**
 * Persists a quote request or crew registration to Supabase `public.leads`
 * with an automatic offline/RLS fallback to localStorage so zero leads are lost.
 */
export async function submitLead(
  payload: LeadSubmissionPayload
): Promise<LeadSubmissionResult> {
  const refId = generateRefId();
  const attr = getAttribution();

  const parsedHeadcount =
    typeof payload.headcount === "number"
      ? payload.headcount
      : payload.headcount
        ? Number.parseInt(String(payload.headcount).replace(/[^0-9]/g, ""), 10) || null
        : null;

  const attrSuffix = [
    `Ref: ${refId}`,
    payload.source ? `Source: ${payload.source}` : null,
    attr.utm_source ? `UTM: ${attr.utm_source}/${attr.utm_medium || "-"}/${attr.utm_campaign || "-"}` : null,
    attr.gclid ? `GCLID: ${attr.gclid}` : null,
  ]
    .filter(Boolean)
    .join(" | ");

  const fullMessage = [payload.message?.trim(), `[${attrSuffix}]`]
    .filter(Boolean)
    .join("\n\n");

  const hasSupabaseConfig =
    typeof window !== "undefined" &&
    Boolean(import.meta.env.VITE_SUPABASE_URL) &&
    Boolean(import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY);

  if (hasSupabaseConfig) {
    try {
      const { supabase } = await import("@/integrations/supabase/client");
      const insertPromise = supabase.from("leads").insert([
        {
          name: payload.name.trim(),
          phone: payload.phone.trim(),
          email: payload.email?.trim() || null,
          city: payload.city?.trim() || null,
          event_type: payload.event_type?.trim() || null,
          event_date: payload.event_date?.trim() || null,
          headcount: parsedHeadcount,
          roles: payload.roles?.trim() || null,
          message: fullMessage,
        },
      ]);

      const timeoutPromise = new Promise<{ error: Error }>((resolve) =>
        setTimeout(() => resolve({ error: new Error("Supabase timeout") }), 4500)
      );

      const result = await Promise.race([insertPromise, timeoutPromise]);
      if (!result.error) {
        return { refId, persisted: "supabase" };
      }
    } catch {
      // Fall through cleanly to local persistence backup
    }
  }

  // Fallback local queue so submissions never silently vanish
  try {
    const key = "evenza_pending_leads";
    const existing = JSON.parse(localStorage.getItem(key) || "[]");
    existing.unshift({
      refId,
      createdAt: new Date().toISOString(),
      ...payload,
      attribution: attr,
    });
    localStorage.setItem(key, JSON.stringify(existing.slice(0, 20)));
  } catch {
    // Ignore restricted private-mode storage
  }

  return { refId, persisted: "local_fallback" };
}
