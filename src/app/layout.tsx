import type { Metadata } from "next";
import { Inter } from "next/font/google"; // or Outfit
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "PetStay 寵物寄宿 - 為毛孩找第二個家",
  description: "比旅館更便宜、比一般保姆更彈性的長期寵物寄養平台",
};

import { AuthProvider } from "@/context/AuthContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-TW">
      <body className={cn(inter.className, "min-h-screen bg-slate-50")}>
        <AuthProvider>
          <Navbar />
          <main>{children}</main>
        </AuthProvider>
        <footer className="border-t bg-white py-8 text-center text-sm text-slate-500">
          © 2026 PetStay. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
