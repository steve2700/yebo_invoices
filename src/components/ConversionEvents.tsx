"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Sends three events to Google Analytics: sign_up, begin_checkout and purchase.
// Nothing personal is ever sent: no name, email, phone or business details. Only the plan, the price and a payment reference.
type G = { dataLayer?: unknown[] };

function gtag(..._args: unknown[]) {
  const w = window as unknown as G;
  w.dataLayer = w.dataLayer || [];
  // Google's tag reads the "arguments" object, not an array.
  // eslint-disable-next-line prefer-rest-params
  w.dataLayer.push(arguments);
}

function once(key: string): boolean {
  try {
    if (sessionStorage.getItem(key)) return false;
    sessionStorage.setItem(key, "1");
  } catch { /* storage blocked: the address clean-up below still stops repeats */ }
  return true;
}

export default function ConversionEvents() {
  const path = usePathname();

  // The payment button was pressed (works for every plan button, no matter where it sits on the page).
  useEffect(() => {
    const onSubmit = (e: Event) => {
      const form = e.target as HTMLFormElement | null;
      if (!form || typeof form.getAttribute !== "function") return;
      if (!(form.getAttribute("action") ?? "").includes("/app/subscribe/checkout")) return;
      const plan = String(new FormData(form).get("plan") ?? "");
      gtag("event", "begin_checkout", { currency: "ZAR", items: [{ item_id: plan, item_name: plan }] });
    };
    document.addEventListener("submit", onSubmit, true);
    return () => document.removeEventListener("submit", onSubmit, true);
  }, []);

  // The server adds ?joined=1 after a new business is created and ?paid=... after a payment is confirmed. We report it once and tidy the address.
  useEffect(() => {
    const url = new URL(window.location.href);
    const joined = url.searchParams.get("joined");
    const paid = url.searchParams.get("paid");
    if (!joined && !paid) return;

    if (joined && once("yebo-ev-signup")) gtag("event", "sign_up", { method: "email" });
    if (paid) {
      const tx = url.searchParams.get("tx") || `plan-${paid}`;
      const value = Number(url.searchParams.get("v")) || 0;
      if (once(`yebo-ev-purchase-${tx}`)) {
        gtag("event", "purchase", { transaction_id: tx, currency: "ZAR", value, items: [{ item_id: paid, item_name: paid, price: value, quantity: 1 }] });
      }
    }
    ["joined", "paid", "tx", "v"].forEach((k) => url.searchParams.delete(k));
    window.history.replaceState(null, "", url.pathname + (url.search ? url.search : "") + url.hash);
  }, [path]);

  return null;
}
