import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Naval Rahman — MERN Stack Developer",
  description: "Portfolio of Naval Rahman, a MERN Stack Developer specializing in React, Next.js, and Full-Stack development.",
  keywords: ["MERN Stack Developer", "React", "Next.js", "Full-Stack Engineer", "Naval Rahman"],
  authors: [{ name: "Naval Rahman" }],
  creator: "Naval Rahman",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://navalrahman.com",
    title: "Naval Rahman — MERN Stack Developer",
    description: "Building premium digital experiences with the MERN stack.",
    siteName: "Naval Rahman Portfolio",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${syne.variable} ${dmSans.variable} scroll-smooth`}>
      <body className="font-dm-sans bg-background text-foreground selection:bg-accent/30 selection:text-white antialiased overflow-x-hidden min-h-screen">
        <ThemeProvider
          attribute="class"
          defaultTheme="white"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
