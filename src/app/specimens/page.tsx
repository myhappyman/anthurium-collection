import type { Metadata } from "next";

import { getSpecimensNewestFirst } from "@/features/collection/collection.queries";
import { SpecimenCard } from "@/features/collection/components/specimen-card";
import { getTrackingCounts } from "@/features/collection/private-records";

export const metadata: Metadata = {
  title: "보유 개체",
  description: "실제로 기르고 있는 안스리움 개체와 출처 기록입니다.",
};

export default function SpecimensPage() {
  const specimens = getSpecimensNewestFirst();
  const trackingCounts = getTrackingCounts();

  return (
    <>
      <section className="index-hero">
        <div className="container">
          <h1>보유 개체</h1>
          <p className="lead">
            실제 화분 단위로 사진과 출처 증빙을 모았습니다. 계통은 라벨·판매자 자료에 적힌 내용만
            기록합니다.
          </p>
        </div>
      </section>
      <section className="guide" aria-labelledby="plates-title">
        <div className="container">
          <div className="plates-head">
            <h2 className="visually-hidden" id="plates-title">
              개체 목록
            </h2>
            <p>최근 들인 순</p>
          </div>
          <ol className="plates">
            {specimens.map((specimen) => (
              <SpecimenCard
                key={specimen.id}
                specimen={specimen}
                trackingCount={trackingCounts.get(specimen.id)}
              />
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
