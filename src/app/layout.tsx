import type { Metadata } from "next";
import { Toaster } from "@/components/ui/toaster";
import { CookieBanner } from "@/components/layout/cookie-banner";
import { PORTFOLIO_DATA } from "@/lib/data";
import "./globals.css";
import Script from "next/script";

const SITE_URL = "https://christopheroreagalleta.is-a.dev";
const { profile, site } = PORTFOLIO_DATA;
const SITE_TITLE = `${profile.name} — ${profile.title}`;

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: profile.tagline,
  verification: {
    google: "-1DyVJ-M8aFWLZwW19jXV0pXyfod6HWuWPs2ijhTYHk",
  },
  openGraph: {
    title: SITE_TITLE,
    description: profile.tagline,
    url: SITE_URL,
    siteName: site.brandName,
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { professional_experience } = PORTFOLIO_DATA;
  const sameAs = [
    profile.contact.linkedin,
    profile.contact.github,
    profile.contact.huggingface,
    profile.contact.medium,
  ].filter((url): url is string => Boolean(url));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": profile.name,
    "alternateName": ["Christopher Orea Galleta", "Chris Galleta", "christopheroreagalleta", "ChristopherOreaGalleta"],
    "url": SITE_URL,
    "sameAs": sameAs,
    "jobTitle": profile.title,
    "worksFor": {
      "@type": "Organization",
      "name": professional_experience[0]?.company ?? "Blend"
    }
  };

  return (
    <html lang="en" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Source+Code+Pro:wght@400;500&display=swap"
          rel="stylesheet"
        />
        {/* Google Tag Manager */}
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-5FQTSLCW');`}
        </Script>
        {/* End Google Tag Manager */}
        {/* Google Analytics 4 */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-DV2M2H4CG3"
          strategy="afterInteractive"
        />
        <Script id="ga4" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
var storedConsent = null;
try { storedConsent = localStorage.getItem('cv_privacy_consent_v1'); } catch (e) {}
gtag('consent', 'default', {
  analytics_storage: storedConsent === 'denied' ? 'denied' : 'granted',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied'
});
gtag('js', new Date());
gtag('config', 'G-DV2M2H4CG3');`}
        </Script>
        {/* End Google Analytics 4 */}
      </head>
      <body className="font-body antialiased">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5FQTSLCW"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        {children}
        <CookieBanner />
        <Toaster />
      </body>
    </html>
  );
}