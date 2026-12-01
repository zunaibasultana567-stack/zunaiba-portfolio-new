import type { Metadata } from "next";
import { Outfit, Allura, DM_Sans } from "next/font/google";
import ChatWidget from "@/components/ChatWidget";
import Footer from "@/components/Footer";
import MotionProvider from "@/components/MotionProvider";
import { site } from "@/data/site";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["600", "800", "900"],
});

const allura = Allura({
  variable: "--font-allura",
  subsets: ["latin"],
  weight: "400",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${site.name} | ${site.role}`,
  description: `${site.name} – ${site.role}. I build AI chatbots, WhatsApp assistants and n8n automations for clinics, salons and small businesses.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${allura.variable} ${dmSans.variable} antialiased`}
    >
      <body className="min-h-screen overflow-x-hidden">
        {/* without scripts, fade-in content must still be visible */}
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        {/* target of the footer's "Back to top" link, on every page */}
        <div id="top" />
        <MotionProvider>
          {children}
          <Footer />
          <ChatWidget />
        </MotionProvider>
      </body>
    </html>
  );
}
