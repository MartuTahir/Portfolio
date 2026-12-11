import { galleryEnd, ZW } from './darkroom';

describe('gallery layout', () => {
  it('puts the end wall after the last work for any number of works', () => {
    for (const n of [8, 10, 12]) expect(galleryEnd(n)).toBeLessThan(ZW(n - 1) - 10);
  });

  it('keeps the original 8-work layout', () => {
    expect(galleryEnd(8)).toBe(-120);
  });
});
