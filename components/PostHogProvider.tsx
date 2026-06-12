"use client";

import { useEffect, useRef } from "react";
import posthog from "posthog-js";

type Props = {
  children: React.ReactNode;
};

export default function PostHogProvider({ children }: Props) {
  const startedRef = useRef(false);

  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;

    const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
    const host = process.env.NEXT_PUBLIC_POSTHOG_HOST;

    if (!key || !host) return;

    try {
      if (window.location.search.includes("internal=true")) {
        window.localStorage.setItem("internal_user", "true");
  
        // Optional: clean URL after setting
        const url = new URL(window.location.href);
        url.searchParams.delete("internal");
        window.history.replaceState({}, "", url.toString());
      }
    } catch {
      // Ignore
    }

    posthog.init(key, {
      api_host: host,
      capture_pageview: true,
      capture_pageleave: true,
      // Keep this app's events explicit; avoid automatic capture.
      autocapture: false,
      // Session replay privacy: input values are masked in the browser (the PII
      // never reaches PostHog). Elements with class "ph-no-capture" are excluded
      // entirely — used on the rendered poster + dedication in Step 2.
      session_recording: {
        maskAllInputs: true,
      },
    });

    let isInternal = false;
    try {
      if (window.localStorage.getItem("internal_user") === "true") {
        isInternal = true;
      }
    } catch {
      // Ignore storage errors (privacy mode, etc).
    }

    try {
      if (window.location.hostname.includes("localhost")) {
        isInternal = true;
      }
    } catch {
      // Ignore.
    }

    if (isInternal) {
      posthog.register({ internal_user: true });
    }
  }, []);

  return <>{children}</>;
}

