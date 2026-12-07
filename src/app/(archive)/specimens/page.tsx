import type { Metadata } from "next";

import { ArchiveFooter } from "@/components/archive/archive-footer";
import { getSpecimensNewestFirst } from "@/features/collection/collection.queries";
import {
  SPECIMEN_KIND_LABELS,
  type SpecimenKind,
} from "@/features/collection/collection.types";
import { SpecimenCard } from "@/features/collection/components/specimen-card";
import { getTrackingCounts } from "@/features/collection/private-records";

export const metadata: Metadata = {
  title: "보유 개체",
  description: "원종, 하이브리드, 씨앗·유묘로 나눈 보유 안스리움 개체 목록. 개체마다 사진과 출처 등급이 붙어 있습니다.",
};

/** 목록의 구역 순서. 앵커(#species 등)는 상단 메뉴와 바닥글이 가리킨다. */
const KIND_ORDER: readonly SpecimenKind[] = ["species", "hybrid", "seed"];

export default function SpecimensPage() {
  const specimens = getSpecimensNewestFirst();
  const trackingCounts = getTrackingCounts();
  const groups = KIND_ORDER.map((kind) => ({
    kind,
    items: specimens.filter((specimen) => specimen.kind === kind),
  })).filter((group) => group.items.length > 0);

  return (
    <>
      <main id="top">
        <div className="archive archive--list">
          <div className="wrap">
            <header className="archive__head" data-enter="">
              <h1>보유 개체 {specimens.length}점</h1>
              <p className="t-lead">
                화분 하나가 한 줄입니다. 구분마다 최근에 들인 개체가 앞에 오고, 계통은 라벨과 판매자 자료에
                적힌 것만 씁니다.
              </p>
              <ul className="archive__jump">
                {groups.map((group) => (
                  <li key={group.kind}>
                    <a className="link" href={`#${group.kind}`}>
                      {SPECIMEN_KIND_LABELS[group.kind]} {group.items.length}점
                    </a>
                  </li>
                ))}
              </ul>
            </header>

            {groups.map((group) => (
              <section aria-labelledby={`${group.kind}-h`} className="archive__group" id={group.kind} key={group.kind}>
                <h2 id={`${group.kind}-h`}>
                  {SPECIMEN_KIND_LABELS[group.kind]} <span className="muted">{group.items.length}점</span>
                </h2>
                <ol className="grid archive__tiles">
                  {group.items.map((specimen) => (
                    <SpecimenCard
                      key={specimen.id}
                      specimen={specimen}
                      trackingCount={trackingCounts.get(specimen.id)}
                    />
                  ))}
                </ol>
              </section>
            ))}
          </div>
        </div>
      </main>
      <ArchiveFooter />
    </>
  );
}
