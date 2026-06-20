"use client";

import { useEffect, useState } from "react";
import {
  DEFAULT_PRICING,
  loadPricing,
  type PricingResponse,
} from "@/lib/pricing";

export function usePricing(): { pricing: PricingResponse; ready: boolean } {
  const [pricing, setPricing] = useState<PricingResponse>(DEFAULT_PRICING);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;

    loadPricing()
      .then(p => {
        if (active) {
          setPricing(p);
          setReady(true);
        }
      })
      .catch(() => {
        if (active) setReady(true);
      });

    return () => {
      active = false;
    };
  }, []);

  return { pricing, ready };
}