import type { ClientModule } from "@docusaurus/types";

declare global {
  interface Window {
    __anchorScrollReaderInput?: boolean;
  }
}

export const READER_INPUT_FLAG = "__anchorScrollReaderInput";

// Keeps a linked heading in view while lazy screenshots and the mobile TOC grow above it.
const MAX_PIN_MS = 10_000;

let unpin: (() => void) | undefined;

function findHashTarget(hash: string) {
  let id = hash.slice(1);
  try {
    id = decodeURIComponent(id);
  } catch {
    // A malformed escape such as "#100%" must not crash the page: look up the raw id.
  }
  return id ? document.getElementById(id) : null;
}

function restoresScroll() {
  const [navigation] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
  return navigation?.type === "reload" || navigation?.type === "back_forward";
}

function pinHashTarget(hash: string) {
  unpin?.();

  const target = findHashTarget(hash);
  if (!target) return;

  // Browser scroll anchoring would fight the pin and look like the reader scrolling.
  const root = document.documentElement;
  const overflowAnchor = root.style.overflowAnchor;
  root.style.overflowAnchor = "none";

  const restingTop = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
  let pinnedY = 0;
  const pin = () => {
    target.scrollIntoView({ behavior: "instant" });
    pinnedY = window.scrollY;
  };
  const onScroll = () => {
    const y = window.scrollY;
    // Not the reader: a page shrinking at its end pulls the scroll back, and the browser's own
    // fragment scroll moves down towards the heading without passing it.
    const clampedAtEnd = y < pinnedY && y >= root.scrollHeight - window.innerHeight - 1;
    const towardsTarget = y > pinnedY && target.getBoundingClientRect().top >= restingTop - 1;
    if (Math.abs(y - pinnedY) <= 1 || clampedAtEnd || towardsTarget) pinnedY = y;
    else unpin?.();
  };

  pin();
  const observer = new ResizeObserver(pin);
  observer.observe(document.getElementById("__docusaurus") ?? document.body);
  window.addEventListener("scroll", onScroll, { passive: true });
  const timer = window.setTimeout(() => unpin?.(), MAX_PIN_MS);

  unpin = () => {
    observer.disconnect();
    window.removeEventListener("scroll", onScroll);
    window.clearTimeout(timer);
    root.style.overflowAnchor = overflowAnchor;
    unpin = undefined;
  };
}

const anchorScroll: ClientModule = {
  onRouteDidUpdate({ location, previousLocation }) {
    // On a full page load, leave the page where the browser restored it or the reader moved it.
    if (!previousLocation && (window[READER_INPUT_FLAG] || restoresScroll())) return;
    pinHashTarget(location.hash);
  },
};

export default anchorScroll;
