"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import ReviewForm from "@/components/ReviewForm";

function ReviewPageInner() {
  const params  = useSearchParams();
  const orderId = params.get("order") || "";
  const ratingQ = parseInt(params.get("rating") || "0", 10);
  const initialRating = ratingQ >= 1 && ratingQ <= 5 ? ratingQ : 0;

  return (
    <div style={{
      minHeight: "100vh",
      background: "radial-gradient(ellipse at top, #1B2D4F 0%, #080E1A 60%)",
      paddingTop: "96px", paddingBottom: "80px",
    }}>
      <div style={{ maxWidth: "520px", margin: "0 auto", padding: "0 24px" }}>
        <h1 style={{
          fontFamily: "var(--font-playfair), Georgia, serif",
          fontSize: "clamp(26px, 4vw, 36px)", fontWeight: 700,
          color: "white", marginBottom: "12px", textAlign: "center",
        }}>
          Tell us how it went
        </h1>
        <p style={{
          fontSize: "15px", color: "rgba(138,175,212,0.7)", lineHeight: 1.7,
          marginBottom: "32px", textAlign: "center",
        }}>
          We're a small shop, and every bit of feedback genuinely helps.
        </p>

        {orderId ? (
          <ReviewForm orderId={orderId} initialRating={initialRating} />
        ) : (
          <div style={{
            padding: "24px", borderRadius: "12px", textAlign: "center",
            background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
            color: "rgba(138,175,212,0.7)", fontSize: "14px", lineHeight: 1.6,
          }}>
            We couldn&apos;t find your order reference. Please use the review link from
            your confirmation email, or contact us at{" "}
            <a href="mailto:hello@underthesestars.in" style={{ color: "#C8A96E" }}>
              hello@underthesestars.in
            </a>.
          </div>
        )}

        <div style={{ marginTop: "40px", textAlign: "center" }}>
          <Link href="/" style={{ fontSize: "14px", color: "rgba(138,175,212,0.5)", textDecoration: "none" }}>
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function ReviewPage() {
  return (
    <Suspense fallback={null}>
      <ReviewPageInner />
    </Suspense>
  );
}
