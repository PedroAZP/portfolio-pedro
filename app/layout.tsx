import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata = {
  title: "Venha me conhecer mais",
  description:
    "Nesta página está o portfólio de Pedro Arthur, desenvolvedor Full Stack focado em Next.js, TypeScript e automações. Conheça meus projetos, trajetórias e habilidades técnicas.",
  icons: {
    icon: "/pa.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", "font-sans", inter.variable)}
    >
      <body className="min-h-full flex flex-col bg-[#0B1C30]">{children}</body>
    </html>
  );
}
