import type { ReactNode } from "react";
import { Allura, Cormorant_Garamond } from "next/font/google";

import "@/app/templates/template_1/globals.css";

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

export default function PreviewLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <div
      className={`${allura.variable} ${cormorant.variable} antialiased`}
    >
      {children}
    </div>
  );
}
