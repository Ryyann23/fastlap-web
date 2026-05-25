import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FastLap | App mobile e jogo",
  description:
    "Página de apresentação do FastLap, com app mobile e jogo em uma vitrine moderna.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
