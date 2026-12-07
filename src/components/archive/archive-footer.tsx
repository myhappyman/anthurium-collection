import type { ReactNode } from "react";

const YEAR = 2026;

type ArchiveFooterProps = {
  /** 홈에서만: 맨 위 줄에 들어가는 마무리(close-type). 있으면 footer.closing 한 화면이 된다. */
  close?: ReactNode;
};

/** footer-dark: 이름을 크게, 링크 묶음, 저작 표기 한 줄 */
export function ArchiveFooter({ close }: ArchiveFooterProps) {
  const links = (
    <div className="closing__links">
      <div className="grid">
        <div className="span-6 stack-4">
          <a className="nav__logo footer__mark" href="/">
            <span aria-hidden="true" className="brand-mark" />
            Anthurium Archive
          </a>
          <p className="footer__lede">직접 기르는 안스리움의 사진과 출처 기록</p>
        </div>
        <div className="span-3 start-7 footer__col">
          <h3>보유 개체</h3>
          <ul>
            <li><a href="/specimens#species">원종</a></li>
            <li><a href="/specimens#hybrid">하이브리드</a></li>
            <li><a href="/specimens#seed">씨앗·유묘</a></li>
          </ul>
        </div>
        <div className="span-3 start-10 footer__col">
          <h3>기록</h3>
          <ul>
            <li><a href="/#record">기록 원칙</a></li>
            <li><a href="/#log">최근 기록</a></li>
          </ul>
        </div>
      </div>
      <div className="footer__legal">
        <span>&copy; {YEAR} Anthurium Archive. 사진은 모두 소유자가 직접 찍었습니다.</span>
      </div>
    </div>
  );

  if (close) {
    return (
      <footer aria-labelledby="close-h" className="footer closing footer--dark ground-inverse" id="contact">
        <div className="wrap">
          {close}
          {links}
        </div>
      </footer>
    );
  }

  return (
    <footer className="footer footer--dark ground-inverse archive-footer">
      <div className="wrap">{links}</div>
    </footer>
  );
}
