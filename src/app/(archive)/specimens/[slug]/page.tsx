import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { ArchiveFooter } from "@/components/archive/archive-footer";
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
    description: specimen.noteKo ?? `${specimen.displayName} 보유 기록: 사진, 라벨 계통, 출처 등급`,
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

  // SHOW_PRIVATE_RECORDS 가 꺼진 환경(배포본)에서는 항상 null 이라 아래 구역이 생성되지 않는다
  const privateRecord = getPrivateRecord(specimen.id);
  const acquisition = privateRecord?.acquisition ?? null;
  const tracking = privateRecord?.tracking ?? [];
  // 최근 촬영본(마지막 장)이 대표 사진; 나머지만 아래 사진 구역에 싣는다
  const cover = specimen.photos.at(-1);
  const otherPhotos = specimen.photos.filter((photo) => photo !== cover);
  // 종류가 전부 "메모"면 종류 칸은 정보가 없으니 싣지 않는다
  const showEventKinds = specimen.events.some((event) => event.type !== "note");

  return (
    <>
      <main id="top">
        <article className="archive archive--record">
          <div className="wrap">
            <nav aria-label="위치" className="crumbs">
              <a className="link" href="/specimens">
                보유 개체
              </a>
              <span aria-hidden="true">/</span>
              <span>{SPECIMEN_KIND_LABELS[specimen.kind]}</span>
            </nav>

            <header className="grid record" data-enter="">
              <div className="record__text span-7">
                <h1 className={specimen.displayName.length > 16 ? "record__title--long" : undefined}>
                  {specimen.displayName}
                </h1>
                <p className="record__label" lang="en">
                  {specimen.label}
                </p>
                <dl className="rows rows--spec record__facts">
                  <div>
                    <dt className="rows__name">구분</dt>
                    <dd>{SPECIMEN_KIND_LABELS[specimen.kind]}</dd>
                  </div>
                  <div>
                    <dt className="rows__name">출처</dt>
                    <dd>{PROVENANCE_GRADE_LABELS[specimen.provenanceGrade]}</dd>
                  </div>
                  {specimen.parentage ? (
                    <div>
                      <dt className="rows__name">계통</dt>
                      <dd>{specimen.parentage}</dd>
                    </div>
                  ) : null}
                  <div>
                    <dt className="rows__name">보유 사진</dt>
                    <dd>{specimen.photos.length}장</dd>
                  </div>
                </dl>
                {specimen.noteKo ? <ClampedNote text={specimen.noteKo} /> : null}
              </div>
              {cover ? (
                <a
                  className="frame frame--photo record__cover span-5 start-8"
                  href={cover.src}
                  rel="noreferrer"
                  target="_blank"
                >
                  <Image
                    alt={`${specimen.displayName} 보유 사진`}
                    className="frame__img"
                    height={cover.height}
                    priority
                    sizes="(max-width: 639px) 100vw, 519px"
                    src={cover.src}
                    width={cover.width}
                  />
                </a>
              ) : null}
            </header>

            {/* 대표 사진 한 장뿐이면 위에서 이미 보였으니 구역을 싣지 않는다 */}
            {otherPhotos.length > 0 ? (
              <section aria-labelledby="photos-h" className="record__section">
                <h2 id="photos-h">보유 사진 {specimen.photos.length}장</h2>
                <ul className="grid record__photos">
                  {otherPhotos.map((photo, index) => (
                    <li className="span-4" key={photo.src}>
                      <a className="frame frame--photo record__photo" href={photo.src} rel="noreferrer" target="_blank">
                        <Image
                          alt={`${specimen.displayName} 사진 ${index + 1}`}
                          className="frame__img"
                          height={photo.height}
                          sizes="(max-width: 639px) 100vw, 410px"
                          src={photo.src}
                          width={photo.width}
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {specimen.events.length > 0 ? (
              <section aria-labelledby="events-h" className="record__section">
                <h2 id="events-h">특이사항</h2>
                <ol className="rows record__events">
                  {specimen.events.map((event) => (
                    <li key={event.summary}>
                      {showEventKinds ? (
                        <span className="rows__name">{SPECIMEN_EVENT_LABELS[event.type]}</span>
                      ) : null}
                      <p>{event.summary}</p>
                      {event.date ? (
                        <time className="rows__value" dateTime={event.date}>
                          {event.date}
                        </time>
                      ) : null}
                    </li>
                  ))}
                </ol>
              </section>
            ) : null}

            {acquisition ? (
              <section aria-labelledby="acq-h" className="record__section">
                <h2 id="acq-h">입수 기록</h2>
                <dl className="rows rows--spec record__facts">
                  {acquisition.method ? (
                    <div>
                      <dt className="rows__name">입수 방식</dt>
                      <dd>{ACQUISITION_METHOD_LABELS[acquisition.method]}</dd>
                    </div>
                  ) : null}
                  <div>
                    <dt className="rows__name">{acquisition.method === "gift" ? "나눔해 준 분" : "구매처"}</dt>
                    <dd>{acquisition.source}</dd>
                  </div>
                  {acquisition.channel ? (
                    <div>
                      <dt className="rows__name">경로</dt>
                      <dd>{acquisition.channel}</dd>
                    </div>
                  ) : null}
                  {acquisition.chain.length > 0 ? (
                    <div>
                      <dt className="rows__name">소유 이력</dt>
                      <dd>{[...acquisition.chain, "본인"].join(" → ")}</dd>
                    </div>
                  ) : null}
                  {acquisition.note ? (
                    <div>
                      <dt className="rows__name">메모</dt>
                      <dd>{acquisition.note}</dd>
                    </div>
                  ) : null}
                </dl>
              </section>
            ) : null}

            {tracking.length > 0 ? (
              <section aria-labelledby="tracking-h" className="record__section">
                <h2 id="tracking-h">출처 증빙</h2>
                <p className="t-small muted">공개 사이트에는 나오지 않는 비공개 자료입니다.</p>
                <ul className="grid record__photos record__tracking">
                  {tracking.map((image, index) => (
                    <li className="span-3" key={image.src}>
                      <a className="frame frame--photo" href={image.src} rel="noreferrer" target="_blank">
                        <Image
                          alt={`${specimen.displayName} 출처 증빙 ${index + 1}`}
                          className="frame__img"
                          height={image.height}
                          sizes="(max-width: 639px) 50vw, 302px"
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
      </main>
      <ArchiveFooter />
    </>
  );
}
