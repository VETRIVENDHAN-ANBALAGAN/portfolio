import type { Metadata, Viewport } from "next";
import { Sora, Inter } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/providers/MotionProvider";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "BrandMachii — Independent Creative & Technology Studio",
  description:
    "We turn ambitious ideas into brands, digital experiences and software that actually work. Youth-led creative and technology studio from India.",
  keywords: [
    "BrandMachii",
    "Creative Studio India",
    "Technology Studio",
    "Personal Branding",
    "E-commerce Development",
    "Custom Software Solutions",
    "Digital Product Design",
  ],
  authors: [{ name: "BrandMachii Studio" }],
  openGraph: {
    title: "BrandMachii — Good Ideas. Better Execution.",
    description:
      "We take ideas seriously. Ourselves? Not always. Youth-led creative & technology studio from India.",
    url: "https://brandmachii.com",
    siteName: "BrandMachii",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "BrandMachii — Independent Creative & Technology Studio",
    description:
      "We turn ambitious ideas into brands, digital experiences and software that actually work.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-white text-[#171717] antialiased selection:bg-[#F26A32] selection:text-white">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
