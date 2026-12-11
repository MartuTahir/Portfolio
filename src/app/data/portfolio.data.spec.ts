import { kindLabel, projects, revisions, skills } from './portfolio.data';

describe('portfolio data', () => {
  it('has five development stages, one print each on the drying line', () => {
    expect(revisions.length).toBe(5);
  });

  it('labels every project kind and gives every work a short strip name', () => {
    expect(projects.every((p) => kindLabel[p.category] && p.short.length <= 20)).toBe(true);
  });

  it('only links to absolute https urls', () => {
    const links = projects.flatMap((p) => [p.github, p.demo, ...(p.repos ?? []).map((r) => r.url)].filter(Boolean)) as string[];
    expect(links.every((l) => l.startsWith('https://'))).toBe(true);
  });

  it('lists the six technical skill groups from the CV', () => {
    expect(skills.map((s) => s.group)).toEqual([
      'Backend', 'Frontend', 'Lenguajes', 'Datos y mensajería', 'Seguridad y resiliencia', 'Herramientas',
    ]);
  });
});
