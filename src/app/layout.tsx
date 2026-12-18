import type { Metadata } from "next";
import localFont from "next/font/local";
import { Providers } from "@/components/providers/Providers";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/Geist_Variable.woff2",
  variable: "--font-geist-sans",
  display: "swap",
  weight: "100 900",
});

const geistMono = localFont({
  src: "./fonts/GeistMono_Variable.woff2",
  variable: "--font-geist-mono",
  display: "swap",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Agent-Ready Sanity Kit for Next.js & Astro | The Content Architecture",
  description:
    "Frontend reference reconstruction of contentarchitecture.dev — Hero spiral dive-in, ~40h estimate printout, 001–010 features glyph field, 12-item ASCII showcase, testimonials carousel, and pricing ticket.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="antialiased">
        <Providers>
          <div className="flex min-h-svh flex-col">{children}</div>
        </Providers>
      </body>
    </html>
  );
}
