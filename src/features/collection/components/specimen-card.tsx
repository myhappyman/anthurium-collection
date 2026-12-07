import Image from "next/image";

import {
  PROVENANCE_GRADE_LABELS,
  type Specimen,
} from "../collection.types";

type SpecimenCardProps = {
  specimen: Specimen;
  /** 비공개 기록이 켜진 서버에서만 전달된다 */
  trackingCount?: number;
};

/** 라벨과 계통이 표기만 다른지 비교하려고 ×/x, 대소문자, 공백을 맞춘다 */
function normalizeName(text: string) {
  return text
    .toLowerCase()
    .replace(/×/g, "x")
    .replace(/\s*x\s*/g, " x ")
    .replace(/\s+/g, " ")
    .trim();
}

/** 보유 개체 타일: 4:5 사진, 이름, 라벨, 출처 등급과 사진 수. 계통이 라벨과 다를 때만 한 줄 더. */
export function SpecimenCard({ specimen, trackingCount = 0 }: SpecimenCardProps) {
  // 파일명 번호가 큰 쪽(최근 촬영본)이 뒤에 오므로 마지막 장을 대표 사진으로 쓴다
  const cover = specimen.photos.at(-1);
  const parentage =
    specimen.parentage &&
    normalizeName(specimen.parentage) !== normalizeName(specimen.label)
      ? specimen.parentage
      : null;
  const facts = [
    PROVENANCE_GRADE_LABELS[specimen.provenanceGrade],
    specimen.photos.length > 0 ? `사진 ${specimen.photos.length}장` : null,
    trackingCount > 0 ? `증빙 ${trackingCount}장` : null,
  ].filter(Boolean);

  return (
    <li className="span-3">
      <a className="tile tile--portrait" href={`/specimens/${specimen.id}`}>
        <div className="tile__media">
          {cover ? (
            <Image
              alt={`${specimen.displayName} 보유 사진`}
              height={cover.height}
              sizes="(max-width: 639px) 50vw, (max-width: 1023px) 25vw, 302px"
              src={cover.src}
              width={cover.width}
            />
          ) : null}
        </div>
        <div className="tile__head">
          <h3>{specimen.displayName}</h3>
        </div>
        <p className="tile__facts">
          {specimen.label}
          <br />
          {facts.join(" · ")}
        </p>
        {parentage ? <p className="tile__line">{parentage}</p> : null}
      </a>
    </li>
  );
}
