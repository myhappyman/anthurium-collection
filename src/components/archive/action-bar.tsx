/** 휴대폰 아래 막대: 주 행동 하나. system.js가 히어로 버튼이 화면에서 사라진 뒤에만 보여 준다. body의 직계 자식이어야 한다. */
export function ActionBar() {
  return (
    <nav aria-label="빠른 이동" className="actionbar">
      <a className="btn btn--primary" href="/specimens">
        보유 개체 보기
      </a>
    </nav>
  );
}
