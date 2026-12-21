import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { invitation } from "@/templates/template_7/content/invitation";
import "./globals.css";

const cormorant = localFont({
  src: "../../../assets/fonts/CormorantGaramond-SemiBold.ttf",
  variable: "--font-cormorant",
  weight: "600",
});

const greatVibes = localFont({
  src: "../../../assets/fonts/GreatVibes-Regular.ttf",
  variable: "--font-great-vibes",
  weight: "400",
});

const montserrat = localFont({
  src: "../../../assets/fonts/Montserrat-Medium.ttf",
  variable: "--font-montserrat",
  weight: "500",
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
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#5d060c",
  viewportFit: "cover",
};

const JS_FLAG_SCRIPT = `document.documentElement.dataset.js=""`;

export default function CrimsonLaceLayout({ children }: { children: ReactNode }) {
  const fontVariables = [cormorant, greatVibes, montserrat]
    .map((font) => font.variable)
    .join(" ");

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${fontVariables} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: JS_FLAG_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
