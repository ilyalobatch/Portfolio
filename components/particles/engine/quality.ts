// Quality: how many particles and how sharp, chosen for the device and corrected if the first seconds run slowly.
import { FRAME_RATE_CHECK, MAX_PIXEL_RATIO, PARTICLES, PHONE_MAX_WIDTH, POINT_SIZE } from "./constants";

export interface Quality {
  particles: number;
  pixelRatio: number;
  pointSize: number;
}

/** Phones and tablets (coarse pointers) and narrow windows get fewer particles and a lower resolution cap. */
export function chooseQuality(): Quality {
  const coarse = matchMedia("(pointer: coarse)").matches;
  return {
    particles: coarse || innerWidth < PHONE_MAX_WIDTH ? PARTICLES.light : PARTICLES.full,
    pixelRatio: Math.min(devicePixelRatio, coarse ? MAX_PIXEL_RATIO.coarse : MAX_PIXEL_RATIO.fine),
    pointSize: coarse ? POINT_SIZE.coarse : POINT_SIZE.fine,
  };
}

/**
 * Averages the frame rate over the first seconds of animation and calls `onSlow` once if it's too low. Feed it each
 * frame's duration in seconds; stalls (a tab switch, the first frame's shader compile) don't count.
 */
export function frameRateCheck(onSlow: () => void): (frameSeconds: number) => void {
  let seconds = 0;
  let frames = 0;
  let done = false;
  return (frameSeconds) => {
    if (done || frameSeconds <= 0 || frameSeconds > FRAME_RATE_CHECK.ignoreFramesOver) return;
    seconds += frameSeconds;
    frames += 1;
    if (seconds < FRAME_RATE_CHECK.seconds) return;
    done = true;
    if (frames / seconds < FRAME_RATE_CHECK.minFps) onSlow();
  };
}
