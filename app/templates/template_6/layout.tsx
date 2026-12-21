import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { invitation } from "@/templates/template_6/content/invitation";
import "./globals.css";

const cormorant = localFont({
  src: "../../../assets/fonts/CormorantGaramond-SemiBold.ttf",
  variable: "--font-cormorant",
  weight: "600",
});
const allura = localFont({
  src: "../../../assets/fonts/Allura-Regular.ttf",
  variable: "--font-allura",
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
  themeColor: "#18352f",
  viewportFit: "cover",
};

const JS_FLAG_SCRIPT = `document.documentElement.dataset.js=""`;

export default function ForestVowLayout({ children }: { children: ReactNode }) {
  const fontVariables = [cormorant, allura, montserrat].map((font) => font.variable).join(" ");
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning className={`${fontVariables} antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: JS_FLAG_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
