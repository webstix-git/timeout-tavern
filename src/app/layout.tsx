import type { Metadata } from "next";
import "./globals.css";
import BackToTop from "@/components/BackToTop";
import ElfsightLoader from "@/components/ElfsightLoader";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const SITE_NAME = "TimeOut Tavern";
const SITE_TITLE = "TimeOut Tavern | La Crescent, MN";
const SITE_DESCRIPTION =
  "Local bar & grill in La Crescent, Minnesota. Award-winning wings, signature cocktails, sports on every TV. Open every day at 11 AM. Est. 2014.";
const SITE_URL = "https://www.schmittystimeout.com";
const OG_IMAGE = "/assets/og/og-default.jpg";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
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
  alternates: {
    canonical: "/",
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
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "TimeOut Tavern in La Crescent, Minnesota",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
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
