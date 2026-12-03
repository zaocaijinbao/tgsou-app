import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TGSOU.app - Telegram 聚合搜索引擎与优质频道导航",
  description:
    "极搜替代方案：发现高质量 Telegram 频道、群组与机器人，支持频道主免费提交收录与互推曝光。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="bg-slate-950 text-slate-100 antialiased selection:bg-sky-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
