import { Old_Standard_TT, Karla, Kalam, Courier_Prime } from "next/font/google";
import { center } from "./content";
import "./globals.css";

// next/font downloads these fonts at build time and serves them from our own site.
const serif = Old_Standard_TT({ subsets: ["latin"], weight: ["400", "700"], variable: "--serif" });
const sans = Karla({ subsets: ["latin"], variable: "--sans" });
const hand = Kalam({ subsets: ["latin"], weight: ["400", "700"], variable: "--hand" });
const mono = Courier_Prime({ subsets: ["latin"], weight: ["400", "700"], variable: "--mono" });

export const metadata = {
  title: `${center.name} | ${center.tagline}`,
  description: `${center.name}: IELTS and PTE coaching and school tuition. Take a 1 minute English check and find your batch.`,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${hand.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
