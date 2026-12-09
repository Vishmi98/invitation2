import type { Metadata, Viewport } from "next";
import { Allura, Cormorant_Garamond } from "next/font/google";
import { invitation } from "@/templates/template_1/content/invitation";
import "./globals.css";

const allura = Allura({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-allura",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const siteUrl = process.env.SITE_URL;

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: invitation.site.title,
  description: invitation.site.description,
  openGraph: {
    title: invitation.site.title,
    description: invitation.site.description,
    type: "website",
  },
  // A private invitation: keep it out of search engines.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#fbf6ea",
  viewportFit: "cover",
};

/** Runs before first paint, so scroll-reveal only hides content when JavaScript is running. */
const JS_FLAG_SCRIPT = `document.documentElement.dataset.js=""`;

export default function RootLayout({ children }: LayoutProps<"/templates/template_1">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${allura.variable} ${cormorant.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: JS_FLAG_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
