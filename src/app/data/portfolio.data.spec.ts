import { content, kindLabel, projects, revisions, skills } from './portfolio.data';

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

describe('english content', () => {
  it('translates every entry and keeps links and media from the spanish one', () => {
    const { es, en } = content;
    expect(en.projects.length).toBe(es.projects.length);
    expect(en.revisions.length).toBe(es.revisions.length);
    en.projects.forEach((p, i) => {
      const o = es.projects[i];
      expect([p.github, p.demo, p.shot, p.video]).toEqual([o.github, o.demo, o.shot, o.video]);
      expect(p.repos?.map((r) => r.url)).toEqual(o.repos?.map((r) => r.url));
      expect(p.short.length).toBeLessThanOrEqual(20);
    });
    expect(en.revisions.map((r) => r.period)).toEqual(es.revisions.map((r) => r.period));
    expect(en.skills.map((s) => s.group)).toEqual(['Backend', 'Frontend', 'Languages', 'Data & messaging', 'Security & resilience', 'Tools']);
  });
});
