import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { siteConfig } from "@/data/config";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const metadataBase =
  rawSiteUrl && /^https?:\/\//i.test(rawSiteUrl)
    ? new URL(rawSiteUrl)
    : undefined;

const pageTitle = `${siteConfig.name} | ${siteConfig.role}`;
const pageDescription =
  "Full Stack Software Developer specializing in enterprise web applications, multi-tenant SaaS architecture, PostgreSQL Row-Level Security, REST APIs, real-time Socket.IO communication, and RFID integrations.";

export const metadata: Metadata = {
  ...(metadataBase ? { metadataBase } : {}),
  title: pageTitle,
  description: pageDescription,
  keywords: [
    "Muhammed Jaseer VP",
    "Full Stack Software Developer",
    "Enterprise Software Developer",
    "Next.js",
    "React.js",
    "TypeScript",
    "Node.js",
    "Express.js",
    "PostgreSQL",
    "Prisma ORM",
    "Multi-Tenant Architecture",
    "PostgreSQL Row-Level Security",
    "RBAC",
    "Socket.IO",
    "RFID Integration",
    "Docker",
    "AWS",
    "Nginx",
    "Infopark Kochi",
    "Kerala",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.socials.linkedin }],
  creator: siteConfig.name,
  robots: {
    index: true,
    follow: true,
  },
  ...(metadataBase ? { alternates: { canonical: "/" } } : {}),
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: pageTitle,
    description: pageDescription,
    siteName: siteConfig.name,
    ...(metadataBase ? { url: metadataBase.toString() } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen flex flex-col bg-background text-foreground font-sans antialiased selection:bg-primary selection:text-primary-foreground transition-colors duration-300`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <SmoothScrollProvider>
            <Navbar />
            <main className="flex-1 w-full flex flex-col">{children}</main>
            <Footer />
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
