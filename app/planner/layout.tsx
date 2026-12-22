import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wedding Table Planner",
  description: "Create a reception floor plan, manage guests and assign seats.",
};

export const viewport: Viewport = {
  themeColor: "#f5f1e8",
};

export default function PlannerLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
