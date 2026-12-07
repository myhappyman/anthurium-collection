import Image from "next/image";
import type { CSSProperties } from "react";

import { ActionBar } from "@/components/archive/action-bar";
import { ArchiveFooter } from "@/components/archive/archive-footer";
import {
  getCollectionSummary,
  getRecentEvents,
  getSpecimen,
  getSpecimensNewestFirst,
} from "@/features/collection/collection.queries";
import type { Specimen } from "@/features/collection/collection.types";

/**
 * 첫 화면 사진: 검은 배경에서 찍은 (자라 × 미쉘) × pap x-one의 큰 잎.
 * 1440px 폭에 꽉 차도록 원본(docs/ref, IMG_1972)에서 2560×1024 띠로 따로 잘라 둔 파일이다.
 */
const HERO = {
  id: "zara-x-michelle-x-pap-x-one",
  src: "/archive/hero-zara-michelle.jpg",
  width: 2560,
  height: 1024,
} as const;
/** 어두운 띠 구간에서 두 장을 나란히 싣는 개체 */
const PAIR = { id: "carlablackiae-og1xog5-x-lp-spd-100", photos: [1, 2] } as const;
/** "기록 원칙" 옆에 싣는 라벨 사진: 판매자 라벨을 손에 든 사진 (그 개체의 대표 사진과 다른 장) */
const LABEL = { id: "red-crystallinum-tezula-purple-s1", photo: 0 } as const;
/** "보유 개체" 구간에 싣는 최근 개체 수 (한 줄 4개 × 두 화면) */
const RANGE_COUNT = 8;
/** "최근 기록" 줄 수 */
const LOG_COUNT = 4;

function arrow() {
  return (
    <svg aria-hidden="true" className="m-arrow" viewBox="0 0 12 12">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  );
}

function SpecimenTile({ specimen }: { specimen: Specimen }) {
  const photo = specimen.photos.at(-1)!;

  return (
    <a className="tile tile--portrait span-3" href={`/specimens/${specimen.id}`}>
      <div className="tile__media">
        <Image
          alt={`${specimen.displayName} 보유 사진`}
          height={photo.height}
          sizes="(max-width: 639px) 50vw, (max-width: 1023px) 50vw, 302px"
          src={photo.src}
          width={photo.width}
        />
      </div>
      <div className="tile__head">
        <h3>{specimen.displayName}</h3>
      </div>
      <p className="tile__facts">{specimen.label}</p>
    </a>
  );
}

export default function HomePage() {
  const summary = getCollectionSummary();
  const kinds = { species: 0, hybrid: 0, seed: 0 };
  const withPhotos = getSpecimensNewestFirst().filter((specimen) => {
    return specimen.photos.length > 0;
  });
  for (const specimen of getSpecimensNewestFirst()) {
    kinds[specimen.kind] += 1;
  }

  const heroName = getSpecimen(HERO.id)?.displayName ?? "보유 개체";
  const range = withPhotos.slice(0, RANGE_COUNT);
  const pair = getSpecimen(PAIR.id);
  const pairPhotos = pair
    ? PAIR.photos.flatMap((index) => (pair.photos[index] ? [pair.photos[index]] : []))
    : [];
  const labelSpecimen = getSpecimen(LABEL.id);
  const labelPhoto = labelSpecimen?.photos[LABEL.photo];
  const log = getRecentEvents(LOG_COUNT);
  const logSpecimen = log[0]?.specimen;
  const logPhoto = logSpecimen?.photos.at(-1);

  return (
    <>
      <main id="top">
        <section aria-labelledby="hero-h" className="hero hero--product" data-enter="">
          <div className="wrap">
            <div className="hero-text hero__in">
              <div className="hero__head">
                <div>
                  <h1 id="hero-h">직접 기르는 안스리움 {summary.total}개체 기록</h1>
                  <p className="hero__lead">
                    화분마다 사진, 라벨에 적힌 계통, 출처 증빙, 들인 뒤의 변화를 적습니다. 사진{" "}
                    {summary.photoCount}장, 문자 증빙을 갖춘 개체 {summary.documented}점.
                  </p>
                </div>
                <div className="btn-row">
                  <a className="btn btn--primary" href="/specimens">
                    보유 개체 보기
                    {arrow()}
                  </a>
                  <a className="btn btn--secondary" href="#log">
                    최근 기록 보기
                  </a>
                </div>
              </div>
              <div className="hero__stage">
                <Image
                  alt={`${heroName}의 큰 잎, 검은 배경`}
                  height={HERO.height}
                  priority
                  sizes="(max-width: 639px) 160vw, 100vw"
                  src={HERO.src}
                  style={{ "--ly-pos": "50% 50%" } as CSSProperties}
                  width={HERO.width}
                />
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="specimens-h" className="section g2" id="specimens">
          <div className="wrap">
            <div className="group">
              <div className="section-head">
                <h2 id="specimens-h">보유 개체 {summary.total}점</h2>
                <p>
                  최근에 들인 순서입니다. 원종 {kinds.species}점, 하이브리드 {kinds.hybrid}점,
                  씨앗·유묘 {kinds.seed}점.
                </p>
              </div>
              <div className="grid range">
                {range.slice(0, 4).map((specimen) => (
                  <SpecimenTile key={specimen.id} specimen={specimen} />
                ))}
              </div>
            </div>
            <div className="group">
              <div className="grid range">
                {range.slice(4).map((specimen) => (
                  <SpecimenTile key={specimen.id} specimen={specimen} />
                ))}
              </div>
              <p className="range__more">
                <a className="link" href="/specimens">
                  {summary.total}개체 전체 목록 보기
                </a>
              </p>
            </div>
          </div>
        </section>

        <section aria-label="기록 원칙" className="section statement" data-moment="word-highlight" id="record">
          <div className="wrap grid grid--top record-principle">
            <div className="span-7 record-principle__text">
              <p className="t-label">기록 원칙</p>
              <p className="mo-wh__text">
                계통은 라벨과 판매자 자료에 <strong>적힌 그대로</strong> 옮기고, 적혀 있지 않으면 비워
                둡니다. {summary.total}개체 중 {summary.documented}개체는 대화, 게시물, 라벨 같은 문자
                증빙을 갖췄습니다. 가격과 거래 대화는 공개하지 않습니다.
              </p>
              {labelSpecimen ? (
                <a className="link" href={`/specimens/${labelSpecimen.id}`}>
                  {labelSpecimen.displayName} 라벨과 기록 보기
                </a>
              ) : null}
            </div>
            {labelSpecimen && labelPhoto ? (
              <a
                className="frame frame--photo record-principle__frame span-5 start-8"
                href={`/specimens/${labelSpecimen.id}`}
              >
                <Image
                  alt={`${labelSpecimen.displayName}의 판매자 라벨을 손에 든 사진`}
                  className="frame__img"
                  height={labelPhoto.height}
                  sizes="(max-width: 639px) 100vw, 519px"
                  src={labelPhoto.src}
                  width={labelPhoto.width}
                />
              </a>
            ) : null}
          </div>
        </section>

        {pair && pairPhotos.length === 2 ? (
          <section aria-labelledby="one-h" className="section ground-inverse" id="one">
            <div className="wrap">
              <div className="section-head section-head--split">
                <div>
                  <h2 id="one-h">개체마다 기록 페이지 하나</h2>
                  <p>
                    {pair.displayName} 기록에는 사진 {pair.photos.length}장, 라벨 계통, 출처 등급이 한
                    페이지에 있습니다.
                  </p>
                </div>
                <a className="link" href={`/specimens/${pair.id}`}>
                  이 개체 기록 보기
                </a>
              </div>
              <div className="grid pair">
                {pairPhotos.map((photo, index) => (
                  <a className="frame frame--photo pair__frame span-6" href={`/specimens/${pair.id}`} key={photo.src}>
                    <Image
                      alt={`${pair.displayName} 사진 ${index + 1}`}
                      className="frame__img"
                      height={photo.height}
                      sizes="(max-width: 639px) 100vw, 628px"
                      src={photo.src}
                      width={photo.width}
                    />
                  </a>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {log.length > 0 ? (
          <section aria-labelledby="log-h" className="section" id="log">
            <div className="wrap">
              <div className="section-head">
                <h2 id="log-h">최근 기록</h2>
                <p>날짜가 적힌 특이사항을 최근 것부터 {log.length}건 싣습니다.</p>
              </div>
              <div className="grid grid--top fill log">
                <ol className="rows span-7">
                  {log.map((event) => (
                    <li key={`${event.specimen.id}-${event.date}-${event.summary}`}>
                      <a className="rows__name" href={`/specimens/${event.specimen.id}`}>
                        {event.specimen.displayName}
                      </a>
                      <p>{event.summary}</p>
                      <time className="rows__value" dateTime={event.date}>
                        {event.date}
                      </time>
                    </li>
                  ))}
                </ol>
                {logSpecimen && logPhoto ? (
                  <a className="frame frame--photo log__frame span-5 start-8" href={`/specimens/${logSpecimen.id}`}>
                    <Image
                      alt={`${logSpecimen.displayName} 보유 사진`}
                      className="frame__img"
                      height={logPhoto.height}
                      sizes="(max-width: 639px) 100vw, 519px"
                      src={logPhoto.src}
                      width={logPhoto.width}
                    />
                  </a>
                ) : null}
              </div>
            </div>
          </section>
        ) : null}
      </main>

      <ArchiveFooter
        close={
          <div className="closing__cta close--type">
            <div className="section-head">
              <h2 id="close-h">보유 개체 {summary.total}점 전체 목록</h2>
              <p>원종, 하이브리드, 씨앗·유묘로 나눠 개체마다 사진과 출처 등급을 붙였습니다.</p>
            </div>
            <a className="btn btn--primary btn--xl btn--wide" href="/specimens">
              보유 개체 보기
              {arrow()}
            </a>
          </div>
        }
      />
      <ActionBar />
    </>
  );
}
