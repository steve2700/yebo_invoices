import { escapeHtml } from "@/lib/email";

export const THANKS_CAMPAIGN = "thanks-2026-12";
export const THANKS_SUBJECT = "Thank you for joining Yebo Invoices (your 2026 recap is inside)";

export function thanksWhatsApp(name: string, base: string) {
  return `Hi ${name} 👋 It's Yebo Invoices. Thank you for joining us and for backing a small South African product. It means a lot.\n\nYour 2026 on Yebo is ready: ${base}/app/wrapped\n\nOne favour: do you know someone who runs a business, like a builder, plumber, electrician, painter or any trade? Please send them this link so they can join too:\n${base}\n\nQuotes by voice, sent in minutes, from R49 a month.\n\nHave a great festive season. Stuck on anything? WhatsApp us on 069 382 4908 (8am to 5pm).`;
}

export function thanksEmail(name: string, base: string) {
  const n = escapeHtml(name);
  const btn = "display:inline-block;background:#C6F24E;color:#0C3B2E;font-weight:800;text-decoration:none;padding:14px 22px;border-radius:999px";
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;background:#F2F6F3;padding:24px"><div style="max-width:520px;margin:0 auto;background:#fff;border-radius:16px;overflow:hidden">
<div style="background:#0C3B2E;color:#fff;padding:22px 24px"><div style="font-size:12px;letter-spacing:.18em;font-weight:800;color:#C6F24E">YEBO INVOICES</div><div style="font-size:24px;font-weight:800;margin-top:6px">Thank you, ${n}</div></div>
<div style="padding:24px;color:#14201A;font-size:16px;line-height:1.6">
<p>Thank you for joining Yebo Invoices. Backing a small South African product means a lot to us, and as the year ends we wanted to say it properly.</p>
<p>Your year on Yebo is ready to swipe through: quotes sent, clients who said yes and more. Not sent a quote yet? Your recap is a short one, and your first quote takes about 3 minutes.</p>
<p><a href="${base}/app/wrapped" style="${btn}">See my 2026 on Yebo</a></p>
<p><strong>One favour.</strong> Do you know someone who runs a business, such as a builder, plumber, electrician, painter or any other trade? Please send them this link so they can join too:</p>
<p><a href="${base}" style="color:#0F8A5F;font-weight:700">${base.replace(/^https?:\/\//, "")}</a></p>
<p>Quotes by voice, sent in minutes, from R49 a month.</p>
<p>Have a great festive season and a strong start in January. Stuck on anything? WhatsApp us on 069 382 4908 (8am to 5pm).</p>
<p style="margin-top:24px">The Yebo Invoices team</p></div>
<div style="padding:14px 24px;background:#F2F6F3;color:#5b6b62;font-size:12px">You are getting this once because you joined Yebo Invoices.</div></div></div>`;
  return html;
}
