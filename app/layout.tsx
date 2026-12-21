import type { Metadata, Viewport } from "next";
import { Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "../styles/globals.css";
import { site } from "@/lib/site";
import Preloader from "@/components/Preloader";

// Runs before first paint, using the same conditions as <Preloader />.
// The timeout removes the cover if the app never hydrates.
const preloadScript = `try {
  if (!sessionStorage.getItem("stellar-initialized") &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var root = document.documentElement;
    root.classList.add("preload");
    setTimeout(function () { root.classList.remove("preload"); }, 5000);
  }
} catch (e) {}`;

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
    <html
      lang="en"
      className={`${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: preloadScript }} />
      </head>
      <body>
        <Preloader />
        {children}
      </body>
    </html>
  );
}
