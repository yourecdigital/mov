import type { Metadata } from "next";
import { Manrope, Unbounded, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/fx/Cursor";
import Preloader from "@/components/fx/Preloader";
import Nav from "@/components/nav/Nav";
import TransitionProvider from "@/components/transition/TransitionProvider";

const sans = Manrope({
  variable: "--font-sans",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const display = Unbounded({
  variable: "--font-display",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mov.social"),
  title: {
    default: "Социальное кино — арт-выставка лучших контент-креаторов",
    template: "%s · Социальное кино",
  },
  description:
    "mov.social — кураторская витрина режиссёров, операторов, моушн-дизайнеров, монтажёров и граф-дизайнеров. Лучшие из лучших визуального контента.",
  openGraph: {
    title: "Социальное кино",
    description: "Арт-выставка лучших контент-креаторов визуала.",
    url: "https://mov.social",
    siteName: "Социальное кино",
    locale: "ru_RU",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="ru"
      className={`${sans.variable} ${display.variable} ${mono.variable} antialiased`}
    >
      <body className="grain min-h-dvh">
        <Preloader />
        <Cursor />
        <Nav />
        <TransitionProvider>
          <SmoothScroll>{children}</SmoothScroll>
        </TransitionProvider>
      </body>
    </html>
  );
}
