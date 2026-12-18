import type { Metadata, Viewport } from "next";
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
  title: "Marc Pönisch · B2B-Vertrieb & CRM",
  description:
    "Bewerbungsportfolio von Marc Pönisch aus Leipzig: B2B-Vertrieb, CRM und digitale Prozesse mit drei Arbeitsproben zu Revenue-Steuerung, Lead-Routing und KI-Prospecting.",
};

export const viewport: Viewport = { themeColor: "#f1eee7" };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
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
