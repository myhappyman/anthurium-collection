import Image from "next/image";
import Link from "next/link";

import {
  getCollectionSummary,
  getSpecimens,
} from "@/features/collection/collection.queries";

/** 홈 첫 화면에 실을 대표 개체 (검은 배경 촬영본) */
const FEATURED_SPECIMEN_ID = "red-mama";

export default function HomePage() {
  const collection = getCollectionSummary();

  // 대표 사진: 어두운 배경에서 찍은 개체를 앞세운다(Hedgerow는 그늘 속 식물을 원한다).
  // 바꾸려면 위 id를 고친다; 없으면 사진이 가장 많은 개체로 돌아간다.
  const specimens = getSpecimens();
  const featured =
    specimens.find(
      (specimen) =>
        specimen.id === FEATURED_SPECIMEN_ID && specimen.photos.length > 0,
    ) ??
    [...specimens]
      .filter((specimen) => specimen.photos.length > 0)
      .sort((left, right) => right.photos.length - left.photos.length)[0];
  const featuredPhoto = featured?.photos.at(-1);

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
            <dl className="facts facts--row" aria-label="보유 현황">
              <div>
                <dt>보유 개체</dt>
                <dd>{collection.total}</dd>
              </div>
              <div>
                <dt>출처 증빙 있음</dt>
                <dd>{collection.documented}</dd>
              </div>
              <div>
                <dt>판매자 사진만</dt>
                <dd>{collection.photo}</dd>
              </div>
              <div>
                <dt>보유 사진</dt>
                <dd>{collection.photoCount}</dd>
              </div>
            </dl>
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
                    sizes="(max-width: 60rem) 100vw, 55vw"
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

      <section className="statement" aria-label="기록 원칙">
        <div className="container">
          <p className="statement-text">
            계통은 라벨·판매자 자료에 적힌 내용만 기록합니다.
          </p>
        </div>
      </section>
    </>
  );
}
