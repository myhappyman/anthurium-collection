import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { safeRedirectPath } from "./safe-redirect.ts";

const origin = "https://anthurium-collection.vercel.app";

describe("safeRedirectPath", () => {
  it("사이트 안의 경로는 쿼리·해시까지 그대로 돌려준다", () => {
    assert.equal(safeRedirectPath("/dashboard/specimens", origin), "/dashboard/specimens");
    assert.equal(safeRedirectPath("/dashboard?tab=1#top", origin), "/dashboard?tab=1#top");
  });

  it("값이 없거나 절대 주소면 기본 경로로 보낸다", () => {
    assert.equal(safeRedirectPath(null, origin), "/dashboard");
    assert.equal(safeRedirectPath("", origin), "/dashboard");
    assert.equal(safeRedirectPath("https://evil.example/", origin), "/dashboard");
    assert.equal(safeRedirectPath("javascript:alert(1)", origin), "/dashboard");
  });

  it("외부로 풀리는 상대 주소를 막는다", () => {
    assert.equal(safeRedirectPath("//evil.example", origin), "/dashboard");
    assert.equal(safeRedirectPath("/\\evil.example", origin), "/dashboard");
    assert.equal(safeRedirectPath("/\t/evil.example", origin), "/dashboard");
    assert.equal(safeRedirectPath("/\n/evil.example", origin), "/dashboard");
  });

  it("기본 경로를 바꿀 수 있다", () => {
    assert.equal(safeRedirectPath("//evil.example", origin, "/"), "/");
  });
});
