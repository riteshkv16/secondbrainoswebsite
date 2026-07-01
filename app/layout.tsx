import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Agency Brain Install — RKV Consulting",
  description:
    "A done-for-you AI Second Brain OS for marketing agencies. Get every process, client detail, and SOP out of your team's heads and into one system you can actually search — onboard in days, stop losing retainers to dropped balls, and take the business out of your head.",
  metadataBase: new URL("https://rkvconsulting.com"),
  openGraph: {
    title: "The Agency Brain Install — RKV Consulting",
    description:
      "Get the entire business out of your head. A done-for-you AI Second Brain OS for marketing agencies.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
