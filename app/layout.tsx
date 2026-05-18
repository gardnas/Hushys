import type { Metadata } from "next";
import { Fraunces, JetBrains_Mono, DM_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--fraunces",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--jetbrains-mono",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--dm-sans",
});

export const metadata: Metadata = {
  title: "Hushy's Sandwiches · House-Baked Focaccia in Fremont, Seattle",
  description:
    "Chef-driven focaccia sandwiches in Fremont, Seattle. House-baked bread, locally sourced meats, and a room worth lingering in. 3400 Stone Way N.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${jetbrainsMono.variable} ${dmSans.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
