import type { Metadata } from "next";
import "./globals.css";
import "./auth.css";
export const metadata: Metadata = { title: "MineWorld — Minecraft topluluğunu keşfet", description: "Ücretsiz Minecraft sunucularını keşfet, topluluğunu bul ve MineWorld'e katıl." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="tr"><body>{children}</body></html>; }
