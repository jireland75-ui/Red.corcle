import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Red Circle Media | Command Center", description: "Red Circle Media business operations dashboard" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
