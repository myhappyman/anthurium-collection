import Image from "next/image";
import Link from "next/link";

import {
  getCollectionSummary,
  getRecentEvents,
  getSpecimensNewestFirst,
} from "@/features/collection/collection.queries";

/** 홈 첫 화면에 실을 대표 개체 (밝은 배경, 잎맥이 또렷한 근접 촬영본) */
const FEATURED_SPECIMEN_ID = "michelle-x-red-crystallinum";
/** 대표 사진 아래 띠에 싣는 최근 개체 수 */
const RECENT_COUNT = 6;
/** 맨 아래 "최근 기록"에 싣는 날짜 있는 특이사항 수 */
const LOG_COUNT = 4;

export default function HomePage() {
  const collection = getCollectionSummary();
  const log = getRecentEvents(LOG_COUNT);
  const specimens = getSpecimensNewestFirst().filter(
    (specimen) => specimen.photos.length > 0,
  );

  // 바꾸려면 위 id를 고친다; 없으면 가장 최근에 들인 개체로 돌아간다.
  const featured =
    specimens.find((specimen) => specimen.id === FEATURED_SPECIMEN_ID) ??
    specimens[0];
  const featuredPhoto = featured?.photos.at(-1);
  const recent = specimens
    .filter((specimen) => specimen !== featured)
    .slice(0, RECENT_COUNT);

  return (
    <>
      <section className="split split--lead" aria-labelledby="home-title">
        <div className="container split-grid">
          <div className="split-text">
            <h1 id="home-title">직접 기르는 안스리움의 기록</h1>
            <p className="lead">
              실제 화분 단위로 개체의 사진과 출처 증빙, 입수 이후의 변화를
              한곳에 모았습니다.
            </p>
            <p className="tally">
              지금 {collection.total}개체를 기르고 있고, 그중{" "}
              {collection.documented}개체는 출처 증빙을 갖췄습니다. 보유 사진은{" "}
              {collection.photoCount}장입니다.
            </p>
            <Link className="button primary" href="/specimens">
              보유 개체 보기
            </Link>
          </div>
          {featured && featuredPhoto ? (
            <figure className="photo split-proof">
              <Link className="plate-photo" href={`/specimens/${featured.id}`}>
                <div className="photo-frame">
                  <Image
                    alt={`${featured.displayName} 보유 사진`}
                    height={featuredPhoto.height}
                    priority
                    sizes="(max-width: 72rem) 100vw, 55vw"
                    src={featuredPhoto.src}
                    width={featuredPhoto.width}
                  />
                </div>
              </Link>
              <figcaption>{featured.displayName}</figcaption>
            </figure>
          ) : null}
        </div>
      </section>

      {recent.length > 0 ? (
        <section className="recent" aria-labelledby="recent-title">
          <div className="container">
            <div className="recent-head">
              <h2 id="recent-title">최근 들인 개체</h2>
              <Link className="recent-all" href="/specimens">
                전체 {collection.total}개체
              </Link>
            </div>
            <ol className="recent-strip">
              {recent.map((specimen) => {
                const photo = specimen.photos.at(-1)!;

                return (
                  <li key={specimen.id}>
                    <Link href={`/specimens/${specimen.id}`}>
                      <div className="photo-frame">
                        <Image
                          alt=""
                          height={photo.height}
                          sizes="(max-width: 40rem) 50vw, (max-width: 60rem) 33vw, 16vw"
                          src={photo.src}
                          width={photo.width}
                        />
                      </div>
                      <span>{specimen.displayName}</span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>
      ) : null}

      {log.length > 0 ? (
        <section className="log" aria-labelledby="log-title">
          <div className="container">
            <h2 id="log-title">최근 기록</h2>
            <ol className="log-list">
              {log.map((event) => (
                <li key={`${event.specimen.id}-${event.date}-${event.summary}`}>
                  <time dateTime={event.date}>{event.date}</time>
                  <Link href={`/specimens/${event.specimen.id}`}>
                    {event.specimen.displayName}
                  </Link>
                  <span>{event.summary}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}
    </>
  );
}
