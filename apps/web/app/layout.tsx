import type { Metadata } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://job-tracker.example.com";

export const metadata: Metadata = {
  title: "Job Tracker — Fresh jobs every day",
  description:
    "Find the latest jobs from LinkedIn, Naukri, and Indeed. Updated daily. No sign-up required.",
  openGraph: {
    title: "Job Tracker — Fresh jobs every day",
    description:
      "Find the latest jobs from LinkedIn, Naukri, and Indeed. Updated daily. No sign-up required.",
    url: siteUrl,
    siteName: "Job Tracker",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Job Tracker — Fresh jobs every day",
    description:
      "Find the latest jobs from LinkedIn, Naukri, and Indeed. Updated daily. No sign-up required.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${instrumentSerif.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-brand-bg text-brand-text">
        {children}
      </body>
    </html>
  );
}
