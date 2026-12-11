import { progressAt } from './scroll';

describe('progressAt', () => {
  const secs = [
    { top: 0, height: 1000 },
    { top: 1000, height: 500 },
    { top: 1500, height: 2000 },
  ];

  it('returns section index plus fraction of the reading line', () => {
    expect(progressAt(0, secs)).toBe(0);
    expect(progressAt(500, secs)).toBe(0.5);
    expect(progressAt(1250, secs)).toBe(1.5);
    expect(progressAt(2500, secs)).toBe(2.5);
  });

  it('clamps past the last section', () => {
    expect(progressAt(99999, secs)).toBe(secs.length - 0.01);
  });
});
