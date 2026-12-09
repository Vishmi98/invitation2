import { Allura, Cormorant_Garamond } from "next/font/google";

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

/** Font variables for the home page and the 404 page; home.css maps them to font-serif / font-script. */
export const homeFontVariables = `${allura.variable} ${cormorant.variable}`;
