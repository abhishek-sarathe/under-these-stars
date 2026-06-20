import { useState, useEffect } from "react";

export type PlanPrice = {
    price: number;
    mrp: number;
    discount: number;
  };
  
  export type PricingResponse = {
    currency: string;
    symbol: string;
    plans: Record<string, PlanPrice>;
  };
  
  export const DEFAULT_PRICING: PricingResponse = {
    currency: "USD",
    symbol: "$",
    plans: {
      zenith: { price: 500, mrp: 1500, discount: 67 },
      fullsky: { price: 500, mrp: 1500, discount: 67 },
      both: { price: 700, mrp: 2100, discount: 67 },
    },
  };
  
  export function formatMinorAmount(symbol: string, minor: number) {
    const major = minor / 100;
    return `${symbol}${Number.isInteger(major) ? major : major.toFixed(2)}`;
  }
  
  export async function loadPricing(): Promise<PricingResponse> {
    const response = await fetch("/api/pricing", { cache: "no-store" });
    if (!response.ok) throw new Error("Could not load pricing");
    return response.json();
  }

  export function usePricing(): { pricing: PricingResponse; ready: boolean } {
    const [pricing, setPricing] = useState<PricingResponse>(DEFAULT_PRICING);
    const [ready, setReady] = useState(false);
    useEffect(() => {
      let active = true;
      loadPricing()
        .then(p => { if (active) { setPricing(p); setReady(true); } })
        .catch(() => { if (active) setReady(true); }); // show default rather than shimmer forever
      return () => { active = false; };
    }, []);
    return { pricing, ready };
  }