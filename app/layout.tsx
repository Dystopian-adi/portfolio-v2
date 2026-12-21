import type { Metadata, Viewport } from "next";
import { Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "../styles/globals.css";
import { site } from "@/lib/site";
import Preloader from "@/components/Preloader";

const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: {
    default: `${site.name} | ${site.headline}`,
    template: `%s | ${site.name}`,
  },
  description:
    "PHP and Laravel developer with 5+ years of experience building web applications, APIs, payment integrations, and WhatsApp notifications. Open to remote roles.",
};

export const viewport: Viewport = {
  themeColor: "#090A0C",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <Preloader />
        {children}
      </body>
    </html>
  );
}
