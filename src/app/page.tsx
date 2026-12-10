import type { Metadata } from "next";
import Link from "next/link";
import {
  DEFAULT_LOCALE,
  LOCALES,
  LOCALE_NAMES,
  LOCALE_TAGS,
  SITE_URL,
  path,
} from "@/content/site";
import { fontClass } from "./fonts";
import { LogoMark } from "@/components/layout/logo";
import { themeInitScript } from "@/lib/theme-script";
import { VERIFICATION_META } from "@/lib/seo";
import "./globals.css";

const target = path(DEFAULT_LOCALE);

/**
 * Picks the language for a visitor of the bare domain. Order:
 *   1. browser language Ukrainian            -> /uk/
 *   2. country by IP is Ukraine              -> /uk/  (Ukrainians with an
 *      English or Russian system language)
 *   3. browser language Russian              -> /ru/
 *   4. anything else                         -> /en/
 * The country comes from Cloudflare's own same-origin `/cdn-cgi/trace`
 * (`loc=UA`), so no third-party service is called. If it does not answer
 * within the timeout, the visitor gets the Ukrainian fallback. Only this page
 * redirects; `/uk/`, `/en/`, `/ru/` URLs always open as they are.
 */
const TRACE_TIMEOUT_MS = 1200;
const redirectScript = `(function(){
var P=${JSON.stringify({ uk: path("uk"), en: path("en"), ru: path("ru") })},F=${JSON.stringify(target)},done=false;
function go(u){if(!done){done=true;location.replace(u);}}
try{
var l=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||""];
var has=function(c){for(var i=0;i<l.length;i++){if(String(l[i]).toLowerCase().split("-")[0]===c)return true;}return false;};
if(has("uk"))return go(P.uk);
var rest=has("ru")?P.ru:P.en;
if(!window.fetch)return go(F);
setTimeout(function(){go(F);},${TRACE_TIMEOUT_MS});
fetch("/cdn-cgi/trace",{cache:"no-store"}).then(function(r){return r.ok?r.text():"";}).then(function(t){
var m=/^loc=([A-Z]{2})$/m.exec(t);
go(m?(m[1]==="UA"?P.uk:rest):F);
}).catch(function(){go(F);});
}catch(e){go(F);}
})();`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "DVO Corp",
  description: "Infrastructure engineering: cloud, operations, automation and AI integrations.",
  alternates: {
    canonical: `${SITE_URL}${target}`,
  },
  // The root URL only forwards to a locale; it should not compete in search.
  robots: { index: false, follow: true },
  // Bing checks the site root, so the ownership tag must be here as well.
  verification: VERIFICATION_META,
};

/**
 * Entry point for https://dvocorp.com — forwards to the default locale.
 *
 * There is no server to issue a 301 on GitHub Pages, so the redirect is done
 * three ways: an inline script that picks the language (see above), a
 * `<meta http-equiv="refresh">` in `<noscript>` for visitors without
 * JavaScript, and real links as the final fallback.
 */
export default function RootRedirectPage() {
  return (
    <html lang={LOCALE_TAGS[DEFAULT_LOCALE]} className={fontClass}>
      <head>
        {/* Inside <noscript>: with JavaScript on, the script below decides. */}
        <noscript>
          <meta httpEquiv="refresh" content={`0; url=${target}`} />
        </noscript>
        <link rel="canonical" href={`${SITE_URL}${target}`} />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          dangerouslySetInnerHTML={{
            __html: redirectScript,
          }}
        />
      </head>
      <body className="min-h-dvh antialiased">
        <main className="flex min-h-dvh flex-col items-center justify-center gap-6 px-6 text-center">
          <LogoMark className="size-12" />
          <p className="text-sm text-muted-foreground">
            DVO Corp — Deploy · Verify · Operate
          </p>
          <nav className="flex flex-wrap items-center justify-center gap-3">
            {LOCALES.map((locale) => (
              <Link
                key={locale}
                href={path(locale)}
                hrefLang={LOCALE_TAGS[locale]}
                className="rounded-md border border-border px-4 py-2 text-sm transition-colors hover:border-primary/60"
              >
                {LOCALE_NAMES[locale]}
              </Link>
            ))}
          </nav>
        </main>
      </body>
    </html>
  );
}
