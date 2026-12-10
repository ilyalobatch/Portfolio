"use client";

import { useEffect } from "react";
import { startMotion } from "./motion";

/** Starts the scroll entrances and count-ups for the whole page. Renders nothing; mount it once. */
export function MotionObserver() {
  useEffect(() => startMotion(), []);
  return null;
}
