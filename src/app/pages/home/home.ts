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
import { kindLabel, languages, profile, projects, revisions, skills, softSkills } from '../../data/portfolio.data';
import { Darkroom, Story, createDarkroom } from './darkroom';
import { progressAt } from './scroll';

const CHAPTERS = ['Cuarto oscuro', 'Proceso', 'Habilidades', 'Sala', 'Contacto'];

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  host: {
    '(window:scroll)': 'readScroll()',
    '(window:resize)': 'readScroll()',
    '(window:keydown)': 'onKey($event)',
  },
})
export class Home {
  protected readonly profile = profile;
  protected readonly projects = projects;
  protected readonly revisions = revisions;
  protected readonly kindLabel = kindLabel;
  protected readonly skills = skills;
  protected readonly softSkills = softSkills;
  protected readonly languages = languages;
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
    cur: 0,
    dark: this.dark(),
    flat: false,
    reduce: matchMedia('(prefers-reduced-motion: reduce)').matches,
  };
  private room: Darkroom | null = null;
  private swipeX = 0;
  private swipeY = 0;
  private swipedAt = 0;
  private settleTimer = 0;

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      this.readScroll();
      // Canvas textures print text once, so every face they use must be loaded first.
      const faces = ["300 150px 'Bricolage Grotesque'", "500 40px 'Bricolage Grotesque'", "22px 'Chivo Mono'", "20px 'Hanken Grotesk'"];
      Promise.all(faces.map((f) => document.fonts.load(f))).catch(() => {}).then(() => {
        if (destroyRef.destroyed) return;
        this.room = createDarkroom(this.canvas().nativeElement, this.story, revisions, projects, {
          // A swipe ends in a click too; only a still tap picks a work.
          pick: (i) => performance.now() - this.swipedAt > 400 && this.select(i),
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
      clearTimeout(this.settleTimer);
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
    clearTimeout(this.settleTimer);
    this.settleTimer = setTimeout(() => this.settle(), 180);
  }

  /** Scrolling stopped with the gallery half on screen: glide it into place, whole. */
  private settle() {
    if (this.story.flat) return;
    const t = document.getElementById('ch-3')!.getBoundingClientRect().top;
    if (Math.abs(t) > 4 && t > -innerHeight * 0.35 && t < innerHeight * 0.65) this.go(3);
  }

  protected go(i: number) {
    const s = document.getElementById(`ch-${i}`)!;
    // The gallery is a stop: land with the whole room in view. Other chapters land a bit in.
    const y = i === 3 ? s.offsetTop : s.offsetTop + s.offsetHeight * (i === 0 ? 0 : 0.12) - innerHeight * 0.6;
    scrollTo({ top: Math.max(0, y), behavior: this.story.reduce ? 'auto' : 'smooth' });
  }

  /** Stand at work i: the camera walks the corridor to it and turns to face it. */
  protected select(i: number) {
    const k = Math.max(0, Math.min(projects.length - 1, i));
    this.story.cur = k;
    this.cur.set(k);
    if (this.chapter() !== 3) this.go(3);
  }

  protected onKey(e: KeyboardEvent) {
    if (this.chapter() !== 3 || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.target instanceof Element && e.target.closest('input, textarea, [contenteditable]')) return;
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    this.select(this.cur() + step);
  }

  protected swipeStart(e: PointerEvent) {
    this.swipeX = e.clientX;
    this.swipeY = e.clientY;
  }

  protected swipeEnd(e: PointerEvent) {
    const dx = e.clientX - this.swipeX, dy = e.clientY - this.swipeY;
    if (this.chapter() !== 3 || Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    this.swipedAt = performance.now();
    this.select(this.cur() + (dx < 0 ? 1 : -1));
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
