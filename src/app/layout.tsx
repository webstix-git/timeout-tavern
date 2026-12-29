import type { Metadata } from "next";
import "./globals.css";
import BackToTop from "@/components/BackToTop";
import ElfsightLoader from "@/components/ElfsightLoader";
import JsonLd from "@/components/JsonLd";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { restaurantJsonLd } from "@/lib/schema";
import {
  HOME_DESCRIPTION,
  HOME_TITLE,
  OG_IMAGE,
  OG_IMAGE_ALT,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: HOME_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "TimeOut Tavern",
    "Schmitty's TimeOut Tavern",
    "La Crescent MN",
    "bar and grill",
    "wings",
    "happy hour",
    "catering",
    "private events",
  ],
  authors: [{ name: "Schmitty's TimeOut Tavern" }],
  creator: "Schmitty's TimeOut Tavern",
  publisher: "Schmitty's TimeOut Tavern",
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    shortcut: ["/favicon.ico"],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: OG_IMAGE_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [OG_IMAGE],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <meta name="google-site-verification" content="ozhxFvL2JHgBjOwaJYd6Cd2kGP1Jc53i1gZBsrISnW0" />
        <script
          defer
          data-site="8c98438ed55d41a4"
          data-endpoint="https://c--35090d08-71c8-4bb1-86cf-86e94c6a308a-prod.lovable.cloud/functions/v1/track-event"
          src="https://midwestfamilyportal.com/track.js"
        ></script>
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-N4CCN2Q3"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
`,
          }}
        />
      </head>
      <body>
        <JsonLd data={restaurantJsonLd()} />
        <div className="site-shell">
          <SiteHeader />
          <main className="site-main">{children}</main>
          <SiteFooter />
          <BackToTop />
          <ElfsightLoader />
        </div>
      </body>
    </html>
  );
}
