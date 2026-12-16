"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

// The Google tag exactly as Google Analytics gives it for this site (container GTM-PPX2L7PJ, stream G-G9XE4DNDB0).
const GTM_ID = "GTM-PPX2L7PJ";
// Private pages are never tracked: the admin area and the secret client links (/d, /r, /s, /v), whose addresses hold a private token.
const PRIVATE = ["/admin", "/d/", "/r/", "/s/", "/v/"];

export default function GoogleTagManager() {
  const path = usePathname() ?? "";
  if (PRIVATE.some((p) => path === p.replace(/\/$/, "") || path.startsWith(p))) return null;
  return (
    <>
      <Script id="google-tag-init" strategy="afterInteractive">{`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}</Script>
      <Script id="google-tag" src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} strategy="afterInteractive" />
    </>
  );
}
