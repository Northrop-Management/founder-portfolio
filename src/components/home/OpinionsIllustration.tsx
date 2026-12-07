"use client";

import dynamic from "next/dynamic";
import type { OpinionArtwork } from "@/data/opinions";

const OpinionsIllustrationScene = dynamic(
  () => import("./OpinionsIllustrationScene"),
  {
    ssr: false,
    loading: () => <div className="h-full w-full" />,
  },
);

export default function OpinionsIllustration({
  artwork,
}: {
  artwork: OpinionArtwork;
}) {
  return (
    <div aria-hidden="true" className="h-full w-full">
      <OpinionsIllustrationScene artwork={artwork} />
    </div>
  );
}
