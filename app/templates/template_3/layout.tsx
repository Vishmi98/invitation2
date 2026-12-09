import type { Metadata, Viewport } from "next";
import { EB_Garamond, Italiana, Jost, Pinyon_Script } from "next/font/google";
import { invitation } from "@/templates/template_3/content/invitation";
import "./globals.css";

const italiana = Italiana({ subsets: ["latin"], weight: "400", variable: "--font-italiana" });
const pinyon = Pinyon_Script({ subsets: ["latin"], weight: "400", variable: "--font-pinyon" });
const jost = Jost({ subsets: ["latin"], variable: "--font-jost" });
const garamond = EB_Garamond({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-garamond" });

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
  themeColor: "#161f33",
  viewportFit: "cover",
};

/** Runs before first paint, so the cover and scroll-reveal only apply when JavaScript is running. */
const JS_FLAG_SCRIPT = `document.documentElement.dataset.js=""`;

export default function MidnightSealLayout({ children }: LayoutProps<"/templates/template_3">) {
  const fonts = [italiana, pinyon, jost, garamond].map((f) => f.variable).join(" ");
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning className={`${fonts} antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: JS_FLAG_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
