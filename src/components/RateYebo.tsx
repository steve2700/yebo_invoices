"use client";

import { useEffect, useState } from "react";
import { submitRating } from "@/app/rate-actions";

type Props = { kind: "owner" | "client"; token?: string; color?: string; dismissable?: boolean };
const WORDS = ["", "Poor", "Fair", "Good", "Great", "Excellent"];
const KEY = "yebo-rate-later";

// A quiet "Rate your experience" card. After a rating it says thank you and then disappears. The server never shows it again.
export default function RateYebo({ kind, token, color = "#0F8A5F", dismissable }: Props) {
  const [stars, setStars] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  const [state, setState] = useState<"idle" | "saving" | "thanks" | "gone">("idle");
  const [err, setErr] = useState("");

  useEffect(() => {
    if (!dismissable) return;
    try { const t = Number(localStorage.getItem(KEY) ?? 0); if (t && Date.now() - t < 14 * 86400_000) setState("gone"); } catch { /* storage can be blocked */ }
  }, [dismissable]);

  useEffect(() => {
    if (state !== "thanks") return;
    const t = setTimeout(() => setState("gone"), 3500);
    return () => clearTimeout(t);
  }, [state]);

  if (state === "gone") return null;
  const shown = hover || stars;

  async function send() {
    setErr(""); setState("saving");
    const r = await submitRating(kind, token ?? null, stars, comment);
    if (r.ok) setState("thanks"); else { setErr(r.message ?? "Could not save that."); setState("idle"); }
  }

  return (
    <section aria-label="Rate Yebo" className="mb-4 rounded-2xl border border-black/10 bg-white p-4 text-ink shadow-sm">
      {state === "thanks" ? (
        <p role="status" className="text-center text-sm font-bold">Thank you! That really helps us. 💚</p>
      ) : (
        <>
          <p className="text-sm font-extrabold">{kind === "owner" ? "Rate your experience with Yebo" : "Rate your experience"}</p>
          <p className="mt-0.5 text-xs text-ink/60">{kind === "owner" ? "Takes five seconds and helps us make Yebo better for you." : "How easy was it to view and answer this on Yebo?"}</p>
          <div className="mt-3 flex items-center gap-1" onMouseLeave={() => setHover(0)}>
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} type="button" aria-label={`${n} star${n === 1 ? "" : "s"}`} aria-pressed={stars === n} onMouseEnter={() => setHover(n)} onClick={() => setStars(n)} className="grid size-11 place-items-center rounded-lg text-3xl leading-none transition-transform active:scale-90" style={{ color: n <= shown ? "#F2B21B" : "#D5D9D6" }}>★</button>
            ))}
            {shown > 0 && <span className="ml-2 text-sm font-bold text-ink/70">{WORDS[shown]}</span>}
          </div>
          {stars > 0 && (
            <div className="mt-3">
              <label className="sr-only" htmlFor={`rate-${kind}`}>Anything to add? (optional)</label>
              <textarea id={`rate-${kind}`} value={comment} onChange={(e) => setComment(e.target.value)} maxLength={500} rows={2} placeholder={stars <= 3 ? "What could be better? (optional)" : "Anything to add? (optional)"} className="w-full rounded-xl border border-black/15 bg-white p-3 text-sm" />
              <button type="button" onClick={send} disabled={state === "saving"} className="mt-2 min-h-11 rounded-full px-5 text-sm font-extrabold text-white disabled:opacity-60" style={{ background: color }}>{state === "saving" ? "Sending…" : "Send my rating"}</button>
            </div>
          )}
          {err && <p role="alert" className="mt-2 text-xs font-bold text-red-700">{err}</p>}
          {dismissable && stars === 0 && (
            <button type="button" onClick={() => { try { localStorage.setItem(KEY, String(Date.now())); } catch { /* ignore */ } setState("gone"); }} className="mt-2 text-xs font-bold text-ink/50 underline">Not now</button>
          )}
        </>
      )}
    </section>
  );
}
