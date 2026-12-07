"use client";

import dynamic from "next/dynamic";
import type { PhilosophyObjectType } from "@/data/philosophy.data";

const Philosophy3D = dynamic(() => import("./Philosophy3D"), {
  ssr: false,
  loading: () => <div className="h-full min-h-[260px] w-full" />,
});

export default function PhilosophyObject({
  type,
  active,
  upright = false,
}: {
  type: PhilosophyObjectType;
  active: boolean;
  upright?: boolean;
}) {
  return (
    <div aria-hidden="true" className="h-full w-full">
      {active ? (
        <Philosophy3D type={type} active={active} upright={upright} />
      ) : null}
    </div>
  );
}
