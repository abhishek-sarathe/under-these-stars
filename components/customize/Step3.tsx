"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import type { MapFormData, PreviewState } from "./CustomizeFlow";
import posthog from "posthog-js";
import ReviewForm from "@/components/ReviewForm";
import { formatMinorAmount } from "@/lib/pricing";
import { usePricing } from "@/lib/usePricing";
import { buildPreviewBody } from "@/lib/previewPayload";
import { GoldIcon } from "./GoldIcon";
type Props = {
  data: MapFormData;
  update: (fields: Partial<MapFormData>) => void;
  preview: PreviewState;
  setPreview: React.Dispatch<React.SetStateAction<PreviewState>>;
  onBack: () => void;
  onReset: () => void;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

// Closing the Razorpay sheet is not proof the buyer didn't pay: a UPI payment
// made in another app can be confirmed by the bank minutes later. So the last
// order opened in checkout is remembered (per tab) and re-checked until it
// resolves — see the "closed checkout" watcher in Step3.
const PENDING_ORDER_KEY = "uts_pending_order";
const RESUME_MAX_MS     = 2 * 60 * 60 * 1000; // resume watching on return within 2h
const WATCH_FAST_MS     = 2 * 60 * 1000;      // first 2 min: check every 4s…
const WATCH_MAX_MS      = 30 * 60 * 1000;     // …then every 15s, for up to 30 min

function rememberPendingOrder(id: string) {
  try { sessionStorage.setItem(PENDING_ORDER_KEY, JSON.stringify({ id, at: Date.now() })); } catch {}
}

function forgetPendingOrder() {
  try { sessionStorage.removeItem(PENDING_ORDER_KEY); } catch {}
}

function readPendingOrder(): string | null {
  try {
    const raw = sessionStorage.getItem(PENDING_ORDER_KEY);
    if (!raw) return null;
    const { id, at } = JSON.parse(raw);
    if (typeof id !== "string" || !(Date.now() - Number(at) < RESUME_MAX_MS)) {
      sessionStorage.removeItem(PENDING_ORDER_KEY);
      return null;
    }
    return id;
  } catch {
    return null;
  }
}

const PLAN_DETAILS: Record<string, { label: string; description: string }> = {
  zenith:  { label: "Your Sky",     description: "Your local sky at that exact moment" },
  fullsky: { label: "All Stars",    description: "The complete celestial sphere" },
  both:    { label: "Both Posters", description: "Both styles — decide which to print after" },
};

const inputStyle: React.CSSProperties = {
  width: "100%", padding: "13px 16px",
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: "10px", color: "white", fontSize: "15px",
  outline: "none", transition: "border-color 0.2s", boxSizing: "border-box",
  minHeight: "48px",
};

const labelStyle: React.CSSProperties = {
  display: "block", fontSize: "12px", fontWeight: 700,
  color: "rgba(138,175,212,0.7)", letterSpacing: "1.5px",
  textTransform: "uppercase", marginBottom: "12px",
};

export default function Step3({ data, update, preview, setPreview, onBack, onReset }: Props) {
  const plan         = (data.mapType as string) || "both";
  const selectedPlan = PLAN_DETAILS[plan] || PLAN_DETAILS["both"];

  // Maps this order covers, in display order.
  const orderMaps: ("zenith" | "fullsky")[] =
    plan === "both" ? ["zenith", "fullsky"] : [plan as "zenith" | "fullsky"];
  const [previewLoading, setPreviewLoading] = useState(false);

  const [email1, setEmail1]     = useState("");
  const [email2, setEmail2]     = useState("");
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);
  const [orderId, setOrderId]   = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [polling, setPolling]   = useState(false);
  // Order whose checkout was closed but may still be paid (bank confirms late).
  const [awaitingOrderId, setAwaitingOrderId] = useState<string | null>(null);
  const [downloadUrls, setDownloadUrls] = useState<Record<string, string>>({});

  // Currency/pricing resolved by the backend from the visitor's IP
  // Currency/pricing resolved by the backend from the visitor's IP
  const { pricing, ready: pricingReady } = usePricing();
  
  const money = (minor: number) => formatMinorAmount(pricing.symbol, minor);
  // const money = (minor: number) => {
  //   const m = minor / 100;
  //   return `${sym}${Number.isInteger(m) ? m : m.toFixed(2)}`;
  // };
  // Coupon state
  const [couponCode, setCouponCode]         = useState("");
  const [couponApplied, setCouponApplied]   = useState(false);
  const [couponDiscount, setCouponDiscount] = useState(0); // in paisa
  const [couponMessage, setCouponMessage]   = useState("");
  const [couponLoading, setCouponLoading]   = useState(false);
  const [couponError, setCouponError]       = useState("");

  // Final price after coupon (in rupees for display)
  // Currency-aware pricing. Falls back to Default until /pricing resolves.
  const pp  = pricing?.plans?.[plan];
  const priceMinor  = pp?.price ?? 0;
  const mrpMinor    = pp?.mrp ?? 0;
  const discountPct = pp?.discount ?? 0;

  // couponDiscount is in the resolved currency's minor units (validate is currency-aware)
  const finalMinor = couponApplied ? Math.max(0, priceMinor - couponDiscount) : priceMinor;
  const finalMajor = finalMinor / 100;

  // Detect Razorpay return redirect
  useEffect(() => {
    const params   = new URLSearchParams(window.location.search);
    const rzpOrder = params.get("rzp_order_id");
    const rzpPayment = params.get("rzp_payment_id");

    if (rzpOrder) {
      setOrderId(rzpOrder);
      window.history.replaceState({}, "", window.location.pathname);
      pollForCompletion(rzpOrder);
      return;
    }

    // If we initiated payment and came back without Razorpay params, treat it as user closing checkout.
    if (!rzpOrder && !rzpPayment) {
      try {
        const pending = sessionStorage.getItem("uts_ph_payment_initiated_pending") === "true";
        if (pending) {
          sessionStorage.removeItem("uts_ph_payment_initiated_pending");
          posthog.capture("payment_failed", { reason: "user_closed" });
        }
      } catch {}

      // Back on this step with a checkout still unresolved (e.g. they swiped
      // back while paying in a UPI app) — keep checking that order.
      const pendingId = readPendingOrder();
      if (pendingId) setAwaitingOrderId(pendingId);
    }
  }, []);

  // B1 fallback: if the in-memory preview was lost (e.g. a page reload landed
  // straight on Step 3), silently re-fetch it once. After a first generate the
  // title/dedication are stored as `custom`, so this re-uses the backend cache
  // and re-calls no AI → deterministic, identical to what Step 2 produced.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("rzp_order_id") || params.get("rzp_payment_id")) return; // payment return — skip
    if (Object.keys(preview.images).length > 0) return;                     // already have it
    if (!data.lat || !data.lon || !data.date) return;                       // incomplete form

    let cancelled = false;
    setPreviewLoading(true);
    (async () => {
      try {
        const resp = await fetch(`${API_URL}/api/v1/preview`, {
          method : "POST",
          headers: { "Content-Type": "application/json" },
          body   : JSON.stringify(buildPreviewBody(data)),
        });
        if (!resp.ok) return;
        const result = await resp.json();
        const images: Record<string, string>  = {};
        const titles: Record<string, string>  = {};
        const wishing: Record<string, string> = {};
        for (const mt of orderMaps) {
          const s = mt === "zenith" ? "z" : "f";
          if (result[`${mt}_preview_b64`]) images[mt]  = result[`${mt}_preview_b64`];
          if (result[`title_${s}`])        titles[mt]  = result[`title_${s}`];
          if (result[`wishing_${s}`])      wishing[mt] = result[`wishing_${s}`];
        }
        if (!cancelled && Object.keys(images).length) {
          setPreview(pv => ({
            ...pv,
            images:  { ...pv.images,  ...images  },
            titles:  { ...pv.titles,  ...titles  },
            wishing: { ...pv.wishing, ...wishing },
          }));
        }
      } catch {
        // Silent — the order summary still works without the thumbnail.
      } finally {
        if (!cancelled) setPreviewLoading(false);
      }
    })();
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const pollForCompletion = async (oid: string) => {
    setPolling(true);
    for (let i = 0; i < 20; i++) {
      try {
        const resp = await fetch(`${API_URL}/api/v1/orders/${oid}`);
        const d    = await resp.json();
        if (d.status === "paid") {
          try {
            if (sessionStorage.getItem("uts_ph_payment_success_sent") !== "true") {
              sessionStorage.setItem("uts_ph_payment_success_sent", "true");
              sessionStorage.removeItem("uts_ph_payment_initiated_pending");

              const paymentId =
                d?.razorpay_payment_id ||
                d?.payment_id ||
                d?.razorpayPaymentId ||
                null;

              // pollForCompletion doesn't share handlePay's `get`, so read directly.
              const field = (key: string, mt: "zenith" | "fullsky") => {
                const suffixed = (data as any)[`${key}_${mt}`];
                return suffixed !== undefined ? suffixed : (data as any)[key];
              };
              const primaryTheme =
                plan === "fullsky"
                  ? (field("theme", "fullsky") || "Dark Navy")
                  : (field("theme", "zenith") || field("theme", "fullsky") || "Dark Navy");
              const hasMessage = Boolean(field("wishingText", "zenith") || field("wishingText", "fullsky"));

              posthog.capture("payment_success", {
                payment_id: paymentId,
                plan,
                amount: finalMajor,
                currency: pricing.currency,
                theme: primaryTheme,
                has_message: hasMessage,
                coupon_applied: couponApplied,
              });
            }
          } catch {}

          const urls: Record<string, string> = {};
          if (d.zenith_png_url)  urls.zenith_png  = d.zenith_png_url;
          if (d.zenith_pdf_url)  urls.zenith_pdf  = d.zenith_pdf_url;
          if (d.fullsky_png_url) urls.fullsky_png = d.fullsky_png_url;
          if (d.fullsky_pdf_url) urls.fullsky_pdf = d.fullsky_pdf_url;
          const expected = plan === "both" ? 4 : 2;
          if (Object.keys(urls).length >= expected) {
            forgetPendingOrder();
            setDownloadUrls(urls);
            setConfirmed(true);
            setPolling(false);
            return;
          }
        }
      } catch {}
      await new Promise(r => setTimeout(r, 3000));
    }
    setPolling(false);
    setError("Payment confirmed but poster is taking longer than usual. Check your email — we'll send the link when ready.");
  };

  // ── Closed checkout watcher ────────────────────────────────
  // The buyer closed the Razorpay sheet, but with UPI the money often moves in
  // another app and the bank can confirm much later (one took ~24 min). Until
  // this existed they were left on an unchanged page and went to /contact.
  // Re-check the order until it's paid, then hand over to the normal success
  // flow. Also checks the moment the tab is visible again — that's when they
  // come back from the UPI app.
  useEffect(() => {
    if (!awaitingOrderId) return;
    const oid     = awaitingOrderId;
    const started = Date.now();
    let stopped   = false;
    let inFlight  = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const check = async () => {
      if (stopped || inFlight) return;
      inFlight = true;
      clearTimeout(timer);
      try {
        const resp = await fetch(`${API_URL}/api/v1/orders/${oid}`);
        const d    = await resp.json();
        if (stopped) return;
        if (d.status === "paid") {
          stopped = true;
          forgetPendingOrder();
          setAwaitingOrderId(null);
          setOrderId(oid);
          try {
            posthog.capture("payment_confirmed_after_close", {
              waited_sec: Math.round((Date.now() - started) / 1000),
            });
          } catch {}
          pollForCompletion(oid);
          return;
        }
        if (d.status === "expired") {
          // Order no longer exists — nothing left to wait for.
          stopped = true;
          forgetPendingOrder();
          setAwaitingOrderId(null);
          return;
        }
      } catch {
        // Network blip — try again on the next tick.
      } finally {
        inFlight = false;
      }
      const elapsed = Date.now() - started;
      if (!stopped && elapsed < WATCH_MAX_MS) {
        timer = setTimeout(check, elapsed < WATCH_FAST_MS ? 4000 : 15000);
      }
    };

    const onReturn = () => { if (document.visibilityState === "visible") check(); };
    check();
    document.addEventListener("visibilitychange", onReturn);
    window.addEventListener("focus", onReturn);
    return () => {
      stopped = true;
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", onReturn);
      window.removeEventListener("focus", onReturn);
    };
    // pollForCompletion is a plain function recreated each render; only the order id matters.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [awaitingOrderId]);

  // ── Coupon validation ──────────────────────────────────────
  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;
    setCouponLoading(true);
    setCouponError("");
    setCouponMessage("");

    try {
      const resp = await fetch(`${API_URL}/api/v1/coupons/validate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: couponCode.trim(), plan, currency: pricing.currency }),
      });
      const result = await resp.json();

      if (result.valid) {
        setCouponApplied(true);
        setCouponDiscount(result.discount_amount);
        setCouponMessage(result.message);
        setCouponError("");
      } else {
        setCouponApplied(false);
        setCouponDiscount(0);
        setCouponError(result.message || "Invalid coupon code.");
        setCouponMessage("");
      }
    } catch {
      setCouponError("Could not validate coupon. Try again.");
    } finally {
      setCouponLoading(false);
    }
  };

  const handleRemoveCoupon = () => {
    setCouponApplied(false);
    setCouponDiscount(0);
    setCouponCode("");
    setCouponMessage("");
    setCouponError("");
  };

  const handlePay = async () => {
    setError("");
    if (!pricingReady) {
      setError("Checking regional price. Please wait a moment.");
      return;
    }
    if (!email1.trim())                   { setError("Please enter your email address."); return; }
    if (email1.trim() !== email2.trim())  { setError("Email addresses do not match."); return; }
    if (!email1.includes("@") || !email1.split("@")[1]?.includes(".")) {
      setError("Please enter a valid email address."); return;
    }
    // A fresh attempt replaces any closed checkout we were still watching.
    setAwaitingOrderId(null);
    forgetPendingOrder();
    setLoading(true);
    try {
      // Helper: for "both" each map has suffixed keys; for single maps fall back to unsuffixed
      const get = (key: string, mt: "zenith" | "fullsky") => {
        const suffixed = (data as any)[`${key}_${mt}`];
        return suffixed !== undefined ? suffixed : (data as any)[key];
      };

      const mapsToSend = plan === "both" ? ["zenith", "fullsky"] : [plan] as ("zenith" | "fullsky")[];
      const perMapFields: Record<string, any> = {};
      for (const mt of mapsToSend as ("zenith" | "fullsky")[]) {
        const s = mt === "zenith" ? "z" : "f";
        Object.assign(perMapFields, {
          [`theme_${s}`]               : get("theme", mt)       || "Dark Navy",
          [`title_option_${s}`]        : get("titleOption", mt) || "AI",
          [`custom_title_${s}`]        : get("customTitle", mt) || "",
          [`wishing_text_${s}`]        : get("wishingText", mt) || "",
          [`title_font_${s}`]          : get("titleFont", mt),
          [`occasion_font_${s}`]       : get("occasionFont", mt),
          [`title_color_${s}`]         : get("titleColor", mt),
          [`occasion_color_${s}`]      : get("occasionColor", mt),
          [`bg_color_${s}`]            : get("bgColor", mt),
          [`const_color_${s}`]         : get("constColor", mt),
          [`star_density_${s}`]        : get("starDensity", mt) ?? 50,
          [`show_constellations_${s}`]        : get("showConstellations", mt)      ?? true,
          [`show_constellation_labels_${s}`]  : get("showConstellationLabels", mt) ?? true,
          [`show_halo_${s}`]                  : get("showHalo", mt)                ?? true,
          [`star_size_${s}`]           : get("starSize", mt)          ?? 50,
          [`planet_size_${s}`]         : get("planetSize", mt)        ?? 50,
          [`sun_size_${s}`]            : get("sunSize", mt)           ?? 50,
          [`moon_size_${s}`]           : get("moonSize", mt)          ?? 50,
          [`show_star_labels_${s}`]    : get("showStarLabels", mt)    ?? true,
          [`show_planet_names_${s}`]   : get("showPlanetNames", mt)   ?? true,
          [`show_sun_label_${s}`]      : get("showSunLabel", mt)      ?? true,
          [`show_moon_label_${s}`]     : get("showMoonLabel", mt)     ?? true,
          [`show_horizon_labels_${s}`] : get("showHorizonLabels", mt) ?? true,
          [`show_rising_labels_${s}`]  : get("showRisingLabels", mt)  ?? true,
          [`location_format_${s}`]     : get("locationFormat", mt)    || "City, State, Country",
        });
      }

      const timeStr = (() => {
        const h = data.ampm === "PM" ? (data.hour % 12) + 12 : data.hour % 12;
        return `${String(h).padStart(2,"0")}:${String(data.minute).padStart(2,"0")}`;
      })();

      const resp = await fetch(`${API_URL}/api/v1/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plan,
          email    : email1.trim(),
          map_type : plan === "both" ? "Both Posters" : plan === "zenith" ? "Your Sky" : "All Stars",
          occasion : data.occasion === "Custom" ? data.customOccasion : data.occasion,
          city     : data.city,
          lat      : data.lat,
          lon      : data.lon,
          date     : data.date,
          time     : timeStr,
          name     : data.name,
          session_id: "",
          coupon_code: couponApplied ? couponCode.trim().toUpperCase() : null,
          currency: pricing.currency,   // server re-validates; falls back to IP if omitted
          ...perMapFields,
        }),
      });

      if (!resp.ok) throw new Error("Could not create order.");
      const orderData = await resp.json();

      // Tie this anonymous browsing session to the buyer, WITHOUT sending PII:
      // the server issues an opaque HMAC of the email (`analytics_id`), so
      // PostHog gets a stable person key it can't reverse. PostHog still merges
      // all prior anonymous events into this person. Must run before the free
      // -order early-return below so free orders are identified too.
      try {
        if (orderData.analytics_id) posthog.identify(orderData.analytics_id);
      } catch {}

      // Free order (100% coupon) — skip Razorpay, go straight to polling
      if (orderData.amount === 0 || orderData.key_id === "mock") {
        setOrderId(orderData.order_id);
        setLoading(false);
        pollForCompletion(orderData.order_id);
        return;
      }

      // // Same-tab redirect to Razorpay checkout
      // const callbackUrl = encodeURIComponent(window.location.href);

      // // payment_initiated = right before opening Razorpay checkout.
      // try {
      //   sessionStorage.setItem("uts_ph_payment_initiated_pending", "true");
      //   posthog.capture("payment_initiated", { amount: 499 });
      // } catch {}

      // window.location.href = `${API_URL}/checkout/${orderData.order_id}?callback_url=${callbackUrl}`;
      // Product context on the money event → dashboard can break
      // conversion & revenue down by plan / theme / coupon / message.
      const primaryTheme =
        plan === "fullsky"
          ? (get("theme", "fullsky") || "Dark Navy")
          : (get("theme", "zenith") || get("theme", "fullsky") || "Dark Navy");
      const hasMessage = Boolean(get("wishingText", "zenith") || get("wishingText", "fullsky"));

      try {
        sessionStorage.setItem("uts_ph_payment_initiated_pending", "true");
        posthog.capture("payment_initiated", {
          amount: orderData.amount / 100,
          currency: orderData.currency,
          plan,
          theme: primaryTheme,
          has_message: hasMessage,
          coupon_applied: couponApplied,
        });
      } catch {}

      // Remembered before the sheet opens, so even if they leave the page
      // mid-payment (no ondismiss fires) we resume checking on return.
      rememberPendingOrder(orderData.order_id);

      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => {
        const rzp = new (window as any).Razorpay({
          key: orderData.key_id,
          order_id: orderData.order_id,
          amount: orderData.amount,
          currency: orderData.currency,
          name: "Under These Stars",
          description: selectedPlan.label,
          handler: function (response: any) {
            // Payment success — start polling
            forgetPendingOrder();
            setOrderId(orderData.order_id);
            setLoading(false);
            pollForCompletion(orderData.order_id);
          },
          modal: {
            ondismiss: function () {
              try {
                sessionStorage.removeItem("uts_ph_payment_initiated_pending");
                posthog.capture("payment_failed", { reason: "user_closed" });
              } catch {}
              setLoading(false);
              // Closed ≠ unpaid (UPI can confirm late) — keep checking this order.
              rememberPendingOrder(orderData.order_id);
              setAwaitingOrderId(orderData.order_id);
            },
          },
        });
        rzp.open();
      };
      document.body.appendChild(script);

    } catch (e: any) {
      setError(e.message || "Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  // ── Confirmed + downloads ready ───────────────────────────
  if (confirmed) {
    return (
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        style={{ textAlign: "center" }}>
        <div style={{ fontSize: "56px", marginBottom: "24px" }}>✨</div>
        <h2 style={{
          fontFamily: "var(--font-playfair), Georgia, serif",
          fontSize: "32px", fontWeight: 700, color: "white", marginBottom: "12px",
        }}>Your map is ready</h2>
        <p style={{ fontSize: "16px", color: "rgba(138,175,212,0.7)", lineHeight: 1.7, marginBottom: "32px" }}>
          Download your poster below. We also sent the links to{" "}
          <strong style={{ color: "white" }}>{email1 || "your email"}</strong>.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "32px" }}>
          {["zenith", "fullsky"].map(type => {
            const png = downloadUrls[`${type}_png`];
            const pdf = downloadUrls[`${type}_pdf`];
            if (!png && !pdf) return null;
            const label = type === "zenith" ? "Your Sky" : "All Stars";
            return (
              <div key={type} style={{
                padding: "20px", borderRadius: "12px",
                background: "rgba(200,169,110,0.06)",
                border: "1px solid rgba(200,169,110,0.2)",
              }}>
                <p style={{ fontSize: "13px", fontWeight: 700, color: "rgba(138,175,212,0.6)",
                  letterSpacing: "2px", textTransform: "uppercase", margin: "0 0 14px" }}>
                  {label}
                </p>
                <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
                  {png && (
                    <a
                      href={png}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => posthog.capture("poster_downloaded", { type, format: "png" })}
                      style={{
                      display: "inline-flex", alignItems: "center", gap: "8px",
                      padding: "12px 24px",
                      background: "linear-gradient(135deg, #C8A96E, #E0C080)",
                      color: "#080E1A", fontWeight: 700, fontSize: "14px",
                      borderRadius: "10px", textDecoration: "none",
                    }}>↓ Download PNG</a>
                  )}
                  {pdf && (
                    <a
                      href={pdf}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => posthog.capture("poster_downloaded", { type, format: "pdf" })}
                      style={{
                      display: "inline-flex", alignItems: "center", gap: "8px",
                      padding: "12px 24px", background: "transparent",
                      color: "#C8A96E", fontWeight: 700, fontSize: "14px",
                      borderRadius: "10px", textDecoration: "none",
                      border: "1px solid rgba(200,169,110,0.4)",
                    }}>↓ Download PDF</a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        {orderId && (
          <div style={{ marginTop: "32px" }}>
            <ReviewForm orderId={orderId} />
          </div>
        )}

        <div style={{
          padding: "16px 20px", borderRadius: "10px",
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.06)",
          fontSize: "13px", color: "rgba(138,175,212,0.5)", lineHeight: 1.6,
        }}>
          Links also sent to your email
        </div>

        {/* Start fresh */}
        <button onClick={onReset} style={{
          background: "none", border: "1px solid rgba(200,169,110,0.3)",
          borderRadius: "10px", padding: "14px 28px",
          color: "#C8A96E", fontSize: "15px", fontWeight: 600,
          cursor: "pointer", transition: "all 0.2s", marginTop: "24px",
        }}>
          ✨ Create another star map
        </button>
      </motion.div>
    );
  }

  // ── Polling spinner ────────────────────────────────────────
  if (polling) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        style={{ textAlign: "center", padding: "40px 0" }}>
        <div style={{ fontSize: "48px", marginBottom: "24px" }}>🌟</div>
        <h2 style={{
          fontFamily: "var(--font-playfair), Georgia, serif",
          fontSize: "26px", fontWeight: 700, color: "white", marginBottom: "12px",
        }}>Your map is being created</h2>
        <p style={{ fontSize: "15px", color: "rgba(138,175,212,0.6)", lineHeight: 1.7 }}>
          Computing star positions, rendering your poster...<br />
          This usually takes under a minute.
        </p>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          style={{
            width: "32px", height: "32px", margin: "32px auto 0",
            border: "2px solid rgba(200,169,110,0.2)",
            borderTop: "2px solid #C8A96E",
            borderRadius: "50%",
          }}
        />
      </motion.div>
    );
  }

  // ── Main payment form ──────────────────────────────────────
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}>

      <div style={{ marginBottom: "32px" }}>
        <h1 style={{
          fontFamily: "var(--font-playfair), Georgia, serif",
          fontSize: "clamp(26px, 4vw, 34px)", fontWeight: 700,
          color: "white", marginBottom: "8px", lineHeight: 1.2,
        }}>Complete your order</h1>
        <p style={{ fontSize: "15px", color: "rgba(138,175,212,0.6)", lineHeight: 1.6 }}>
          Your poster is ready. Enter your email and complete payment to download.
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>

        {/* Poster preview — so the buyer sees exactly what they're paying for */}
        {(previewLoading || orderMaps.some(mt => preview.images[mt])) && (
          <div>
            <label style={labelStyle}>What you're getting</label>
            <div className="ph-no-capture" style={{
              display: "grid",
              gridTemplateColumns: plan === "both" ? "1fr 1fr" : "1fr",
              gap: "12px",
              maxWidth: plan === "both" ? "100%" : "260px",
              margin: "0 auto",
            }}>
              {orderMaps.map(mt => {
                const img   = preview.images[mt];
                const label = mt === "zenith" ? "Your Sky" : "All Stars";
                return (
                  <div key={mt} style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <div style={{
                      position: "relative", borderRadius: "12px", overflow: "hidden",
                      border: "1px solid rgba(255,255,255,0.08)", background: "#0C1624",
                      aspectRatio: "3/4",
                    }}>
                      {img ? (
                        <img src={`data:image/png;base64,${img}`} alt={label}
                          style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                      ) : (
                        <div className="price-skeleton" style={{ width: "100%", height: "100%" }} />
                      )}
                    </div>
                    {/* Caption BELOW the frame — a UI label, not part of the poster */}
                    {img && (
                      <p style={{
                        fontSize: "11px", fontWeight: 600, color: "rgba(200,169,110,0.75)",
                        textAlign: "center", letterSpacing: "1px", textTransform: "uppercase", margin: 0,
                      }}>{label}</p>
                    )}
                  </div>
                );
              })}
            </div>
            <p style={{
              fontSize: "12px", color: "rgba(138,175,212,0.35)",
              textAlign: "center", margin: "10px 0 0",
            }}>
              Watermark removed after purchase · Full resolution PNG + PDF
            </p>
          </div>
        )}

        {/* Plan summary with strikethrough MRP */}
        <div style={{
          padding: "18px 20px", borderRadius: "12px",
          background: "rgba(200,169,110,0.06)", border: "1px solid rgba(200,169,110,0.25)",
        }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <p style={{ fontSize: "15px", fontWeight: 600, color: "#C8A96E", margin: "0 0 3px" }}>
                {selectedPlan.label}
              </p>
              <p style={{ fontSize: "13px", color: "rgba(138,175,212,0.55)", margin: 0 }}>
                {selectedPlan.description}
              </p>
            </div>
            <div style={{ textAlign: "right", flexShrink: 0, marginLeft: "16px" }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: "6px", justifyContent: "flex-end", minHeight: "26px" }}>
                {pricingReady ? (
                  <>
                    <span style={{
                      fontSize: "14px", color: "rgba(138,175,212,0.3)",
                      textDecoration: "line-through",
                    }}>{money(mrpMinor)}</span>
                    <span style={{ fontSize: "26px", fontWeight: 700, color: "white", lineHeight: 1 }}>
                      {money(finalMinor)}
                    </span>
                  </>
                ) : (
                  <span className="price-skeleton" style={{ width: "90px", height: "24px" }} />
                )}
              </div>
              <button onClick={onBack} style={{
                background: "none", border: "none", cursor: "pointer",
                fontSize: "11px", color: "rgba(138,175,212,0.4)", padding: 0, marginTop: "4px",
              }}>change</button>
            </div>
          </div>

          {/* Discount badge */}
          <div style={{ marginTop: "10px", display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {pricingReady && (
              <span style={{
                display: "inline-block", padding: "3px 8px", borderRadius: "5px",
                background: "rgba(76,175,80,0.12)", border: "1px solid rgba(76,175,80,0.25)",
                fontSize: "11px", fontWeight: 700, color: "#66BB6A",
              }}>
                {discountPct}% off — introductory
              </span>
            )}
            {couponApplied && (
              <span style={{
                display: "inline-block", padding: "3px 8px", borderRadius: "5px",
                background: "rgba(76,175,80,0.12)", border: "1px solid rgba(76,175,80,0.25)",
                fontSize: "11px", fontWeight: 700, color: "#66BB6A",
              }}>
                + coupon applied
              </span>
            )}
          </div>
        </div>

        {/* Coupon code */}
        <div>
          <label style={labelStyle}>
            Have a coupon?
            <span style={{ fontWeight: 400, textTransform: "none", letterSpacing: 0,
              marginLeft: "8px", fontSize: "11px", color: "rgba(138,175,212,0.35)" }}>
              optional
            </span>
          </label>
          {!couponApplied ? (
            <div style={{ display: "flex", gap: "10px" }}>
              <input
                style={{ ...inputStyle, flex: 1, textTransform: "uppercase" }}
                placeholder="Enter code"
                value={couponCode}
                onChange={e => { setCouponCode(e.target.value); setCouponError(""); }}
                onFocus={e => (e.target.style.borderColor = "rgba(200,169,110,0.6)")}
                onBlur={e  => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
                onKeyDown={e => e.key === "Enter" && handleApplyCoupon()}
              />
              <button
                onClick={handleApplyCoupon}
                disabled={couponLoading || !couponCode.trim()}
                style={{
                  padding: "13px 20px", borderRadius: "10px", border: "none",
                  background: couponCode.trim() ? "rgba(200,169,110,0.15)" : "rgba(255,255,255,0.05)",
                  color: couponCode.trim() ? "#C8A96E" : "rgba(255,255,255,0.25)",
                  fontSize: "14px", fontWeight: 600, cursor: couponCode.trim() ? "pointer" : "not-allowed",
                  whiteSpace: "nowrap", transition: "all 0.2s",
                  outline: couponCode.trim() ? "1px solid rgba(200,169,110,0.3)" : "none",
                }}
              >
                {couponLoading ? "..." : "Apply"}
              </button>
            </div>
          ) : (
            <div style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: "12px 16px", borderRadius: "10px",
              background: "rgba(76,175,80,0.08)", border: "1px solid rgba(76,175,80,0.2)",
            }}>
              <div>
                <span style={{ fontSize: "14px", fontWeight: 600, color: "#66BB6A" }}>
                  {couponCode.toUpperCase()}
                </span>
                <span style={{ fontSize: "13px", color: "rgba(138,175,212,0.6)", marginLeft: "10px" }}>
                  {couponMessage}
                </span>
              </div>
              <button onClick={handleRemoveCoupon} style={{
                background: "none", border: "none", cursor: "pointer",
                fontSize: "12px", color: "rgba(248,113,113,0.7)", padding: "4px 8px",
              }}>Remove</button>
            </div>
          )}
          {couponError && (
            <p style={{ fontSize: "12px", color: "#F87171", margin: "6px 0 0" }}>{couponError}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label style={labelStyle}>
            Your email
            <span style={{ fontWeight: 400, textTransform: "none", letterSpacing: 0,
              marginLeft: "8px", fontSize: "11px", color: "rgba(138,175,212,0.4)" }}>
              download link sent here
            </span>
          </label>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <input style={inputStyle} type="email" placeholder="you@example.com"
              value={email1} onChange={e => { setEmail1(e.target.value); setError(""); }}
              onFocus={e => (e.target.style.borderColor = "rgba(200,169,110,0.6)")}
              onBlur={e  => (e.target.style.borderColor = "rgba(255,255,255,0.1)")} />
            <input style={inputStyle} type="email" placeholder="Confirm your email"
              value={email2} onChange={e => { setEmail2(e.target.value); setError(""); }}
              onFocus={e => (e.target.style.borderColor = "rgba(200,169,110,0.6)")}
              onBlur={e  => (e.target.style.borderColor = "rgba(255,255,255,0.1)")} />
          </div>
        </div>

        {/* Closed checkout still being checked — see the watcher effect */}
        {awaitingOrderId && (
          <div role="status" aria-live="polite" style={{
            display: "flex", gap: "12px", alignItems: "flex-start",
            padding: "14px 16px", borderRadius: "10px",
            background: "rgba(200,169,110,0.08)", border: "1px solid rgba(200,169,110,0.3)",
          }}>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
              style={{
                width: "16px", height: "16px", flexShrink: 0, marginTop: "2px",
                border: "2px solid rgba(200,169,110,0.25)", borderTop: "2px solid #C8A96E",
                borderRadius: "50%",
              }}
            />
            <div>
              <p style={{ fontSize: "14px", fontWeight: 600, color: "#C8A96E", margin: "0 0 4px" }}>
                Checking your payment…
              </p>
              <p style={{ fontSize: "13px", color: "rgba(138,175,212,0.7)", lineHeight: 1.6, margin: 0 }}>
                Paid in your UPI or bank app? Keep this page open — your poster will appear here
                as soon as the bank confirms, and we&apos;ll email it to you too. If money left your
                account, please don&apos;t pay again. Didn&apos;t finish? Tap Pay below to try again.
              </p>
            </div>
          </div>
        )}

        {/* Error */}
        {error && (
          <p style={{
            fontSize: "13px", color: "#F87171", padding: "10px 14px",
            background: "rgba(248,113,113,0.08)", borderRadius: "8px",
            border: "1px solid rgba(248,113,113,0.2)", margin: 0,
          }}>{error}</p>
        )}

        {/* Pay button */}
        <motion.button onClick={handlePay} disabled={loading || !pricingReady}
          whileHover={!loading ? { scale: 1.02 } : {}}
          whileTap={!loading ? { scale: 0.98 } : {}}
          style={{
            width: "100%", padding: "18px", border: "none", borderRadius: "12px",
            background: loading
              ? "rgba(255,255,255,0.08)"
              : "linear-gradient(135deg, #C8A96E 0%, #E0C080 100%)",
            color: loading ? "rgba(255,255,255,0.3)" : "#080E1A",
            fontSize: "17px", fontWeight: 700,
            cursor: loading ? "not-allowed" : "pointer", transition: "all 0.3s",
            boxShadow: loading ? "none" : "0 0 32px rgba(200,169,110,0.25)",
          }}>
          {loading
            ? "Creating your order..."
            : !pricingReady
              ? "Checking price..."
              : `Pay ${money(finalMinor)} & Download`}
        </motion.button>

        {/* Clickwrap consent */}
        <p style={{
          fontSize: "12px", color: "rgba(138,175,212,0.5)",
          textAlign: "center", lineHeight: 1.6, margin: 0,
        }}>
          By clicking Pay, you agree to our{" "}
          <a href="/terms" target="_blank" rel="noopener noreferrer"
             style={{ color: "#C8A96E", textDecoration: "none" }}>Terms</a>{" "}
          and{" "}
          <a href="/privacy" target="_blank" rel="noopener noreferrer"
             style={{ color: "#C8A96E", textDecoration: "none" }}>Privacy Policy</a>,
          including how we use the details you entered to create your poster.
        </p>

        {/* Trust strip */}
        <div style={{
          display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap",
          padding: "14px", borderRadius: "10px",
          background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)",
        }}>
          {([["lock", "Secured by Razorpay"], ["mail", "Instant email delivery"], ["printer", "Print-ready files"]] as const).map(([icon, label]) => (
            <span key={label} style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "12px", color: "rgba(138,175,212,0.55)" }}>
              <GoldIcon name={icon} size={14} color="#C8A96E" /> {label}
            </span>
          ))}
        </div>

        {/* Back */}
        <button onClick={onBack} style={{
          background: "none", border: "none", cursor: "pointer",
          color: "rgba(138,175,212,0.4)", fontSize: "14px",
          textAlign: "center", padding: "4px",
        }}
          onMouseEnter={e => (e.currentTarget.style.color = "rgba(138,175,212,0.8)")}
          onMouseLeave={e => (e.currentTarget.style.color = "rgba(138,175,212,0.4)")}
        >← Back to customization</button>

      </div>
    </motion.div>
  );
}
