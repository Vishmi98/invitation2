import type { ReactNode } from "react";
import { homeFontVariables } from "../../(home)/fonts";
import "../../(home)/home.css";

export default function DashboardLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${homeFontVariables} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
