"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Slide } from "@/lib/wrapped";

type Props = { business: string; year: number; slides: Slide[]; summary: { label: string; value: string }[]; starter: boolean; zero?: boolean };

const TONES: Record<string, { bg: string; fg: string; accent: string }> = {
  deep: { bg: "#0C3B2E", fg: "#FFFFFF", accent: "#C6F24E" },
  green: { bg: "#0F8A5F", fg: "#FFFFFF", accent: "#F2B21B" },
  sun: { bg: "#F2B21B", fg: "#0C3B2E", accent: "#0C3B2E" },
  ink: { bg: "#14201A", fg: "#FFFFFF", accent: "#C6F24E" },
};
const SITE = "https://yeboinvoices.com";

function wrap(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxW: number, lh: number) {
  const words = text.split(" ");
  let line = "";
  for (const w of words) {
    const t = line ? line + " " + w : w;
    if (ctx.measureText(t).width > maxW && line) { ctx.fillText(line, x, y); line = w; y += lh; } else line = t;
  }
  if (line) ctx.fillText(line, x, y);
  return y + lh;
}

export function drawShareImage(canvas: HTMLCanvasElement, p: Props) {
  const W = 1080, H = 1920;
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#0C3B2E"; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#0F8A5F"; ctx.beginPath(); ctx.arc(W - 120, 260, 420, 0, Math.PI * 2); ctx.fill();
  ctx.textAlign = "left"; ctx.fillStyle = "#C6F24E";
  ctx.font = "800 44px system-ui, sans-serif"; ctx.fillText("YEBO WRAPPED " + p.year, 90, 170);
  ctx.fillStyle = "#FFFFFF"; ctx.font = "800 96px system-ui, sans-serif";
  let y = wrap(ctx, p.business, 90, 420, W - 180, 108);
  ctx.fillStyle = "#C6F24E"; ctx.font = "700 52px system-ui, sans-serif";
  y = wrap(ctx, p.starter ? "my first months on Yebo" : `my ${p.year} on Yebo`, 90, y + 10, W - 180, 64);
  y = Math.max(y + 90, 820);
  for (const s of p.summary) {
    ctx.fillStyle = "#FFFFFF"; ctx.font = "800 128px system-ui, sans-serif"; ctx.fillText(s.value, 90, y);
    ctx.fillStyle = "rgba(255,255,255,0.7)"; ctx.font = "600 44px system-ui, sans-serif"; ctx.fillText(s.label, 90, y + 66);
    y += 250;
  }
  ctx.fillStyle = "#C6F24E"; ctx.fillRect(90, H - 360, W - 180, 4);
  ctx.fillStyle = "#FFFFFF"; ctx.font = "800 54px system-ui, sans-serif"; ctx.fillText("Quotes by voice. From R49 a month.", 90, H - 270);
  ctx.fillStyle = "#C6F24E"; ctx.font = "800 72px system-ui, sans-serif"; ctx.fillText("yeboinvoices.com", 90, H - 170);
}

export default function WrappedDeck(p: Props) {
  const { slides } = p;
  const total = slides.length + 1; // last card is the share card
  const [i, setI] = useState(0);
  const rail = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const on = () => setI(Math.round(el.scrollLeft / el.clientWidth));
    el.addEventListener("scroll", on, { passive: true });
    return () => el.removeEventListener("scroll", on);
  }, []);

  const go = (n: number) => rail.current?.scrollTo({ left: n * rail.current.clientWidth, behavior: "smooth" });
  const text = `${p.business} on Yebo Invoices: ${p.summary.map((s) => `${s.value} ${s.label.toLowerCase()}`).join(", ")}. Quotes by voice, from R49 a month. ${SITE}`;

  async function share() {
    setMsg("");
    try {
      const c = canvas.current!;
      drawShareImage(c, p);
      const blob: Blob | null = await new Promise((r) => c.toBlob(r, "image/png"));
      if (!blob) throw new Error("no image");
      const file = new File([blob], "my-year-on-yebo.png", { type: "image/png" });
      if (navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file], text, title: "My year on Yebo" }); return; }
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = "my-year-on-yebo.png"; a.click();
      setMsg("Saved. Post it on your WhatsApp status.");
    } catch (e) {
      if ((e as Error)?.name !== "AbortError") setMsg("Could not make the picture. Try the WhatsApp button.");
    }
  }

  return (
    <div className="fixed inset-0 z-[60] bg-yebo-deep text-white">
      <div className="absolute inset-x-0 top-0 z-10 flex items-center gap-1.5 px-4 pt-4">
        {Array.from({ length: total }).map((_, n) => (
          <button key={n} aria-label={`Go to card ${n + 1}`} onClick={() => go(n)} className="h-1 flex-1 rounded-full" style={{ background: n <= i ? "#C6F24E" : "rgba(255,255,255,.3)" }} />
        ))}
      </div>
      <Link href="/app" aria-label="Close" className="absolute right-3 top-8 z-10 grid h-10 w-10 place-items-center rounded-full bg-black/25 text-xl font-bold">×</Link>
      <div ref={rail} className="flex h-full w-full snap-x snap-mandatory overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {slides.map((s, n) => {
          const t = TONES[s.tone ?? "deep"];
          return (
            <section key={n} className="flex h-full w-full shrink-0 snap-center flex-col justify-center px-8" style={{ background: t.bg, color: t.fg }}>
              <p className="text-sm font-extrabold uppercase tracking-[.18em]" style={{ color: t.accent }}>{s.kicker}</p>
              <p className="mt-4 break-words text-6xl font-extrabold leading-[1.02] sm:text-7xl">{s.big}</p>
              <p className="mt-6 max-w-md text-lg leading-8 opacity-90">{s.line}</p>
              {n === 0 && <p className="mt-10 text-sm font-bold opacity-70">Swipe →</p>}
            </section>
          );
        })}
        <section className="flex h-full w-full shrink-0 snap-center flex-col justify-center bg-yebo-deep px-8">
          <p className="text-sm font-extrabold uppercase tracking-[.18em] text-lime">Thank you</p>
          <p className="mt-4 text-4xl font-extrabold leading-tight">Thank you for backing a small South African product.</p>
          <p className="mt-5 max-w-md text-lg leading-8 text-white/85">Know someone with a business, like a builder, plumber, electrician or painter? Share your year and send them to Yebo Invoices.</p>
          {p.zero && <Link href="/app" className="mt-8 block rounded-full bg-lime px-6 py-4 text-center text-base font-extrabold text-yebo-deep">Make my first quote</Link>}
          <button onClick={share} className={p.zero ? "mt-3 w-full rounded-full border border-white/40 px-6 py-4 text-base font-bold" : "mt-8 rounded-full bg-lime px-6 py-4 text-base font-extrabold text-yebo-deep"}>Share my year as a picture</button>
          <a className="mt-3 block rounded-full border border-white/40 px-6 py-4 text-center text-base font-bold" target="_blank" rel="noreferrer" href={`https://wa.me/?text=${encodeURIComponent(text)}`}>Send on WhatsApp</a>
          {msg && <p className="mt-4 text-sm text-lime" role="status">{msg}</p>}
          <p className="mt-6 text-sm text-white/60">Happy festive season. January is when new jobs get quoted.</p>
        </section>
      </div>
      {i < total - 1 && <button aria-label="Next" onClick={() => go(i + 1)} className="absolute bottom-6 right-5 z-10 grid h-12 w-12 place-items-center rounded-full bg-lime text-xl font-extrabold text-yebo-deep">→</button>}
      <canvas ref={canvas} className="hidden" />
    </div>
  );
}
