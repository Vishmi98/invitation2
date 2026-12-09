import type { Metadata, Viewport } from "next";
import { homeFontVariables } from "./fonts";
import "./home.css";

const siteUrl = process.env.SITE_URL;

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: "Wedding Invitation Templates",
  description:
    "Online wedding invitations with a countdown, photo gallery, venue maps, music and an RSVP form. Open a template to see it live.",
};

export const viewport: Viewport = {
  themeColor: "#faf6ee",
};

/** Root layout for the home page. Each template under /templates has its own root layout. */
export default function HomeLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${homeFontVariables} antialiased`}>
      <body className="bg-[#faf6ee]">{children}</body>
    </html>
  );
}
