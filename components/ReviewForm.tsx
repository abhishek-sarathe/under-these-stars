"use client";

import { useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
const HAPPY_THRESHOLD = 4;   // rating >= this = happy path (matches backend)

interface ReviewFormProps {
  orderId: string;
  initialRating?: number;     // pre-fill from email star click
  onDone?: () => void;        // optional callback after submit
}

export default function ReviewForm({ orderId, initialRating = 0, onDone }: ReviewFormProps) {
  const [rating, setRating]     = useState(initialRating);
  const [hover, setHover]       = useState(0);
  const [text, setText]         = useState("");
  const [name, setName]         = useState("");
  const [consent, setConsent]   = useState(false);
  const [submitting, setSubmit] = useState(false);
  const [done, setDone]         = useState(false);
  const [error, setError]       = useState<string | null>(null);

  const isHappy = rating >= HAPPY_THRESHOLD;

  const submit = async () => {
    if (rating < 1) { setError("Please pick a star rating first."); return; }
    setSubmit(true);
    setError(null);
    try {
      const resp = await fetch(`${API_URL}/api/v1/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          order_id: orderId,
          rating,
          review_text: text.trim() || null,
          display_name: isHappy && consent ? (name.trim() || null) : null,
          consent: isHappy ? consent : false,
        }),
      });
      if (!resp.ok) {
        const d = await resp.json().catch(() => ({}));
        throw new Error(d.detail || "Could not submit your feedback.");
      }
      setDone(true);
      onDone?.();
    } catch (e: any) {
      setError(e.message || "Something went wrong. Please try again.");
    } finally {
      setSubmit(false);
    }
  };

  if (done) {
    return (
      <div style={{
        padding: "24px", borderRadius: "12px", textAlign: "center",
        background: "rgba(200,169,110,0.06)", border: "1px solid rgba(200,169,110,0.2)",
      }}>
        <p style={{ fontSize: "16px", color: "white", margin: "0 0 6px", fontWeight: 600 }}>
          {isHappy ? "Thank you for the kind words!" : "Thank you — we'll make it right."}
        </p>
        <p style={{ fontSize: "14px", color: "rgba(138,175,212,0.7)", margin: 0, lineHeight: 1.6 }}>
          {isHappy
            ? "It means a lot to a small shop like ours."
            : "We're sorry it wasn't perfect. Our team will reach out to you."}
        </p>
      </div>
    );
  }

  return (
    <div style={{
      padding: "24px", borderRadius: "12px",
      background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
      textAlign: "center",
    }}>
      <p style={{ fontSize: "15px", color: "white", margin: "0 0 4px", fontWeight: 600 }}>
        How was your experience?
      </p>
      <p style={{ fontSize: "13px", color: "rgba(138,175,212,0.6)", margin: "0 0 18px" }}>
        Your feedback helps us improve.
      </p>

      {/* Stars */}
      <div style={{ display: "flex", justifyContent: "center", gap: "6px", marginBottom: "18px" }}>
        {[1, 2, 3, 4, 5].map(n => (
          <button
            key={n}
            onClick={() => { setRating(n); setError(null); }}
            onMouseEnter={() => setHover(n)}
            onMouseLeave={() => setHover(0)}
            aria-label={`${n} star${n > 1 ? "s" : ""}`}
            style={{
              background: "none", border: "none", cursor: "pointer",
              fontSize: "32px", lineHeight: 1, padding: "2px",
              color: (hover || rating) >= n ? "#C8A96E" : "rgba(138,175,212,0.25)",
              transition: "color 0.15s",
            }}
          >★</button>
        ))}
      </div>

      {/* Comment */}
      <textarea
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder={isHappy
          ? "What did you love? (optional)"
          : rating > 0 ? "Tell us what went wrong — we'll fix it." : "Your feedback (optional)"}
        rows={3}
        maxLength={2000}
        style={{
          width: "100%", boxSizing: "border-box", resize: "vertical",
          padding: "12px", borderRadius: "8px", fontSize: "14px",
          background: "rgba(8,14,26,0.6)", color: "white",
          border: "1px solid rgba(138,175,212,0.2)", marginBottom: "14px",
          fontFamily: "inherit",
        }}
      />

      {/* Happy path: consent + name to feature publicly */}
      {isHappy && (
        <div style={{ textAlign: "left", marginBottom: "14px" }}>
          <label style={{ display: "flex", alignItems: "flex-start", gap: "8px", cursor: "pointer",
            fontSize: "13px", color: "rgba(138,175,212,0.75)", lineHeight: 1.5 }}>
            <input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)}
              style={{ marginTop: "2px" }} />
            <span>You can feature my review on your website.</span>
          </label>
          {consent && (
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Name to display (optional, e.g. Sangeeta D.)"
              maxLength={80}
              style={{
                width: "100%", boxSizing: "border-box", marginTop: "10px",
                padding: "10px 12px", borderRadius: "8px", fontSize: "14px",
                background: "rgba(8,14,26,0.6)", color: "white",
                border: "1px solid rgba(138,175,212,0.2)", fontFamily: "inherit",
              }}
            />
          )}
        </div>
      )}

      {error && (
        <p style={{ fontSize: "13px", color: "#E89B9B", margin: "0 0 12px" }}>{error}</p>
      )}

      <button
        onClick={submit}
        disabled={submitting || rating < 1}
        style={{
          padding: "12px 32px", borderRadius: "10px", border: "none",
          fontSize: "14px", fontWeight: 700,
          cursor: submitting || rating < 1 ? "default" : "pointer",
          opacity: submitting || rating < 1 ? 0.5 : 1,
          background: "linear-gradient(135deg, #C8A96E, #E0C080)", color: "#080E1A",
        }}
      >
        {submitting ? "Sending..." : "Submit feedback"}
      </button>
    </div>
  );
}
