"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

// A bar that floats at the bottom of the screen on the guide pages, so the way to join Yebo is always one tap away.
// It can be closed, and stays closed for the rest of that visit.
export default function JoinBar() {
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("yebo-join-bar-closed") === "1") setClosed(true);
    } catch {
      /* storage can be blocked: the bar just shows */
    }
  }, []);

  if (closed) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <div className="pointer-events-auto mx-auto flex max-w-2xl items-center gap-3 rounded-2xl bg-yebo-deep p-2.5 pl-4 text-white shadow-[0_12px_40px_-8px_rgba(0,0,0,.45)] ring-1 ring-white/10">
        <p className="min-w-0 flex-1 text-sm leading-5">
          <span className="block font-extrabold">Run your own business?</span>
          <span className="block text-white/70">Quotes by voice. From R49 a month.</span>
        </p>
        <Link href="/login" className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-xl bg-lime px-4 text-sm font-extrabold text-ink transition hover:brightness-95 sm:px-6">
          Join Yebo Invoices
        </Link>
        <button
          type="button"
          aria-label="Close"
          onClick={() => {
            setClosed(true);
            try {
              sessionStorage.setItem("yebo-join-bar-closed", "1");
            } catch {
              /* ignore */
            }
          }}
          className="inline-flex size-9 shrink-0 items-center justify-center rounded-full text-lg leading-none text-white/60 transition hover:bg-white/10 hover:text-white"
        >
          ×
        </button>
      </div>
    </div>
  );
}
