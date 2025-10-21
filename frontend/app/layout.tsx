import type { Metadata } from "next";
import { geistSans } from "@/fonts/geistSans";
import { geistMono } from "@/fonts/geistMono";
import './globals.css';
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  title: "shorten",
  description: "Convertí tus enlaces largos en una versión más corta y fácil de compartir.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode; }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
         <Toaster />
      </body>
    </html>
  );
}
