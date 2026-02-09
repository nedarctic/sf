import type { Metadata } from "next";
import { dm_sans } from "@/public/ui/fonts";
import { SideNav } from "@/components/sidenav";
import "./globals.css";

export const metadata: Metadata = {
  title: "SemaFacts Dashboard",
  description: "Whistleblowing Management Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${dm_sans.className} antialiased`}
      >
        <SideNav children={children}/>        
      </body>
    </html>
  );
}
