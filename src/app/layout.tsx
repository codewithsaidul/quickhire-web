import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Quick Hire – Fast & Easy Job Applications Platform",
  description: "Quick Hire is a responsive job portal platform built with Next.js, TailwindCSS, and ShadCN UI. Apply for jobs, manage listings, and hire talent effortlessly.",
  keywords: ["Quick Hire", "Job Portal", "Next.js", "TailwindCSS", "ShadCN", "Navbar", "React", "TypeScript"],
  authors: [{ name: "Quick Hire Team", url: "https://quickhire.com" }],
  openGraph: {
    title: "Quick Hire – Fast & Easy Job Applications Platform",
    description: "Quick Hire is a responsive job portal platform built with Next.js, TailwindCSS, and ShadCN UI. Apply for jobs, manage listings, and hire talent effortlessly.",
    url: "https://quickhire.com",
    siteName: "Quick Hire",
    images: [
      {
        url: "https://quickhire.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Quick Hire Open Graph Image",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
};

// Title / Large - SemiBold
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
