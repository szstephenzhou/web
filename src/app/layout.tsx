import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "web · Todo",
  description: "A modern full-stack demo app scaffolded for the Cloud Agent environment.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-100 antialiased">{children}</body>
    </html>
  );
}
