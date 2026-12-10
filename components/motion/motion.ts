// Scroll entrances and count-ups, driven by the data attributes that server components render (see
// styles/motion.css). Plain DOM code, started once by <MotionObserver>.

const DEFAULT_STEP_MS = 70; // between elements that enter together
const MAX_STAGGERED = 10; // later elements in a batch share the last delay
const ENTRANCE_MS = 1400; // longest transition, after which the element gets its own CSS back
const COUNT_MS = 1400;
const SWEEP_AFTER_SCROLL_MS = 160;
const FOLD = 0.94; // elements starting below this share of the viewport wait for their entrance

const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Counts a [data-count] number up from 0 to its value; the server-rendered text is the final value. */
function countUp(el: HTMLElement) {
  const to = Number(el.dataset.count);
  const suffix = el.dataset.suffix ?? "";
  if (!Number.isFinite(to)) return;
  const start = performance.now();
  const step = (now: number) => {
    const k = Math.min((now - start) / COUNT_MS, 1);
    el.textContent = `${Math.round(to * (1 - Math.pow(1 - k, 3))).toLocaleString("en-US")}${suffix}`;
    if (k < 1) requestAnimationFrame(step);
  };
  el.textContent = `0${suffix}`;
  requestAnimationFrame(step);
}

export function startMotion(): () => void {
  if (reducedMotion()) return () => {};

  const pending = new Set<HTMLElement>();
  const timers = new Set<number>();
  const later = (fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timers.delete(id);
      fn();
    }, ms);
    timers.add(id);
  };

  const finish = (el: HTMLElement) => {
    delete el.dataset.motion;
    el.style.removeProperty("--stagger");
  };

  const reveal = (el: HTMLElement, stagger: number) => {
    io.unobserve(el);
    pending.delete(el);
    el.style.setProperty("--stagger", `${stagger}ms`);
    el.dataset.motion = "in";
    el.querySelectorAll<HTMLElement>("[data-count]").forEach(countUp);
    const delay = parseFloat(getComputedStyle(el).getPropertyValue("--delay")) || 0;
    later(() => finish(el), delay + stagger + ENTRANCE_MS);
  };

  // Things that enter together are staggered top to bottom, left to right.
  const enter = (els: HTMLElement[]) => {
    els
      .sort((a, b) => {
        const ra = a.getBoundingClientRect();
        const rb = b.getBoundingClientRect();
        return ra.top - rb.top || ra.left - rb.left;
      })
      .forEach((el, k) => reveal(el, Math.min(k, MAX_STAGGERED) * Number(el.dataset.step || DEFAULT_STEP_MS)));
  };

  const io = new IntersectionObserver(
    (entries) => enter(entries.filter((e) => e.isIntersecting).map((e) => e.target as HTMLElement)),
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
  );

  // Hide only what starts below the fold: it was never seen, so nothing flashes, and the page reads fine without JS.
  for (const el of document.querySelectorAll<HTMLElement>("[data-anim]")) {
    if (el.getBoundingClientRect().top < innerHeight * FOLD) continue;
    el.dataset.motion = "waiting";
    pending.add(el);
    io.observe(el);
  }

  // Numbers in the load sequence count up while they fade in (if hydration came before they appeared).
  for (const el of document.querySelectorAll<HTMLElement>("[data-count]")) {
    if (el.closest("[data-motion]")) continue; // counted when its block enters
    const host = el.closest<HTMLElement>("[data-intro]");
    if (host && parseFloat(getComputedStyle(host).opacity) < 0.5) countUp(el);
  }

  // After a scroll settles: anything jumped over (a nav link, find-in-page) is shown at once, with no entrance nobody
  // would see; anything on screen the observer missed (the footer at the bottom of the page) enters now.
  let sweepTimer = 0;
  const sweep = () => {
    const missed: HTMLElement[] = [];
    for (const el of pending) {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0) {
        io.unobserve(el);
        pending.delete(el);
        finish(el);
      } else if (r.top < innerHeight) missed.push(el);
    }
    enter(missed);
  };
  const onScroll = () => {
    clearTimeout(sweepTimer);
    sweepTimer = window.setTimeout(sweep, SWEEP_AFTER_SCROLL_MS);
  };
  addEventListener("scroll", onScroll, { passive: true });

  return () => {
    io.disconnect();
    removeEventListener("scroll", onScroll);
    clearTimeout(sweepTimer);
    timers.forEach(clearTimeout);
  };
}
