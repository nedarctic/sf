import type { Metadata } from "next";
import { dm_sans } from "@/public/ui/fonts";
import { Footer } from "@/components/footer";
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
        <div className="flex h-screen w-full overflow-hidden">
          <div className="flex items-center w-3/12 h-screen p-4">
            <SideNav />
          </div>
          <div className="flex-1 w-full overflow-y-auto">
            {children}
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
