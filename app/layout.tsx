import type { Metadata } from "next";
import { Estonia, Inter } from "next/font/google";
import "./globals.css";

const estonia = Estonia({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-estonia",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Shraddha's Portfolio",
  description: "A portfolio website for graphic designer, brand designer and illustrator",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${estonia.variable} ${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
