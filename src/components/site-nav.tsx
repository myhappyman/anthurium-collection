"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/specimens", label: "보유 개체" },
] as const;

/** 지금 보고 있는 구역을 aria-current로 표시하는 상단 메뉴 */
export function SiteNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="주요 메뉴">
      {LINKS.map(({ href, label }) => {
        const isCurrent = pathname === href || pathname.startsWith(`${href}/`);

        return (
          <Link
            aria-current={isCurrent ? "page" : undefined}
            href={href}
            key={href}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
