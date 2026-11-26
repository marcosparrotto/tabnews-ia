"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function ConfettiCelebration() {
  const [viewport, setViewport] = useState(null);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (finished) return;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    function updateViewport() {
      setViewport({ width: window.innerWidth, height: window.innerHeight });
    }

    function updateMotionPreference() {
      if (motionPreference.matches) {
        window.removeEventListener("resize", updateViewport);
        setViewport(null);
        return;
      }

      updateViewport();
      window.addEventListener("resize", updateViewport);
    }

    updateMotionPreference();
    motionPreference.addEventListener("change", updateMotionPreference);

    return () => {
      window.removeEventListener("resize", updateViewport);
      motionPreference.removeEventListener("change", updateMotionPreference);
    };
  }, [finished]);

  if (!viewport || finished) return null;

  return (
    <Confetti
      {...viewport}
      aria-hidden="true"
      style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
      numberOfPieces={140}
      recycle={false}
      onConfettiComplete={() => setFinished(true)}
    />
  );
}
