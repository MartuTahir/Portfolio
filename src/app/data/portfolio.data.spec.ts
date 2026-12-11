import { kindLabel, projects, revisions } from './portfolio.data';

describe('portfolio data', () => {
  it('has the five development stages and eight works the gallery is built for', () => {
    expect(revisions.length).toBe(5);
    expect(projects.length).toBe(8);
  });

  it('labels every project kind for the placard', () => {
    expect(projects.map((p) => kindLabel[p.category]).every(Boolean)).toBe(true);
  });

  it('links every work to its repository', () => {
    expect(projects.every((p) => p.github.startsWith('https://'))).toBe(true);
  });
});
