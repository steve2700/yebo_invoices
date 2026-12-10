"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Slide } from "@/lib/wrapped";

type Props = { business: string; year: number; slides: Slide[]; summary: { label: string; value: string }[]; starter: boolean; zero?: boolean };

const TONES: Record<string, { from: string; to: string; fg: string; accent: string; blob: string }> = {
  deep: { from: "#0C3B2E", to: "#082a20", fg: "#FFFFFF", accent: "#C6F24E", blob: "rgba(198,242,78,.14)" },
  green: { from: "#12A06F", to: "#0B7A55", fg: "#FFFFFF", accent: "#FFE08A", blob: "rgba(255,255,255,.14)" },
  sun: { from: "#F7BE2E", to: "#EDA10E", fg: "#0C3B2E", accent: "#0C3B2E", blob: "rgba(12,59,46,.12)" },
  ink: { from: "#14201A", to: "#0b140f", fg: "#FFFFFF", accent: "#C6F24E", blob: "rgba(198,242,78,.12)" },
};
const SITE = "https://yeboinvoices.com";

const CSS = `
@keyframes wUp{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}
@keyframes wPop{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:scale(1)}}
@keyframes wFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}
.w-up{animation:wUp .7s cubic-bezier(.2,.7,.2,1) both}
.w-pop{animation:wPop .7s cubic-bezier(.2,1.2,.3,1) both}
.w-float{animation:wFloat 7s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){.w-up,.w-pop,.w-float{animation:none!important}}
`;

// Counts a number up from zero when its card is on screen. "R102 062" and "15" count; words such as "November" just show.
function Big({ text, run }: { text: string; run: boolean }) {
  const m = /^(R?)(\d[\d ]*)$/.exec(text);
  const target = m ? Number(m[2].replace(/ /g, "")) : 0;
  const [v, setV] = useState(target);
  useEffect(() => {
    if (!m || !run) { setV(target); return; }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setV(target); return; }
    let raf = 0; const t0 = performance.now(); const dur = 1100;
    setV(0);
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / dur);
      setV(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run, text]);
  if (!m) return <>{text}</>;
  return <>{m[1]}{String(v).replace(/\B(?=(\d{3})+(?!\d))/g, " ")}</>;
}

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

function round(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}

export function drawShareImage(canvas: HTMLCanvasElement, p: Props) {
  const W = 1080, H = 1920;
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#0F4A3A"); g.addColorStop(1, "#06231b");
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "rgba(18,160,111,.55)"; ctx.beginPath(); ctx.arc(W - 80, 200, 460, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "rgba(198,242,78,.07)"; ctx.beginPath(); ctx.arc(40, H - 480, 340, 0, Math.PI * 2); ctx.fill();
  // brand mark
  ctx.fillStyle = "#0F8A5F"; round(ctx, 90, 90, 96, 96, 26); ctx.fill();
  ctx.fillStyle = "#FFFFFF"; ctx.font = "800 64px system-ui, sans-serif"; ctx.textAlign = "center"; ctx.fillText("Y", 138, 160);
  ctx.textAlign = "left"; ctx.fillStyle = "#FFFFFF"; ctx.font = "800 56px system-ui, sans-serif"; ctx.fillText("Yebo", 210, 158);
  ctx.fillStyle = "#C6F24E"; ctx.font = "800 40px system-ui, sans-serif"; ctx.fillText(`WRAPPED ${p.year}`, 90, 290);
  ctx.fillStyle = "#FFFFFF"; ctx.font = "800 104px system-ui, sans-serif";
  let y = wrap(ctx, p.business, 90, 420, W - 180, 116);
  ctx.fillStyle = "#C6F24E"; ctx.font = "700 54px system-ui, sans-serif";
  y = wrap(ctx, p.starter ? "my first months on Yebo" : `my ${p.year} on Yebo`, 90, y + 6, W - 180, 66);
  y = Math.max(y + 70, 760);
  for (const s of p.summary) {
    ctx.fillStyle = "rgba(255,255,255,.10)"; round(ctx, 90, y - 20, W - 180, 230, 40); ctx.fill();
    ctx.fillStyle = "#FFFFFF"; ctx.font = "800 120px system-ui, sans-serif"; ctx.fillText(s.value, 130, y + 105);
    ctx.fillStyle = "rgba(255,255,255,.72)"; ctx.font = "600 42px system-ui, sans-serif"; ctx.fillText(s.label, 130, y + 170);
    y += 260;
  }
  ctx.fillStyle = "#C6F24E"; round(ctx, 90, H - 330, W - 180, 190, 48); ctx.fill();
  ctx.fillStyle = "#0C3B2E"; ctx.font = "800 44px system-ui, sans-serif"; ctx.fillText("Quotes by voice. From R49 a month.", 130, H - 238);
  ctx.font = "800 64px system-ui, sans-serif"; ctx.fillText("yeboinvoices.com", 130, H - 168);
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

  const go = (n: number) => rail.current?.scrollTo({ left: Math.max(0, Math.min(total - 1, n)) * rail.current.clientWidth, behavior: "smooth" });
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "ArrowRight") go(i + 1); if (e.key === "ArrowLeft") go(i - 1); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  });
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

  const Mark = ({ light }: { light?: boolean }) => (
    <div className="flex items-center gap-2">
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-yebo text-base font-extrabold text-white">Y</span>
      <span className="text-lg font-extrabold" style={{ color: light ? "#0C3B2E" : "#fff" }}>Yebo</span>
    </div>
  );

  return (
    <div className="fixed inset-0 z-[60] bg-[#06231b] md:flex md:items-center md:justify-center">
      <style>{CSS}</style>
      <div className="relative h-full w-full overflow-hidden bg-yebo-deep text-white md:h-[min(94vh,840px)] md:w-[410px] md:rounded-[36px] md:shadow-[0_30px_80px_rgba(0,0,0,.55)] md:ring-1 md:ring-white/15">
        <div className="absolute inset-x-0 top-0 z-20 flex items-center gap-1.5 px-4 pt-4">
          {Array.from({ length: total }).map((_, n) => (
            <button key={n} aria-label={`Go to card ${n + 1}`} onClick={() => go(n)} className="h-1 flex-1 rounded-full transition-colors" style={{ background: n <= i ? "#C6F24E" : "rgba(255,255,255,.3)" }} />
          ))}
        </div>
        <Link href="/app" aria-label="Close" className="absolute right-3 top-8 z-20 grid h-10 w-10 place-items-center rounded-full bg-black/25 text-xl font-bold">×</Link>

        <div ref={rail} className="flex h-full w-full snap-x snap-mandatory overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {slides.map((s, n) => {
            const t = TONES[s.tone ?? "deep"];
            const on = i === n;
            return (
              <section key={n} className="relative flex h-full w-full shrink-0 snap-center flex-col justify-center overflow-hidden px-8" style={{ background: `linear-gradient(165deg, ${t.from}, ${t.to})`, color: t.fg }}>
                <div className="w-float pointer-events-none absolute -right-24 -top-16 h-72 w-72 rounded-full" style={{ background: t.blob }} />
                <div className="w-float pointer-events-none absolute -bottom-28 -left-20 h-80 w-80 rounded-full" style={{ background: t.blob, animationDelay: "-3s" }} />
                <div className="absolute left-8 top-14 z-10"><Mark light={s.tone === "sun"} /></div>
                <div key={on ? "on" : "off"} className="relative z-10">
                  <p className={on ? "w-up inline-block rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-[.16em]" : "inline-block rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-[.16em]"} style={{ background: t.blob, color: t.accent, animationDelay: ".05s" }}>{s.kicker}</p>
                  <p className={(on ? "w-pop " : "") + "mt-5 break-words text-6xl font-extrabold leading-[1.02] sm:text-7xl"} style={{ animationDelay: ".15s" }}><Big text={s.big} run={on} /></p>
                  <p className={(on ? "w-up " : "") + "mt-6 max-w-sm text-lg leading-8 opacity-90"} style={{ animationDelay: ".35s" }}>{s.line}</p>
                  {n === 0 && <p className="mt-10 text-sm font-bold opacity-70">Swipe →</p>}
                </div>
              </section>
            );
          })}
          <section className="relative flex h-full w-full shrink-0 snap-center flex-col justify-center overflow-hidden px-8" style={{ background: "linear-gradient(165deg,#0C3B2E,#06231b)" }}>
            <div className="w-float pointer-events-none absolute -right-24 -top-16 h-72 w-72 rounded-full bg-[rgba(198,242,78,.14)]" />
            <div className="absolute left-8 top-14 z-10"><Mark /></div>
            <div className="relative z-10">
              <p className="text-xs font-extrabold uppercase tracking-[.16em] text-lime">Thank you</p>
              <p className="mt-4 text-4xl font-extrabold leading-tight">Thank you for backing a small South African product.</p>
              <p className="mt-5 max-w-md text-base leading-7 text-white/85">Know someone with a business, like a builder, plumber, electrician or painter? Share your year and send them to Yebo Invoices.</p>
              {p.zero && <Link href="/app" className="mt-7 block rounded-full bg-lime px-6 py-4 text-center text-base font-extrabold text-yebo-deep">Make my first quote</Link>}
              <button onClick={share} className={p.zero ? "mt-3 w-full rounded-full border border-white/40 px-6 py-4 text-base font-bold" : "mt-7 w-full rounded-full bg-lime px-6 py-4 text-base font-extrabold text-yebo-deep"}>Share my year as a picture</button>
              <a className="mt-3 block rounded-full border border-white/40 px-6 py-4 text-center text-base font-bold" target="_blank" rel="noreferrer" href={`https://wa.me/?text=${encodeURIComponent(text)}`}>Send on WhatsApp</a>
              {msg && <p className="mt-4 text-sm text-lime" role="status">{msg}</p>}
              <p className="mt-6 text-sm text-white/60">Happy festive season. January is when new jobs get quoted.</p>
            </div>
          </section>
        </div>
        {i < total - 1 && <button aria-label="Next" onClick={() => go(i + 1)} className="absolute bottom-6 right-5 z-20 grid h-12 w-12 place-items-center rounded-full bg-lime text-xl font-extrabold text-yebo-deep shadow-lg">→</button>}
        {i > 0 && <button aria-label="Back" onClick={() => go(i - 1)} className="absolute bottom-6 left-5 z-20 grid h-12 w-12 place-items-center rounded-full bg-white/15 text-xl font-extrabold text-white">←</button>}
      </div>
      <canvas ref={canvas} className="hidden" />
    </div>
  );
}
