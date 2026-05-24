import type { Metadata } from "next";
import { Geist_Mono, Inter, Sora } from "next/font/google";
import { MobileBottomBar } from "@/components/layout/mobile-bottom-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { AssistantLauncher } from "@/components/assistant/assistant-launcher";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: "Închirieri Nacele București & Ilfov | Platforme de lucru la înălțime",
  description:
    "Închiriere nacele electrice, articulate și PRB pentru lucrări la înălțime. Consultanță rapidă, disponibilitate confirmată telefonic și cerere de ofertă simplă.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ro"
      className={`${inter.variable} ${sora.variable} ${geistMono.variable} dark h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <TooltipProvider>
          <SiteHeader />
          <main className="flex-1 pb-24 md:pb-0">{children}</main>
          <SiteFooter />
          <MobileBottomBar />
          <AssistantLauncher />
        </TooltipProvider>
      </body>
    </html>
  );
}
