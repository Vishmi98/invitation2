import type { ReactNode } from "react";
import { Allura, Cormorant_Garamond } from "next/font/google";

import "./template-1.css";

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

export default function PublicInvitationLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${allura.variable} ${cormorant.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
