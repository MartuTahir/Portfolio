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
import { Lang, ui } from '../../data/i18n';
import { content, kindLabel } from '../../data/portfolio.data';
import { Darkroom, Story, createDarkroom } from './darkroom';
import { progressAt } from './scroll';

const CHAPTERS = 5;

function startLang(): Lang {
  try {
    const saved = localStorage.getItem('lang');
    if (saved === 'es' || saved === 'en') return saved;
  } catch {}
  return navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en';
}

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  host: {
    '(window:scroll)': 'readScroll()',
    '(window:resize)': 'readScroll()',
    '(window:keydown)': 'onKey($event)',
    '(window:pointerdown)': 'closeMenu($event)',
  },
})
export class Home {
  protected readonly kindLabel = kindLabel;
  protected readonly lang = signal(startLang());
  /** Content and interface copy in the current language. */
  protected readonly c = computed(() => content[this.lang()]);
  protected readonly t = computed(() => ui[this.lang()]);
  protected readonly menuOpen = signal(false);
  protected readonly nn = (k: number) => String(k + 1).padStart(2, '0');

  protected readonly chapter = signal(0);
  protected readonly cur = signal(0);
  /** The first-screen scroll cue leaves for good once the visitor scrolls. */
  protected readonly scrolled = signal(false);
  protected readonly flat = signal(false);
  protected readonly dark = signal(document.documentElement.dataset['theme'] !== 'light');
  protected readonly lit = signal(content.es.revisions.map(() => false));
  protected readonly work = computed(() => this.c().projects[this.cur()]);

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
  private wheelAt = 0;
  private stepAt = 0;
  private wheelAcc = 0;

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      this.readScroll();
      // Canvas textures print text once, so every face they use must be loaded first.
      const faces = ["300 150px 'Bricolage Grotesque'", "500 40px 'Bricolage Grotesque'", "22px 'Chivo Mono'", "20px 'Hanken Grotesk'"];
      Promise.all(faces.map((f) => document.fonts.load(f))).catch(() => {}).then(() => {
        if (!destroyRef.destroyed) this.build();
      });
    });
    this.applyLang();
    // Window wheel listeners are passive by default; the gallery must be able to hold the page.
    const onWheel = (e: WheelEvent) => this.onWheel(e);
    addEventListener('wheel', onWheel, { passive: false });
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const onMotion = () => (this.story.reduce = motion.matches);
    motion.addEventListener('change', onMotion);
    destroyRef.onDestroy(() => {
      clearTimeout(this.settleTimer);
      removeEventListener('wheel', onWheel);
      motion.removeEventListener('change', onMotion);
      this.room?.destroy();
    });
  }

  /** (Re)build the 3D room: its printed texts are baked into textures in the current language. */
  private build() {
    this.room?.destroy();
    const { revisions, projects } = this.c();
    this.room = createDarkroom(this.canvas().nativeElement, this.story, revisions, projects, {
      // A swipe ends in a click too; only a still tap picks a work.
      pick: (i) => performance.now() - this.swipedAt > 400 && this.select(i),
      lit: (i, on) => this.lit.update((l) => l.map((v, k) => (k === i ? on : v))),
    }, this.t());
    if (!this.room) return this.setFlat(true);
    this.room.setLabels(this.labels().map((l) => l.nativeElement));
  }

  protected setLang(l: Lang) {
    if (l === this.lang()) return;
    this.lang.set(l);
    try {
      localStorage.setItem('lang', l);
    } catch {}
    this.applyLang();
    if (this.room) this.build();
  }

  private applyLang() {
    document.documentElement.lang = this.lang();
    document.title = this.t().title;
  }

  /** Phone chapter menu: closes on a tap outside the header. */
  protected closeMenu(e: Event) {
    if (this.menuOpen() && !(e.target instanceof Element && e.target.closest('.bar'))) this.menuOpen.set(false);
  }

  protected readScroll() {
    const secs = Array.from({ length: CHAPTERS }, (_, i) => {
      const s = document.getElementById(`ch-${i}`)!;
      return { top: s.offsetTop, height: s.offsetHeight };
    });
    if (scrollY > 40) this.scrolled.set(true);
    this.story.u = progressAt(scrollY + innerHeight * 0.6, secs);
    this.chapter.set(Math.min(CHAPTERS - 1, Math.floor(this.story.u)));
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
    this.menuOpen.set(false);
    const s = document.getElementById(`ch-${i}`)!;
    // The gallery is a stop: land with the whole room in view. Other chapters land a bit in.
    const y = i === 3 ? s.offsetTop : s.offsetTop + s.offsetHeight * (i === 0 ? 0 : 0.12) - innerHeight * 0.6;
    scrollTo({ top: Math.max(0, y), behavior: this.story.reduce ? 'auto' : 'smooth' });
  }

  /** Stand at work i: the camera walks the corridor to it and turns to face it. */
  protected select(i: number) {
    const k = Math.max(0, Math.min(this.c().projects.length - 1, i));
    this.story.cur = k;
    this.cur.set(k);
    if (this.chapter() !== 3) this.go(3);
  }

  protected onKey(e: KeyboardEvent) {
    if (e.key === 'Escape' && this.menuOpen()) return this.menuOpen.set(false);
    if (this.chapter() !== 3 || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.target instanceof Element && e.target.closest('input, textarea, [contenteditable]')) return;
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    this.select(this.cur() + step);
  }

  /**
   * In the gallery the wheel steps one work at a time, like the arrow keys.
   * Heading into it glides it into place; past the first or last work the page scrolls on.
   */
  private onWheel(e: WheelEvent) {
    // Firefox can report lines instead of pixels.
    const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
    if (this.story.flat || e.ctrlKey || !dy) return;
    const dir = Math.sign(dy);
    const panel = e.target instanceof Element ? e.target.closest<HTMLElement>('.panel') : null;
    // A placard that scrolls keeps the wheel until it reaches its end.
    if (panel && (dir > 0 ? panel.scrollTop + panel.clientHeight < panel.scrollHeight - 1 : panel.scrollTop > 0)) return;
    const t = document.getElementById('ch-3')!.getBoundingClientRect().top;
    if (t < -innerHeight * 0.35 || t > innerHeight * 0.65) return;
    const now = performance.now();
    // A pause starts a new gesture; inside one, steps are spaced so trackpad inertia doesn't skip works.
    if (now - this.wheelAt > 250) this.wheelAcc = 0;
    this.wheelAt = now;
    const ready = now - this.stepAt > 800;
    if (Math.abs(t) > 4) {
      if ((dir > 0) !== (t > 0)) return; // leaving the gallery
      e.preventDefault();
      if (ready) {
        this.stepAt = now;
        this.go(3);
      }
      return;
    }
    const next = this.cur() + dir;
    if (next < 0 || next >= this.c().projects.length) {
      if (!ready) e.preventDefault(); // don't let a step's inertia carry the page out
      return;
    }
    // Hold the page even for tiny trackpad deltas: letting them through nudges the gallery out of place.
    e.preventDefault();
    this.wheelAcc += dy;
    if (ready && Math.abs(this.wheelAcc) >= 40) {
      this.stepAt = now;
      this.select(this.cur() + Math.sign(this.wheelAcc));
      this.wheelAcc = 0;
    }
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
