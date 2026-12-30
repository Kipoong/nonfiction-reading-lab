import type { Metadata } from "next";
import { IBM_Plex_Sans_KR, Noto_Serif_KR } from "next/font/google";
import { SaveStatus } from "@/components/save-status";
import { SiteHeader } from "@/components/site-header";
import { ThemeSync } from "@/components/theme-sync";
import "./globals.css";

const ui = IBM_Plex_Sans_KR({
  weight: ["400", "500", "600"],
  variable: "--font-ui",
  preload: false,
});

const reading = Noto_Serif_KR({
  weight: ["400", "600"],
  variable: "--font-reading",
  preload: false,
});

export const metadata: Metadata = {
  title: { default: "비문학 독해 연습실", template: "%s | 비문학 독해 연습실" },
  description: "3일마다 새로 나오는 국어 비문학 5편과 영어 독해 5편을 읽고 푸는 독해 훈련",
};

// 첫 화면이 그려지기 전에 테마를 정해 깜빡임을 막는다.
const themeScript = `try{var t=(JSON.parse(localStorage.getItem("reading-lab:v1")||"{}").settings||{}).theme;if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${ui.variable} ${reading.variable} antialiased`} suppressHydrationWarning>
      <body className="min-h-dvh">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <ThemeSync />
        <SiteHeader />
        <SaveStatus />
        <main className="mx-auto w-full max-w-6xl px-4 pb-24 pt-8 sm:px-6">{children}</main>
      </body>
    </html>
  );
}
