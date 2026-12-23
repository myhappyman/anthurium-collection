import collectionJson from "../../../data/collection.json";
import collectionImagesJson from "../../../data/collection-images.json";

import {
  collectionDataSchema,
  collectionImagesSchema,
  type ProvenanceGrade,
  type Specimen,
  type SpecimenEvent,
} from "./collection.types";

const collectionData = collectionDataSchema.parse(collectionJson);
const collectionImages = collectionImagesSchema.parse(collectionImagesJson);

const owned = collectionData.specimens.filter((record) => record.status === "owned");
const specimens: readonly Specimen[] = owned.map((record) => {
  const images = collectionImages[record.id];

  return {
    ...record,
    photos: images?.photos ?? [],
  };
});

const specimenById = new Map(
  specimens.map((specimen) => [specimen.id, specimen] as const),
);

export function getSpecimens(): readonly Specimen[] {
  return specimens;
}

/** collection.json은 들인 순서대로 쌓이므로, 뒤집으면 최근 들인 개체가 앞에 온다 */
export function getSpecimensNewestFirst(): readonly Specimen[] {
  return [...specimens].reverse();
}

export type DatedEvent = SpecimenEvent & {
  date: string;
  specimen: Specimen;
};

/** 날짜가 적힌 특이사항만 모아 최근 것부터 (같은 날이면 나중에 적힌 것이 먼저) */
export function getRecentEvents(count: number): DatedEvent[] {
  const dated = specimens.flatMap((specimen) =>
    specimen.events.flatMap((event) =>
      event.date ? [{ ...event, date: event.date, specimen }] : [],
    ),
  );

  return dated
    .map((event, index) => ({ event, index }))
    .sort((a, b) => b.event.date.localeCompare(a.event.date) || b.index - a.index)
    .slice(0, count)
    .map(({ event }) => event);
}

export function getSpecimen(id: string): Specimen | undefined {
  return specimenById.get(id);
}

type CollectionSummary = Record<ProvenanceGrade, number> & {
  total: number;
  photoCount: number;
};

export function getCollectionSummary(): CollectionSummary {
  const summary: CollectionSummary = {
    total: specimens.length,
    photoCount: 0,
    documented: 0,
    photo: 0,
    none: 0,
  };

  for (const specimen of specimens) {
    summary[specimen.provenanceGrade] += 1;
    summary.photoCount += specimen.photos.length;
  }

  return summary;
}
