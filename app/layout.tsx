import type { Metadata } from "next";

import { SideNav } from "@/components/layout/side-nav";
import { TopNav } from "@/components/layout/top-nav";

import "./globals.css";

export const metadata: Metadata = {
  title: "ShadCN Template",
  description: "Reusable template for designers — Next.js, Tailwind, TypeScript, ShadCN",
};

/* DESIGNER: Root layout — adjust min-height, font, or add a wrapper background. */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <div className="flex min-h-screen">
          {/* DESIGNER: Sidebar visibility — use 'hidden md:flex' to collapse on mobile if needed. */}
          <SideNav />
          <div className="flex flex-1 flex-col">
            <TopNav />
            {/* DESIGNER: Main content area — adjust padding, max-width, or background. */}
            <main className="flex-1 p-6">{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
