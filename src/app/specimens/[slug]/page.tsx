import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  getSpecimen,
  getSpecimens,
} from "@/features/collection/collection.queries";
import { ClampedNote } from "@/features/collection/components/clamped-note";
import { getPrivateRecord } from "@/features/collection/private-records";
import {
  ACQUISITION_METHOD_LABELS,
  PROVENANCE_GRADE_LABELS,
  SPECIMEN_EVENT_LABELS,
  SPECIMEN_KIND_LABELS,
} from "@/features/collection/collection.types";

type SpecimenDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return getSpecimens().map((specimen) => ({ slug: specimen.id }));
}

export async function generateMetadata({
  params,
}: SpecimenDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const specimen = getSpecimen(slug);

  if (!specimen) {
    return { title: "개체를 찾을 수 없음" };
  }

  return {
    title: specimen.displayName,
    description: specimen.noteKo ?? `${specimen.displayName} 보유 기록`,
  };
}

export default async function SpecimenDetailPage({
  params,
}: SpecimenDetailPageProps) {
  const { slug } = await params;
  const specimen = getSpecimen(slug);

  if (!specimen) {
    notFound();
  }

  // SHOW_PRIVATE_RECORDS 가 꺼진 환경(배포본)에서는 항상 null 이라 아래 섹션이 생성되지 않는다
  const privateRecord = getPrivateRecord(specimen.id);
  const acquisition = privateRecord?.acquisition ?? null;
  const tracking = privateRecord?.tracking ?? [];
  // 최근 촬영본(마지막 장)이 대표 사진; 나머지만 아래 갤러리에 싣는다
  const cover = specimen.photos.at(-1);
  const otherPhotos = specimen.photos.filter((photo) => photo !== cover);
  // 종류가 전부 "메모"면 종류 칸은 정보가 없으니 싣지 않는다
  const showEventKinds = specimen.events.some((event) => event.type !== "note");

  return (
    <article className="doc">
      <div className="container">
        <Link className="back-link" href="/specimens">
          ← 보유 개체로
        </Link>
        <header className={cover ? "stage" : "doc-head"}>
          <div className="stage-text">
            <div>
              <h1
                className={
                  specimen.displayName.length > 20 ? "display-s" : undefined
                }
              >
                {specimen.displayName}
              </h1>
              <p className="latin">{specimen.label}</p>
            </div>
            <dl className="facts facts--stack">
              <div>
                <dt>구분</dt>
                <dd>{SPECIMEN_KIND_LABELS[specimen.kind]}</dd>
              </div>
              <div>
                <dt>출처</dt>
                <dd>{PROVENANCE_GRADE_LABELS[specimen.provenanceGrade]}</dd>
              </div>
              {specimen.parentage ? (
                <div>
                  <dt>계통</dt>
                  <dd>{specimen.parentage}</dd>
                </div>
              ) : null}
            </dl>
            {specimen.noteKo ? <ClampedNote text={specimen.noteKo} /> : null}
          </div>
          {cover ? (
            <figure className="photo">
              <a
                className="plate-photo"
                href={cover.src}
                rel="noreferrer"
                target="_blank"
              >
                <div className="photo-frame">
                  <Image
                    alt={`${specimen.displayName} 사진`}
                    height={cover.height}
                    priority
                    sizes="(max-width: 60rem) 100vw, 50vw"
                    src={cover.src}
                    width={cover.width}
                  />
                </div>
              </a>
            </figure>
          ) : null}
        </header>

        {/* 대표 사진 한 장뿐이면 위에서 이미 보였으니 섹션을 싣지 않는다 */}
        {otherPhotos.length > 0 || !cover ? (
          <section className="relation-section">
            <h2>보유 사진</h2>
            {otherPhotos.length > 0 ? (
              <ul className="gallery">
                {otherPhotos.map((photo) => (
                  <li key={photo.src}>
                    <a href={photo.src} rel="noreferrer" target="_blank">
                      <Image
                        alt={`${specimen.displayName} 사진`}
                        height={photo.height}
                        sizes="(max-width: 40rem) 100vw, 50vw"
                        src={photo.src}
                        width={photo.width}
                      />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="record-empty">
                <strong>아직 보유 사진이 없습니다.</strong>
              </div>
            )}
          </section>
        ) : null}

        {specimen.events.length > 0 ? (
          <section className="relation-section">
            <h2>특이사항</h2>
            <ul className={showEventKinds ? "events" : "events events--plain"}>
              {specimen.events.map((event) => (
                <li key={event.summary}>
                  {event.date ? (
                    <time dateTime={event.date}>{event.date}</time>
                  ) : null}
                  {showEventKinds ? (
                    <span className="event-kind">
                      {SPECIMEN_EVENT_LABELS[event.type]}
                    </span>
                  ) : null}
                  <span className="event-text">{event.summary}</span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {acquisition ? (
          <section className="relation-section">
            <h2>입수 기록</h2>
            <dl className="specimen-facts">
              {acquisition.method ? (
                <div>
                  <dt>입수 방식</dt>
                  <dd>{ACQUISITION_METHOD_LABELS[acquisition.method]}</dd>
                </div>
              ) : null}
              <div>
                <dt>{acquisition.method === "gift" ? "나눔해 준 분" : "구매처"}</dt>
                <dd>{acquisition.source}</dd>
              </div>
              {acquisition.channel ? (
                <div>
                  <dt>경로</dt>
                  <dd>{acquisition.channel}</dd>
                </div>
              ) : null}
              {acquisition.chain.length > 0 ? (
                <div>
                  <dt>소유 이력</dt>
                  <dd>
                    <ol className="specimen-chain">
                      {acquisition.chain.map((owner) => (
                        <li key={owner}>{owner}</li>
                      ))}
                      <li>본인</li>
                    </ol>
                  </dd>
                </div>
              ) : null}
              {acquisition.note ? (
                <div className="specimen-facts-wide">
                  <dt>메모</dt>
                  <dd>{acquisition.note}</dd>
                </div>
              ) : null}
            </dl>
          </section>
        ) : null}

        {tracking.length > 0 ? (
          <section className="relation-section">
            <h2>출처 증빙</h2>
            <p className="form-hint">
              공개 사이트에는 나오지 않는 비공개 자료입니다.
            </p>
            <ul className="gallery tracking">
              {tracking.map((image) => (
                <li key={image.src}>
                  <a href={image.src} rel="noreferrer" target="_blank">
                    <Image
                      alt={`${specimen.displayName} 출처 증빙`}
                      height={image.height}
                      sizes="(max-width: 40rem) 50vw, 25vw"
                      src={image.src}
                      unoptimized
                      width={image.width}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </article>
  );
}
