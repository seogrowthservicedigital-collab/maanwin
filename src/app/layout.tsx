import type { Metadata } from "next";
import "./globals.css";
import SupportLinks from "@/components/SupportLinks";

export const metadata: Metadata = {
  title: "Maan Win Game",
  description:
    "Maan Win Game is a trusted and secure online gaming platform where users can explore popular categories such as Wingo, K3, 5D, Aviator, Plinko, and earn exciting real rewards through skill-based gameplay.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-[#0b0f19] text-slate-100">
        {children}
        <SupportLinks />
      </body>
    </html>
  );
}
