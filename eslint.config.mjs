import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypeScript from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTypeScript,
  {
    // 공개 페이지는 tasteskill 키트(public/assets)가 페이지마다 다시 초기화되어야 해서
    // next/link의 클라이언트 이동 대신 일반 링크로 전체 페이지를 열고,
    // 키트 CSS는 번들 순서와 섞이지 않게 정적 파일 그대로 <link>로 싣는다.
    files: ["src/app/(archive)/**", "src/components/archive/**", "src/features/collection/components/**"],
    rules: {
      "@next/next/no-html-link-for-pages": "off",
      "@next/next/no-css-tags": "off",
    },
  },
  globalIgnores([
    "public/assets/**",
    ".next/**",
    "node_modules/**",
    "next-env.d.ts",
    "src/types/database.types.ts",
  ]),
]);
