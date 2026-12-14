export interface Span {
  top: number;
  height: number;
}

/** Story progress U = section index + fraction of the section the reading line is in. */
export function progressAt(mid: number, secs: Span[]): number {
  for (let i = 0; i < secs.length; i++) {
    const { top, height } = secs[i];
    if (mid < top + height) return i + Math.max(0, Math.min(0.999, (mid - top) / height));
  }
  return secs.length - 0.01;
}
