import Link from "next/link";

import { getSupabaseConfig } from "@/lib/supabase/config";

export default function DashboardPage() {
  const isConfigured = getSupabaseConfig() !== null;

  return (
    <section className="dashboard-page">
      <div className="dashboard-heading">
        <h1>컬렉션 관리</h1>
        <p>유전 개체와 실제 화분을 분리해 기록합니다.</p>
      </div>
      {!isConfigured ? (
        <div className="setup-notice">
          <strong>Supabase가 아직 연결되지 않았습니다.</strong>
          <p>
            연결하기 전에는 아래 기록을 저장할 수 없습니다. 보유 개체 목록은
            연결과 상관없이 볼 수 있습니다.
          </p>
        </div>
      ) : null}
      <ul className="dashboard-actions">
        <li>
          <Link className="dashboard-action-card" href="/dashboard/genotypes/new">
            <strong>유전 개체 등록</strong>
            <p>실생, 이름 있는 클론, 외부 모주를 기록합니다.</p>
          </Link>
        </li>
        <li>
          <Link className="dashboard-action-card" href="/dashboard/specimens/new">
            <strong>화분 등록</strong>
            <p>현재 보유 중인 물리적 식물을 유전 개체에 연결합니다.</p>
          </Link>
        </li>
        <li>
          <Link
            className="dashboard-action-card"
            href="/dashboard/propagations/new"
          >
            <strong>줄기 절단 기록</strong>
            <p>같은 유전형 아래 새로운 복제 화분을 만듭니다.</p>
          </Link>
        </li>
      </ul>
    </section>
  );
}
