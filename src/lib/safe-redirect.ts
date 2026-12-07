/**
 * 로그인 뒤 돌아갈 주소(?next=)를 이 사이트 안의 경로로만 좁힌다.
 *
 * "/"로 시작하는지만 보면 "//evil.example"(프로토콜 상대 주소)이나 "/\\evil.example"(브라우저가
 * 역슬래시를 슬래시로 읽음)이 통과해 외부 사이트로 보내진다. 그래서 실제 URL로 풀어 본 뒤
 * 출처(origin)가 같은 경우에만 경로·쿼리·해시를 돌려주고, 나머지는 기본 경로로 보낸다.
 * 풀린 경로도 다시 본다: "/.//evil.example"은 점 경로가 정리되며 "//evil.example"이 된다.
 */
export function safeRedirectPath(
  next: string | null | undefined,
  origin: string,
  fallback = "/dashboard",
): string {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.includes("\\")) {
    return fallback;
  }

  let target: URL;

  try {
    target = new URL(next, origin);
  } catch {
    return fallback;
  }

  // URL 파서는 탭·줄바꿈을 지우므로("/\t/evil.example" → "//evil.example") 풀린 결과로 다시 확인한다
  if (target.origin !== new URL(origin).origin) {
    return fallback;
  }

  const path = `${target.pathname}${target.search}${target.hash}`;

  // 돌려줄 값도 다시 같은 출처로 풀리는지 확인한다 (점 경로 정리로 "//"가 생기는 경우)
  if (path.startsWith("//") || new URL(path, origin).origin !== target.origin) {
    return fallback;
  }

  return path;
}
