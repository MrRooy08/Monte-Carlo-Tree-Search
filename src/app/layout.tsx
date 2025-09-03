import React from 'react';
import "./globals.css";
import { Outfit } from "next/font/google";

const inter = Outfit({ subsets: ["latin"] });

export default async function Layout({
  children,
  audience,
  views,
}: {
  children: React.ReactNode;
  audience: React.ReactNode;
  views: React.ReactNode;
}) {
  return (
    <html>
      <body className={inter.className}>
        <div className="flex min-h-screen">
          {/* Main content - Bên trái */}
          <main className="flex-1 p-4">
            {children}
          </main>

          {/* Sidebar - Bên phải */}
          <aside className="w-1/3 border-l">
            <div className="space-y-4 p-4">
              {audience}
              {views}
            </div>
          </aside>
        </div>
      </body>
    </html>
  );
}