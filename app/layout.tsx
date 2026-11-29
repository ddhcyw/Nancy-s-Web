import type { Metadata } from "next";
import { Fredoka, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "吳采伃 Nancy Wu｜作品集",
  description:
    "國立台北教育大學數位科技設計學系 吳采伃 Nancy Wu 的作品集：LINE LIFF／Messaging API 應用、網頁與 App 開發、Unity 遊戲。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant">
      <body
        className={`${fredoka.variable} ${poppins.variable} antialiased`}
      >
        <Navbar />
        <div className="pt-14">{children}</div>
      </body>
    </html>
  );
}
