import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "SathsServices — Freelance AI Software Developer",
  description:
    "SathsServices provides freelance AI software development — custom web apps, mobile apps, chatbots, automation, and cloud solutions for any industry. Built by Sathya Davuluri.",
  openGraph: {
    title: "SathsServices — Freelance AI Software Developer",
    description: "Freelance AI software development for every industry",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
