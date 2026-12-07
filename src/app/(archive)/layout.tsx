import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { ArchiveNav } from "@/components/archive/archive-nav";
import { KitScripts } from "@/components/archive/kit-scripts";
import { ServiceWorkerRegistration } from "@/components/pwa/service-worker-registration";
import { getSiteOrigin } from "@/lib/site-url";

const siteOrigin = getSiteOrigin();

export const metadata: Metadata = {
  // 공유 미리보기(og:image)를 절대 주소로: Vercel이면 운영 주소, 로컬이면 비워 둔다
  metadataBase: siteOrigin ? new URL(siteOrigin) : undefined,
  title: {
    default: "Anthurium Archive: 직접 기르는 안스리움 개체 기록",
    template: "%s | Anthurium Archive",
  },
  description:
    "화분마다 사진, 라벨에 적힌 계통, 출처 증빙, 들인 뒤의 변화를 적은 개인 안스리움 기록입니다.",
  openGraph: {
    type: "website",
    title: "Anthurium Archive: 직접 기르는 안스리움 개체 기록",
    description: "개체마다 사진, 계통, 출처 등급을 한 페이지에 모았습니다.",
    images: ["/share.jpg"],
  },
  twitter: { card: "summary_large_image" },
  other: {
    "site-kind": "other",
    "page-type": "product",
  },
};

export const viewport: Viewport = {
  themeColor: "#ddd6c6",
  colorScheme: "light",
  viewportFit: "cover",
};

/** 첫 페인트 전에: 히어로 글자가 motion.js를 기다리게(0.7초 뒤엔 그냥 보임), 모멘트 가드 */
const HEAD_SCRIPT =
  "document.documentElement.classList.add('m-enter','mo-js');" +
  "setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);" +
  "setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)";

type ArchiveLayoutProps = Readonly<{ children: ReactNode }>;

/**
 * 공개 페이지(홈, 보유 개체, 개체 기록)의 루트 레이아웃.
 * tasteskill 키트(public/assets)를 그대로 싣고, 관리 화면((manage))은 예전 globals.css를 따로 쓴다.
 * deal: hero product, nav-mega, close-type, footer-dark, rhythm dark-band, buttons arrow, mark: the owner's own brand-mark.png,
 *       palette moss-sand, type fraunces(+Noto Serif KR / Noto Sans KR), moment word-highlight, pair
 */
export default function ArchiveLayout({ children }: ArchiveLayoutProps) {
  return (
    <html
      data-buttons="arrow"
      data-motion=""
      data-radius="soft"
      data-type="product"
      lang="ko"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: HEAD_SCRIPT }} />
        <link href="https://fonts.googleapis.com" rel="preconnect" />
        <link crossOrigin="anonymous" href="https://fonts.gstatic.com" rel="preconnect" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- app router root layout: the link serves every page */}
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght,SOFT,WONK@9..144,400..700,0..100,0..1&family=Figtree:wght@400..600&family=Noto+Serif+KR:wght@400&family=Noto+Sans+KR:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <link href="/assets/system.css" rel="stylesheet" />
        <link href="/assets/ui/cards.css" rel="stylesheet" />
        <link href="/assets/motion/motion.css" rel="stylesheet" />
        <link href="/assets/layout/layout.css" rel="stylesheet" />
        {/* 홈의 문장 연출(word-highlight) 글꼴·크기: 스크립트가 늦거나 실패해도 큰 글자로 나오게 미리 싣는다 */}
        <link href="/assets/moments/word-highlight/moment.css" rel="stylesheet" />
        <link href="/archive/archive.css" rel="stylesheet" />
      </head>
      <body>
        <ArchiveNav />
        {children}
        <KitScripts />
        <ServiceWorkerRegistration />
      </body>
    </html>
  );
}
