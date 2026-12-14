import { ThemeProvider } from "@/components/theme-provider";
import { env } from "@/lib/env";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import NextTopLoader from "nextjs-toploader";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://muhammad-ahmad-hamid.netlify.app";
const siteTitle = "Muhammad Ahmad Hamid | Full-Stack Software Engineer";
const siteDescription =
  "Full-stack software engineer with 4 years of experience building web platforms and serverless backends across fintech, healthcare, and telecom. Experienced with React/Next.js, Node.js, AWS Lambda, payment integrations, and Go microservices.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Muhammad Ahmad Hamid",
  },
  description: siteDescription,
  keywords: ["Full-Stack Software Engineer", "React", "Next.js", "Node.js", "AWS", "Payments", "Portfolio"],
  authors: [{ name: "Muhammad Ahmad Hamid" }],
  creator: "Muhammad Ahmad Hamid",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: siteTitle,
    description: siteDescription,
    siteName: "Muhammad Ahmad Hamid Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <NextTopLoader color="var(--primary)" showSpinner={false} />
          {children}
          {env.googleTagManagerId ? (
            <GoogleTagManager gtmId={env.googleTagManagerId} />
          ) : (
            env.googleAnalyticsId && <GoogleAnalytics gaId={env.googleAnalyticsId} />
          )}
        </ThemeProvider>
      </body>
    </html>
  );
}
