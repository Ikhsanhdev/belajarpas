
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BelajarPas — Kenali Gaya Belajarmu",
  description:
    "Temukan kecenderungan gaya belajarmu dan dapatkan tips belajar yang lebih sesuai melalui kuis singkat BelajarPas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
