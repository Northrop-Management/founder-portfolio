"use client";

import { useEffect, useState } from "react";

export default function useCanvasDpr() {
  const [dpr, setDpr] = useState(1);

  useEffect(() => {
    const updateDpr = () => {
      setDpr(
        window.matchMedia("(max-width: 767px)").matches
          ? 1
          : Math.min(window.devicePixelRatio || 1, 1.5)
      );
    };

    updateDpr();
    window.addEventListener("resize", updateDpr);

    return () => window.removeEventListener("resize", updateDpr);
  }, []);

  return dpr;
}
