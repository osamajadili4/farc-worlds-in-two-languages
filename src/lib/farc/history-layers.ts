/**
 * Lets the phone's back button (or the browser's) close a window instead of leaving the page.
 * Each open window pushes one history entry that carries its depth, so with a lightbox on top of
 * the project window one press of back closes only the lightbox.
 * These entries are ours alone: a capturing popstate listener, installed before the router creates
 * its own, keeps the router from seeing them. Otherwise it treats every pop as a page change and
 * replays the page transition.
 */
export type HistoryLayer = { depth: number; close: () => void };

export const historyLayers = new Set<HistoryLayer>();
let historyDepth = 0;
let installed = false;

export const depthOf = () => (window.history.state as { pjDepth?: number } | null)?.pjDepth ?? 0;

export const setHistoryDepth = (depth: number) => {
  historyDepth = depth;
};

function guardPop(event: PopStateEvent) {
  const now = depthOf();
  const touchesOurs = historyDepth > 0 || now > 0;
  historyDepth = now;
  if (touchesOurs) event.stopImmediatePropagation();
  [...historyLayers].filter((layer) => now < layer.depth).forEach((layer) => layer.close());
}

/** Must run before the router creates its history, so this listener is the first one on window. */
export function installPopGuard() {
  if (installed || typeof window === "undefined") return;
  installed = true;
  window.addEventListener("popstate", guardPop, true);
}
