import type { Metadata, Viewport } from "next";
import { DM_Serif_Display, Poppins, Caveat } from "next/font/google";
import "./globals.css";
import clsx from "clsx";

const dmSerifDisplay = DM_Serif_Display({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const caveat = Caveat({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-handwritten",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Prathmesh Bhilare — Full-stack Developer & AI/ML Engineer",
  description: "Personal editorial portfolio of Prathmesh Bhilare. Thoughtful digital products, web applications, and AI-powered experiences.",
  keywords: [
    "Prathmesh Bhilare",
    "Full-stack Developer",
    "AI/ML Engineer",
    "Web Developer India",
    "Next.js",
    "React",
    "Python",
    "Machine Learning",
    "PWA Developer",
    "Editorial Portfolio"
  ],
  authors: [{ name: "Prathmesh Bhilare" }],
  openGraph: {
    title: "Prathmesh Bhilare — Portfolio",
    description: "Thoughtful digital products, web applications, and AI-powered experiences.",
    type: "website",
  },
  verification: {
    google: "l2iDuYo-hOxqeoB2fsleIgVwDY8hzUixXkZCsY8ZuQ0",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={clsx(
          dmSerifDisplay.variable,
          poppins.variable,
          caveat.variable,
          "font-sans bg-bg-primary text-text-primary antialiased min-h-screen selection:bg-accent selection:text-white"
        )}
      >
        {children}
      </body>
    </html>
  );
}
