import Image from "next/image";

import { getSpecimensNewestFirst } from "@/features/collection/collection.queries";

const KIND_LINKS = [
  { href: "/specimens#species", label: "원종", hint: "라벨에 종명이 적힌 개체" },
  { href: "/specimens#hybrid", label: "하이브리드", hint: "교배 계통이 적힌 개체" },
  { href: "/specimens#seed", label: "씨앗·유묘", hint: "파종해 기르는 개체" },
] as const;

/** 공개 페이지 상단 막대 (nav-mega). 키트가 다시 초기화되도록 Link 대신 일반 링크를 쓴다. */
export function ArchiveNav() {
  const newest = getSpecimensNewestFirst().filter((specimen) => specimen.photos.length > 0);
  const latest = newest[0];
  const latestPhoto = latest?.photos.at(-1);

  return (
    <header className="nav">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">
          본문으로 건너뛰기
        </a>
        <a className="nav__logo" href="/">
          <span aria-hidden="true" className="brand-mark" />
          Anthurium Archive
        </a>
        <nav aria-label="주요 메뉴" className="nav__links">
          <div className="nav__item">
            <a className="nav__link" href="/#specimens">
              보유 개체
              <svg aria-hidden="true" className="chev" viewBox="0 0 12 12">
                <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
              </svg>
            </a>
            <div className="nav__menu">
              <div className="wrap grid">
                <div className="menu-col span-3">
                  <p className="t-label">구분</p>
                  {KIND_LINKS.map((link) => (
                    <a href={link.href} key={link.href}>
                      {link.label}
                      <span>{link.hint}</span>
                    </a>
                  ))}
                </div>
                <div className="menu-col span-4">
                  <p className="t-label">최근 들인 개체</p>
                  {newest.slice(0, 3).map((specimen) => (
                    <a href={`/specimens/${specimen.id}`} key={specimen.id}>
                      {specimen.displayName}
                      <span>{specimen.label}</span>
                    </a>
                  ))}
                </div>
                {latest && latestPhoto ? (
                  <a className="menu-card span-3 start-10" href={`/specimens/${latest.id}`}>
                    <div className="panel">
                      <Image
                        alt={`${latest.displayName} 보유 사진`}
                        className="frame__img"
                        height={latestPhoto.height}
                        sizes="302px"
                        src={latestPhoto.src}
                        width={latestPhoto.width}
                      />
                    </div>
                    <span className="t-card">{latest.displayName}</span>
                    <span className="t-small muted">가장 최근에 들인 개체</span>
                  </a>
                ) : null}
              </div>
            </div>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="/#record">
              기록 원칙
            </a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="/#log">
              최근 기록
            </a>
          </div>
        </nav>
        <div className="nav__actions">
          <a className="btn btn--primary" href="/specimens">
            보유 개체 보기
            <svg aria-hidden="true" className="m-arrow" viewBox="0 0 12 12">
              <path className="m-arrow__stem" d="M1 6h8" />
              <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
            </svg>
          </a>
        </div>
        <button aria-expanded="false" aria-label="메뉴" className="nav__toggle" type="button">
          <svg aria-hidden="true" height="18" viewBox="0 0 18 18" width="18">
            <path d="M2 5h14M2 13h14" stroke="currentColor" strokeLinecap="round" strokeWidth="1.6" />
          </svg>
        </button>
      </div>
    </header>
  );
}
