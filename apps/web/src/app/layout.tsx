import type { Metadata } from "next";
import { Providers } from "./providers";
import { SiteHeader } from "@/components/layout/site-header";
import "./globals.css";
export const metadata: Metadata = {title: "CampusPulse AI", description: "Campus food intelligence — predict, pool, eat, save."};
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) { return <html lang="en"><body><Providers><SiteHeader/>{children}</Providers></body></html>; }
