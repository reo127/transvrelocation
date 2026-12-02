import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SiteChrome from "@/components/SiteChrome";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["500", "600"],
});

export const metadata = {
  title: {
    default: "Trans V Relocation | Your Goods, Our Responsibility — Movers & Packers",
    template: "%s | Trans V Relocation",
  },
  description:
    "Your Goods, Our Responsibility. Trusted movers and packers for Home, Office, Corporate, Domestic, International, Enclosed Car Transport, Fine Art Crating & Climate Storage.",
  keywords: [
    "movers and packers",
    "home relocation",
    "office relocation",
    "corporate relocation",
    "domestic relocation",
    "international relocation",
    "car transport",
    "fine art relocation",
    "warehousing and storage",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#f8fafc] text-slate-900">
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
