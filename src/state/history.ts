export interface HistoryState<T> {
  past: T[];
  present: T;
  future: T[];
}

export function createHistory<T>(initial: T): HistoryState<T> {
  return { past: [], present: initial, future: [] };
}

export function pushHistory<T>(
  h: HistoryState<T>,
  nextPresent: T,
  maxDepth = 50,
): HistoryState<T> {
  const past = [...h.past, h.present];
  if (past.length > maxDepth) past.shift();
  return { past, present: nextPresent, future: [] };
}

export function undo<T>(h: HistoryState<T>): HistoryState<T> {
  if (h.past.length === 0) return h;
  const previous = h.past[h.past.length - 1];
  return {
    past: h.past.slice(0, -1),
    present: previous,
    future: [h.present, ...h.future],
  };
}

export function redo<T>(h: HistoryState<T>): HistoryState<T> {
  if (h.future.length === 0) return h;
  const [next, ...remaining] = h.future;
  return {
    past: [...h.past, h.present],
    present: next,
    future: remaining,
  };
}
