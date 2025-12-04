import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { fontGeist, fontHeading, fontSans, fontUrban, fontVazirmatnMedium } from "@/assets/fonts";
import "./globals.css";
import { cn } from "@/utils/cn";
import { ThemeProvider } from "next-themes";
import { Header } from "@/components/Header";
import { HeaderMobile } from "@/components/HeaderMobile";
import { Footer } from "@/sections/Footer";


export const metadata: Metadata = {
  title: "Nora Tech",
  description: "nora tech company",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="rtl" suppressHydrationWarning>
      <body 
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          fontSans.variable,
          fontUrban.variable,
          fontHeading.variable,
          fontGeist.variable,
          fontVazirmatnMedium.variable
        )}
        >
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            <div className="flex min-h-screen flex-col justify-center items-center">
              <HeaderMobile />
              <Header scroll={true} />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
          </ThemeProvider>
      </body>
    </html>
  );
}
