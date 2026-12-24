import localFont from "next/font/local";

/** One self-hosted variable font for the whole site (32 KB), preloaded by next/font. */
export const sans = localFont({
  src: "./fonts/albert-sans-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-albert",
  display: "swap",
});
