import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-primary",
  display: "swap",
});

const cravelo = localFont({
  src: [
    {
      path: "../../public/fonts/Cravelo.otf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ashmika Rajendran - Portfolio",
  description:
    "Ashmika Rajendran, PR and Social Media Strategist. Story-first, screen-smart, platform-ready.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${cravelo.variable} antialiased bg-primary-bg text-dark-text`}
      >
        {children}
      </body>
    </html>
  );
}
