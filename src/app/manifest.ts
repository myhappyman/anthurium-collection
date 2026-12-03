import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "안스리움 컬렉션",
    short_name: "Anthurium",
    description: "안스리움 보유 개체 아카이브",
    start_url: "/",
    display: "standalone",
    background_color: "#f3ece0",
    theme_color: "#f3ece0",
    lang: "ko",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
