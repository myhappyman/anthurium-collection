import type { Metadata } from "next";

import { getSupabaseConfig } from "@/lib/supabase/config";

import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "관리자 로그인",
};

export default function LoginPage() {
  const isConfigured = getSupabaseConfig() !== null;

  return (
    <section className="auth-page">
      <div className="auth-card">
        <h1>컬렉션 관리 로그인</h1>
        {isConfigured ? (
          <>
            <p>등록된 이메일로 일회용 로그인 링크를 전송합니다.</p>
            <LoginForm />
          </>
        ) : (
          <div className="setup-notice">
            <strong>관리 기능은 아직 열려 있지 않습니다.</strong>
            {/* 설정 방법은 개발 환경에서만 보인다 — 공개 방문자에게는 쓸모가 없다 */}
            {process.env.NODE_ENV === "development" ? (
              <p>
                <code>.env.example</code>을 <code>.env.local</code>로 복사하고
                Supabase 프로젝트 URL과 공개 키를 넣어 주세요.
              </p>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}
