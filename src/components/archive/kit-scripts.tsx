"use client";

import { useEffect } from "react";

/** tasteskill 키트 스크립트(public/assets). 하이드레이션이 끝난 뒤에 붙여야
 *  키트가 DOM을 고쳐도(단어 쪼개기, 휴대폰 메뉴) React와 어긋나지 않는다. */
const KIT_SCRIPTS = [
  "/assets/system.js",
  "/assets/motion/motion.js",
  "/assets/layout/layout.js",
] as const;

export function KitScripts() {
  useEffect(() => {
    for (const src of KIT_SCRIPTS) {
      if (document.querySelector(`script[src="${src}"]`)) {
        continue;
      }

      const script = document.createElement("script");
      script.type = "module";
      script.src = src;
      // 동적으로 넣은 모듈도 넣은 순서대로 실행되게 한다
      script.async = false;
      document.body.append(script);
    }
  }, []);

  return null;
}
