import type { Metadata, Viewport } from "next";
import { Alex_Brush, Cinzel, Crimson_Pro } from "next/font/google";
import { invitation } from "@/templates/template_4/content/invitation";
import "./globals.css";

const cinzel = Cinzel({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-cinzel" });
const alexBrush = Alex_Brush({ subsets: ["latin"], weight: "400", variable: "--font-alex-brush" });
const crimson = Crimson_Pro({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-crimson" });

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
  themeColor: "#2d3b2f",
  viewportFit: "cover",
};

/** Runs before first paint, so the cover and scroll-reveal only apply when JavaScript is running. */
const JS_FLAG_SCRIPT = `document.documentElement.dataset.js=""`;

export default function CandlelitGraceLayout({ children }: LayoutProps<"/templates/template_4">) {
  const fonts = [cinzel, alexBrush, crimson].map((f) => f.variable).join(" ");
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning className={`${fonts} antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: JS_FLAG_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
