"use client";

import { useState, useEffect } from "react";
import Step1 from "./Step1";
import Step2 from "./Step2";
import Step3 from "./Step3";

export type MapFormData = {
  // Step 1
  city: string;
  lat: number | null;
  lon: number | null;
  date: string;
  hour: number;
  minute: number;
  ampm: "AM" | "PM";
  occasion: string;
  customOccasion: string;
  name: string;
  // Step 2 — Tier 1
  mapType: "zenith" | "fullsky" | "both";
  theme: string;
  titleOption: string;
  customTitle: string;
  wishingText: string;
  // Step 2 — per-map customization (suffix = zenith | fullsky | both)
  [key: string]: any;
};

// Preview lives here (not inside Step2) so the generated poster survives
// Step 2 ↔ Step 3 navigation: no recompute on "back", and Step 3 can show it.
export type PreviewState = {
  images:  Record<string, string>;  // { zenith: b64, fullsky: b64 }
  titles:  Record<string, string>;
  wishing: Record<string, string>;
  generated: boolean;
  stale: boolean;                   // design changed after generate → needs re-render
};

export const INITIAL_PREVIEW: PreviewState = {
  images: {}, titles: {}, wishing: {}, generated: false, stale: false,
};

const INITIAL: MapFormData = {
  city: "",
  lat: null,
  lon: null,
  date: "",
  hour: 12,
  minute: 0,
  ampm: "AM",   // 12:00 AM = midnight — matches the "pick midnight" hint in Step 1
  occasion: "Birthday",
  customOccasion: "",
  name: "",
  mapType: "both",
  theme: "Dark Navy",
  titleOption: "AI",
  customTitle: "",
  wishingText: "",
};

const STEPS = ["Your moment", "Your style", "Preview & pay"];

const STORAGE_KEY = "uts_customize_data";
const STEP_KEY    = "uts_customize_step";

// Plans the homepage can deep-link to via /customize?plan=…
const VALID_PLANS: MapFormData["mapType"][] = ["zenith", "fullsky", "both"];

function planFromSearch(search: string): MapFormData["mapType"] | null {
  const raw = new URLSearchParams(search).get("plan");
  return raw && (VALID_PLANS as string[]).includes(raw)
    ? (raw as MapFormData["mapType"])
    : null;
}

export default function CustomizeFlow() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<MapFormData>(INITIAL);
  // In-memory only (previews are multi-MB → not persisted to sessionStorage).
  const [preview, setPreview] = useState<PreviewState>(INITIAL_PREVIEW);

  // ── Restore saved state on mount ───────────────────────────
  useEffect(() => {
    try {
      const savedData = sessionStorage.getItem(STORAGE_KEY);
      const savedStep = sessionStorage.getItem(STEP_KEY);
      if (savedData) {
        const parsed = JSON.parse(savedData);
        setData((d: MapFormData) => ({ ...d, ...parsed }));
      }
      if (savedStep) {
        setStep(Number(savedStep));
      }
    } catch {}

    // ── Honour /customize?plan=… from the homepage CTAs ───────
    // Applied AFTER the session restore: clicking "Get Your Sky" is the
    // visitor's most recent explicit choice, so it must win — otherwise a
    // ₹99 CTA silently keeps the pricier "both" plan.
    const plan = planFromSearch(window.location.search);
    if (plan) {
      setData((d: MapFormData) => ({ ...d, mapType: plan }));
      // Consume the param so a later refresh can't stomp a deliberate
      // in-flow change (pick zenith → switch to both → refresh → stays both).
      // Other params (e.g. Razorpay's) are preserved.
      try {
        const rest = new URLSearchParams(window.location.search);
        rest.delete("plan");
        const qs = rest.toString();
        window.history.replaceState({}, "", window.location.pathname + (qs ? `?${qs}` : ""));
      } catch {}
    }

    // Razorpay redirect overrides saved step
    const params = new URLSearchParams(window.location.search);
    if (params.get("rzp_order_id") || params.get("rzp_payment_id")) {
      setStep(2);
    }
  }, []);

  // ── Persist on every change ────────────────────────────────
  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {}
  }, [data]);

  useEffect(() => {
    try {
      sessionStorage.setItem(STEP_KEY, String(step));
    } catch {}
    // Each step starts at the top — otherwise the scroll position carries over
    // (e.g. from the bottom of Step 2 you'd land mid-way down Step 3, past the
    // poster preview and onto the email fields).
    window.scrollTo({ top: 0, left: 0 });
  }, [step]);

  const update = (fields: Partial<MapFormData>) =>
    setData((d: MapFormData) => ({ ...d, ...fields }));

  const resetFlow = () => {
    setData(INITIAL);
    setPreview(INITIAL_PREVIEW);
    setStep(0);
    try {
      sessionStorage.removeItem(STORAGE_KEY);
      sessionStorage.removeItem(STEP_KEY);
    } catch {}

    // Reset PostHog funnel event gates for a fresh flow.
    try {
      const keys = [
        "uts_ph_personal_context_entered",
        "uts_ph_message_completed_any",
        "uts_ph_preview_generated",
        "uts_ph_payment_initiated_pending",
        "uts_ph_payment_success_sent",
        "uts_pending_order",   // Step3's closed-checkout watcher
      ];
      for (const k of keys) sessionStorage.removeItem(k);
    } catch {}
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "radial-gradient(ellipse at top, #1B2D4F 0%, #080E1A 60%)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "80px 24px 48px",
    }}>

      {/* Progress bar — matches content width */}
      <div style={{ width: "100%", maxWidth: "560px", marginBottom: "48px", transition: "max-width 0.4s ease" }}>
        {/* Step labels */}
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
          {STEPS.map((label, i) => (
            <span key={i} style={{
              fontSize: "12px",
              fontWeight: i === step ? 700 : 400,
              color: i === step ? "#C8A96E" : i < step ? "rgba(200,169,110,0.5)" : "rgba(138,175,212,0.35)",
              letterSpacing: "0.3px",
              transition: "color 0.3s",
            }}>
              {label}
            </span>
          ))}
        </div>
        {/* Track */}
        <div style={{
          height: "2px",
          background: "rgba(255,255,255,0.08)",
          borderRadius: "2px",
          overflow: "hidden",
        }}>
          <div style={{
            height: "100%",
            width: `${((step + 1) / STEPS.length) * 100}%`,
            background: "linear-gradient(90deg, #C8A96E, #E0C080)",
            borderRadius: "2px",
            transition: "width 0.4s ease",
          }} />
        </div>
      </div>

      {/* Step content — wider on step 2 for preview panel */}
      <div style={{ width: "100%", maxWidth: "560px", transition: "max-width 0.4s ease" }}>
        {step === 0 && (
          <Step1
            data={data}
            update={update}
            onNext={() => setStep(1)}
          />
        )}
        {step === 1 && (
          <Step2
            data={data}
            update={update}
            preview={preview}
            setPreview={setPreview}
            onBack={() => setStep(0)}
            onNext={() => setStep(2)}
          />
        )}
        {step === 2 && (
          <Step3
            data={data}
            update={update}
            preview={preview}
            setPreview={setPreview}
            onBack={() => setStep(1)}
            onReset={resetFlow}
          />
        )}
      </div>

    </div>
  );
}
