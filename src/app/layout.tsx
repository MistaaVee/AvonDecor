import type { Metadata } from "next";
import { Lora, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AnimationProvider from "@/components/providers/AnimationProvider";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Avon Decor | Precision Manufacturing & Design",
  description: "Avon Decor is a multi-vertical manufacturing and design company offering high-end interiors, laser fabrication, and 3D prototyping.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${lora.variable} ${playfair.variable} antialiased min-h-screen flex flex-col`}
      >
        <Navbar />
        <AnimationProvider>
          <main className="flex-grow flex flex-col">
            {children}
          </main>
        </AnimationProvider>
        <Footer />
      </body>
    </html>
  );
}
