import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Multi-Media Cruiser",
  description: "A Tauri v2 desktop application powered by Next.js.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="dark h-full antialiased font-sans">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
