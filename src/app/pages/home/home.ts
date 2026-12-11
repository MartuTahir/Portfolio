import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';
import { kindLabel, profile, projects, revisions } from '../../data/portfolio.data';
import { Darkroom, Story, createDarkroom, fractionOf } from './darkroom';
import { progressAt } from './scroll';

const CHAPTERS = ['Cuarto oscuro', 'Proceso', 'Sobre mí', 'Sala', 'Contacto'];

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  host: { '(window:scroll)': 'readScroll()', '(window:resize)': 'readScroll()' },
})
export class Home {
  protected readonly profile = profile;
  protected readonly projects = projects;
  protected readonly revisions = revisions;
  protected readonly kindLabel = kindLabel;
  protected readonly chapters = CHAPTERS;
  protected readonly nn = (k: number) => String(k + 1).padStart(2, '0');

  protected readonly chapter = signal(0);
  protected readonly cur = signal(0);
  protected readonly flat = signal(false);
  protected readonly dark = signal(document.documentElement.dataset['theme'] !== 'light');
  protected readonly webgl = signal(true);
  protected readonly lit = signal(revisions.map(() => false));
  protected readonly work = computed(() => projects[this.cur()]);

  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('stage');
  private readonly labels = viewChildren<ElementRef<HTMLElement>>('label');
  private readonly story: Story = {
    u: 0,
    sel: -1,
    cur: 0,
    dark: this.dark(),
    flat: false,
    reduce: matchMedia('(prefers-reduced-motion: reduce)').matches,
  };
  private room: Darkroom | null = null;

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      this.readScroll();
      // Canvas textures print text once, so every face they use must be loaded first.
      const faces = ["300 150px 'Bricolage Grotesque'", "500 40px 'Bricolage Grotesque'", "22px 'Chivo Mono'", "20px 'Hanken Grotesk'"];
      Promise.all(faces.map((f) => document.fonts.load(f))).catch(() => {}).then(() => {
        if (destroyRef.destroyed) return;
        this.room = createDarkroom(this.canvas().nativeElement, this.story, revisions, projects, {
          cur: (i, sel) => {
            this.story.cur = i;
            this.story.sel = sel;
            this.cur.set(i);
          },
          pick: (i) => this.select(i),
          lit: (i, on) => this.lit.update((l) => l.map((v, k) => (k === i ? on : v))),
        });
        if (!this.room) {
          this.webgl.set(false);
          this.setFlat(true);
          return;
        }
        this.room.setLabels(this.labels().map((l) => l.nativeElement));
      });
    });
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const onMotion = () => (this.story.reduce = motion.matches);
    motion.addEventListener('change', onMotion);
    destroyRef.onDestroy(() => {
      motion.removeEventListener('change', onMotion);
      this.room?.destroy();
    });
  }

  protected readScroll() {
    const secs = CHAPTERS.map((_, i) => {
      const s = document.getElementById(`ch-${i}`)!;
      return { top: s.offsetTop, height: s.offsetHeight };
    });
    this.story.u = progressAt(scrollY + innerHeight * 0.6, secs);
    this.chapter.set(Math.min(CHAPTERS.length - 1, Math.floor(this.story.u)));
  }

  protected go(i: number, f = i === 0 ? 0 : i === 3 ? 0.02 : 0.12) {
    const s = document.getElementById(`ch-${i}`)!;
    const y = s.offsetTop + s.offsetHeight * f - innerHeight * 0.6;
    scrollTo({ top: Math.max(0, y), behavior: this.story.reduce ? 'auto' : 'smooth' });
  }

  protected select(i: number) {
    this.story.sel = i;
    this.story.cur = i;
    this.cur.set(i);
    this.room?.walkTo(i);
    this.go(3, fractionOf(i));
  }

  protected toggleTheme() {
    const dark = !this.dark();
    document.documentElement.dataset['theme'] = dark ? 'dark' : 'light';
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light');
    } catch {}
    this.dark.set(dark);
    this.story.dark = dark;
    this.room?.setTheme(dark);
  }

  protected setFlat(on: boolean) {
    this.flat.set(on);
    this.story.flat = on;
    document.body.classList.toggle('flat', on);
  }
}
