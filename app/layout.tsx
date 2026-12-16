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
  title: "Sara Nour Eddine | Software Engineer",
  description: "Sara Nour Eddine is a software engineer focused on full-stack development, backend engineering, and applied artificial intelligence.",
  keywords: ["Sara Nour Eddine", "Software Engineer", "Full-Stack Development", "Backend Engineering", "Applied AI"],
  authors: [{ name: "Sara Nour Eddine" }],
  creator: "Sara Nour Eddine",
  openGraph: {
    title: "Sara Nour Eddine | Software Engineer",
    description: "Full-stack development, backend engineering, and applied artificial intelligence.",
    type: "website",
    siteName: "Sara Nour Eddine Portfolio",
    images: [{ url: "/images/projects/activeannotator-studio/bbb.png", alt: "Sara Nour Eddine software engineering portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sara Nour Eddine | Software Engineer",
    description: "Full-stack development, backend engineering, and applied artificial intelligence.",
    images: ["/images/projects/activeannotator-studio/bbb.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
