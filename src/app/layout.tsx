import type { Metadata } from "next";
import { headers } from "next/headers";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const stackSansText = localFont({
  src: [
    {
      path: "../fonts/StackSansText-Variable.woff2",
      style: "normal",
      weight: "200 700",
    },
  ],
  variable: "--font-stack-sans-text",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const headersList = await headers();
  const host = headersList.get("host") ?? "localhost:3000";
  const proto = host.startsWith("localhost") ? "http" : "https";
  const baseUrl = `${proto}://${host}`;

  return {
    metadataBase: new URL(baseUrl),
    title: "HNV Technolabs - Mobile App Development for Android & iOS",
    description:
      "HNV Technolabs builds high-performance Android and iOS mobile applications - from concept to launch - with stunning UI, robust architecture, and a seamless user experience.",
    icons: {
      icon: "/favicon.svg",
    },
    openGraph: {
      title: "HNV Technolabs - Mobile App Development for Android & iOS",
      description:
        "HNV Technolabs builds high-performance Android and iOS mobile applications - from concept to launch - with stunning UI, robust architecture, and a seamless user experience.",
      type: "website",
      images: [
        {
          url: "/og",
          width: 1200,
          height: 630,
          alt: "HNV Technolabs - Mobile App Development",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "HNV Technolabs - Mobile App Development for Android & iOS",
      description:
        "HNV Technolabs builds high-performance Android and iOS mobile applications - from concept to launch - with stunning UI, robust architecture, and a seamless user experience.",
      images: ["/og"],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${stackSansText.variable} font-[family-name:var(--font-stack-sans-text)] bg-background-secondary antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
