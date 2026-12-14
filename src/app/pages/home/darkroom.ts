import * as THREE from 'three';
import { Project, Revision } from '../../data/portfolio.data';
import type { Ui } from '../../data/i18n';

// The scene was tuned on three r128 (legacy lights, no colour management).
// Turning management off and scaling lights keeps that exact look on current three.
THREE.ColorManagement.enabled = false;
const LEGACY = Math.PI;
// r128 punctual lights faded linearly to their range; a physical decay of 0.3 follows that
// curve closely over these distances. Intensities are matched at a reference distance.
const DECAY = 0.3;
const punctual = (i: number, ref: number, range: number) =>
  (i * LEGACY * (1 - ref / range) * ref ** DECAY) / (1 - (ref / range) ** 4) ** 2;

/** Live story state, written by the page and read every frame. */
export interface Story {
  u: number;
  /** The work the visitor is standing at in the gallery. */
  cur: number;
  dark: boolean;
  flat: boolean;
  reduce: boolean;
}

export interface DarkroomHooks {
  /** A work was clicked in the 3D view. */
  pick(i: number): void;
  /** A career print finished or reversed developing. */
  lit(i: number, on: boolean): void;
}

export interface Darkroom {
  setTheme(dark: boolean): void;
  setLabels(els: HTMLElement[]): void;
  destroy(): void;
}

const H = Math.PI / 2;
const FD = "'Bricolage Grotesque',sans-serif";
const FM = "'Chivo Mono',monospace";
const FB = "'Hanken Grotesk',sans-serif";
const nn = (k: number) => String(k + 1).padStart(2, '0');

// Layout of the world. Darkroom: x ±9, z 8..-34. Gallery: x ±6, z -34 to its end wall (length grows with the works).
export const ZS = (k: number) => -7 - k * 4.8;
export const ZW = (k: number) => -44 - k * 9;
const left = (k: number) => k % 2 === 0;
const WX = (k: number) => (left(k) ? -5.94 : 5.94);
export const W0 = -38;
/** Where the gallery's end wall stands for n works. */
export const galleryEnd = (n: number) => ZW(n - 1) - 13;

export function createDarkroom(
  canvas: HTMLCanvasElement,
  story: Story,
  revisions: Revision[],
  projects: Project[],
  hooks: DarkroomHooks,
  words: Ui,
): Darkroom | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  } catch {
    return null;
  }
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  const scene = new THREE.Scene();
  const fog = new THREE.Fog(0x0b0b0d, 18, 80);
  scene.fog = fog;
  const cam = new THREE.PerspectiveCamera(50, 1, 0.1, 300);
  const aniso = renderer.capabilities.getMaxAnisotropy();
  const textures: THREE.Texture[] = [];
  const tex = (w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void) => {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    draw(c.getContext('2d')!, w, h);
    const t = new THREE.CanvasTexture(c);
    t.anisotropy = aniso;
    textures.push(t);
    return t;
  };
  const fit = (g: CanvasRenderingContext2D, txt: string, max: number, size: number, weight: number, fam: string) => {
    let s = size;
    do {
      g.font = `${weight} ${s}px ${fam}`;
      s -= 2;
    } while (g.measureText(txt).width > max && s > 10);
  };

  /* materials */
  const std = (p: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial(p);
  const roomWall = std({ color: 0x1a1819, roughness: 0.95 });
  const galWall = std({ color: 0x161618, roughness: 0.92 });
  const floorTex = tex(256, 256, (g) => {
    g.fillStyle = '#fff';
    g.fillRect(0, 0, 256, 256);
    g.fillStyle = '#d4d4d4';
    g.fillRect(0, 0, 256, 2);
    g.fillRect(0, 128, 256, 2);
    g.fillRect(96, 0, 2, 128);
    g.fillRect(200, 128, 2, 128);
  });
  floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping;
  floorTex.repeat.set(4, 14);
  const floorMat = std({ color: 0x121214, roughness: 0.5, metalness: 0.1, map: floorTex });
  const ceilMat = std({ color: 0x0d0d0f, roughness: 1 });
  const tableMat = std({ color: 0x26262a, roughness: 0.7 });
  const trayMat = std({ color: 0xe2e2e2, roughness: 0.45 });
  const liquidMat = std({ color: 0x2a2420, roughness: 0.05, metalness: 0.5, transparent: true, opacity: 0.45, depthWrite: false });
  const frameMat = std({ color: 0x1f1f23, roughness: 0.45, metalness: 0.2 });
  const matMat = std({ color: 0xededee, roughness: 0.9 });
  const paperMat = std({ color: 0xf4f2ee, roughness: 0.85, side: THREE.DoubleSide });
  const metalMat = std({ color: 0x3a3a40, roughness: 0.4, metalness: 0.7 });
  const pinMat = std({ color: 0x8a6a4c, roughness: 0.8 });
  const safeMat = new THREE.MeshBasicMaterial({ color: 0xff4d2e });
  const plane = (w: number, h: number, mat: THREE.Material, x: number, y: number, z: number, ry = 0, rx = 0, parent: THREE.Object3D = scene) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, 0);
    parent.add(m);
    return m;
  };
  const box = (w: number, h: number, d: number, mat: THREE.Material, x: number, y: number, z: number, parent: THREE.Object3D = scene) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  };

  /* darkroom */
  plane(18, 42, floorMat, 0, 0, -13, 0, -H);
  plane(18, 42, ceilMat, 0, 9, -13, 0, H);
  plane(42, 9, roomWall, -9, 4.5, -13, H);
  plane(42, 9, roomWall, 9, 4.5, -13, -H);
  plane(18, 9, roomWall, 0, 4.5, 8, Math.PI);
  plane(7, 9, roomWall, -5.5, 4.5, -34);
  plane(7, 9, roomWall, 5.5, 4.5, -34);
  plane(4, 3, roomWall, 0, 7.5, -34);
  /* gallery: as long as the works need */
  const WE = galleryEnd(projects.length);
  const GL = -34 - WE, GZ = (-34 + WE) / 2;
  plane(12, GL, floorMat, 0, 0, GZ, 0, -H);
  plane(12, GL, ceilMat, 0, 8, GZ, 0, H);
  plane(GL, 8, galWall, -6, 4, GZ, H);
  plane(GL, 8, galWall, 6, 4, GZ, -H);
  plane(12, 8, galWall, 0, 4, WE);

  /* safelights */
  const glowTex = tex(128, 128, (g) => {
    const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    r.addColorStop(0, 'rgba(255,255,255,.9)');
    r.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = r;
    g.fillRect(0, 0, 128, 128);
  });
  const glows: THREE.SpriteMaterial[] = [];
  const safelight = (x: number, y: number, z: number, ry: number) => {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = ry;
    box(1.1, 0.7, 0.35, metalMat, 0, 0, 0, g);
    plane(0.9, 0.5, safeMat, 0, 0, 0.18, 0, 0, g);
    const sm = new THREE.SpriteMaterial({ map: glowTex, color: 0xff4d2e, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending });
    const s = new THREE.Sprite(sm);
    s.scale.set(3.2, 2.2, 1);
    s.position.z = 0.3;
    g.add(s);
    glows.push(sm);
    scene.add(g);
  };
  safelight(-8.8, 6.2, 0, H);
  safelight(8.8, 7.6, -17, -H);
  const safe1 = new THREE.PointLight(0xff3a1c, 0, 40, DECAY);
  safe1.position.set(-7.4, 6, 0);
  const safe2 = new THREE.PointLight(0xff3a1c, 0, 34, DECAY);
  safe2.position.set(7.4, 7.3, -17);
  const amb = new THREE.AmbientLight(0xfff0e6, 0);
  const hemi = new THREE.HemisphereLight(0x8a6a62, 0x1a1212, 0);
  scene.add(safe1, safe2, amb, hemi);

  /* table with three trays; the test strip develops in the middle one */
  box(8.4, 0.12, 2.6, tableMat, -1.4, 0.95, 0);
  for (const [x, z] of [[-5.4, -1.1], [2.6, -1.1], [-5.4, 1.1], [2.6, 1.1]]) box(0.12, 0.9, 0.12, tableMat, x, 0.45, z);
  box(8.2, 0.06, 2.4, tableMat, -1.4, 0.3, 0);
  for (const x of [-3.9, -1.4, 1.1]) {
    box(2.3, 0.04, 1.8, trayMat, x, 1.03, 0);
    box(2.3, 0.16, 0.05, trayMat, x, 1.09, 0.88);
    box(2.3, 0.16, 0.05, trayMat, x, 1.09, -0.88);
    box(0.05, 0.16, 1.8, trayMat, x - 1.13, 1.09, 0);
    box(0.05, 0.16, 1.8, trayMat, x + 1.13, 1.09, 0);
    plane(2.2, 1.7, liquidMat, x, 1.14, 0, 0, -H);
  }
  const STRIP_T = ['#1c1c1f', '#2e2e33', '#4a4a50', '#8e8e95', '#e4e4e6'];
  const stripTex = tex(1100, 550, (g, w, h) => {
    g.fillStyle = '#f4f2ee';
    g.fillRect(0, 0, w, h);
    const bw = (w - 40) / 5;
    STRIP_T.forEach((c, k) => {
      g.fillStyle = c;
      g.fillRect(20 + k * bw, 20, bw, h - 40);
      g.fillStyle = k < 3 ? '#f5f5f4' : '#0b0b0d';
      g.font = `30px ${FM}`;
      g.fillText(`${(k + 1) * 4}s`, 36 + k * bw, 70);
      const nm = projects[k].short;
      fit(g, nm, bw - 32, 48, 500, FD);
      g.fillText(nm, 36 + k * bw, h - 44);
    });
  });
  plane(2.1, 1.05, paperMat, -1.4, 1.075, 0, 0, -H).rotation.z = 0.06;
  const stripMat = std({ map: stripTex, transparent: true, opacity: 0, roughness: 0.8 });
  plane(2.1, 1.05, stripMat, -1.4, 1.08, 0, 0, -H).rotation.z = 0.06;
  plane(1.6, 1.1, paperMat, -3.9, 1.075, 0.05, 0, -H).rotation.z = -0.1;
  const tag = (txt: string, x: number) => {
    const t = tex(360, 80, (g, w, h) => {
      g.fillStyle = '#ededee';
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#111113';
      g.font = `30px ${FM}`;
      g.fillText(txt, 18, 52);
    });
    plane(0.9, 0.2, std({ map: t, roughness: 0.9 }), x, 1.015, 1.12, 0, -H);
  };
  tag(words.developer, -3.9);
  tag(words.stop, -1.4);
  tag(words.fixer, 1.1);

  /* drying line along the right wall: one print per career stage */
  const R_T = ['#e4e4e6', '#c4c4c9', '#8e8e95', '#55555c', '#1c1c1f'];
  const TILT = [0.02, -0.015, 0.012, -0.02, 0];
  const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 26, 6), metalMat);
  wire.rotation.x = H;
  wire.position.set(6.75, 6.4, -16.5);
  scene.add(wire);
  const last = revisions.length - 1;
  const prints = revisions.map((r, k) => {
    const g = new THREE.Group();
    g.position.set(6.75, 4.95, ZS(k));
    g.rotation.y = -H;
    const t = tex(420, 540, (c, w) => {
      c.fillStyle = '#f4f2ee';
      c.fillRect(0, 0, w, 540);
      const x = 24, y = 24, iw = w - 48, ih = 320;
      c.fillStyle = R_T[k];
      c.fillRect(x, y, iw, ih);
      c.globalAlpha = 0.85;
      c.fillStyle = k < 3 ? '#1c1c1f' : '#ededee';
      c.fillRect(x + iw * 0.12, y + ih * 0.22, iw * 0.76, ih * (0.14 + (k % 3) * 0.08));
      c.globalAlpha = 0.55;
      c.fillRect(x + iw * 0.24, y + ih * 0.6, iw * 0.46, ih * (0.1 + ((k + 1) % 3) * 0.06));
      c.globalAlpha = 1;
      c.font = `17px ${FM}`;
      c.fillStyle = k === last ? '#c8321a' : '#55555c';
      c.fillText(r.period.toUpperCase() + (k === last ? ` · ${words.justDeveloped}` : ''), x, y + ih + 40);
      c.fillStyle = '#111113';
      fit(c, r.short, iw, 40, 500, FD);
      c.fillText(r.short, x, y + ih + 88);
      c.fillStyle = '#55555c';
      c.font = `20px ${FB}`;
      c.fillText(r.sub, x, y + ih + 122);
    });
    plane(2.1, 2.7, paperMat, 0, 0, 0, 0, 0, g);
    const img = std({ map: t, transparent: true, opacity: 0, roughness: 0.85 });
    plane(2.1, 2.7, img, 0, 0, 0.004, 0, 0, g);
    box(0.16, 0.36, 0.1, pinMat, 0, 1.38, 0.03, g);
    g.rotation.z = TILT[k];
    scene.add(g);
    return { g, img, on: false };
  });

  /* gallery works: alternate walls, each with its own spotlight */
  const TONES = ['#1c1c1f', '#2e2e33', '#45454b', '#5e5e65', '#8e8e95', '#b4b4ba', '#d6d6da', '#efeff1'];
  const shadowTex = tex(256, 220, (g) => {
    g.shadowColor = 'rgba(0,0,0,.85)';
    g.shadowBlur = 28;
    g.shadowOffsetY = 10;
    g.fillStyle = '#000';
    g.fillRect(36, 30, 184, 150);
  });
  const shadowMat = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.7, depthWrite: false });
  const spotOf = (x: number, z: number, tx: number, ty: number, tz: number) => {
    const s = new THREE.SpotLight(0xffdcc0, 0, 18, 0.5, 0.6, DECAY);
    s.position.set(x, 7.8, z);
    s.target.position.set(tx, ty, tz);
    scene.add(s, s.target);
    box(0.32, 0.22, 0.32, metalMat, x, 7.86, z);
    return s;
  };
  const hitMat = new THREE.MeshBasicMaterial({ visible: false });
  const loader = new THREE.TextureLoader();
  const works = projects.map((p, k) => {
    const g = new THREE.Group();
    g.position.set(WX(k), 3.4, ZW(k));
    g.rotation.y = left(k) ? H : -H;
    plane(3.5, 2.9, shadowMat, 0, -0.15, 0.004, 0, 0, g);
    box(2.8, 2.2, 0.1, frameMat, 0, 0, 0.06, g);
    plane(2.44, 1.84, matMat, 0, 0, 0.112, 0, 0, g);
    const art = tex(600, 400, (c, w, h) => {
      c.fillStyle = TONES[k % TONES.length];
      c.fillRect(0, 0, w, h);
      c.fillStyle = k % TONES.length < 4 ? '#ededee' : '#1c1c1f';
      c.globalAlpha = 0.85;
      c.fillRect(w * 0.12, h * 0.22, w * 0.76, h * (0.14 + (k % 3) * 0.08));
      c.globalAlpha = 0.55;
      c.fillRect(w * 0.24, h * 0.58, w * 0.46, h * (0.1 + ((k + 1) % 3) * 0.06));
      c.globalAlpha = 1;
      c.font = `20px ${FM}`;
      c.fillText(`captura · ${nn(k)}`, 18, h - 18);
    });
    const artMat = std({ map: art, roughness: 0.7 });
    const artMesh = plane(1.96, 1.3, artMat, 0, 0.04, 0.114, 0, 0, g);
    // Real captures replace the placeholder print. Panoramic ones fill the mat's width.
    const show = (t: THREE.Texture, w: number, h: number) => {
      artMat.map = t;
      artMat.needsUpdate = true;
      const a = w / h;
      if (a > 1.6) artMesh.scale.set(2.24 / 1.96, 2.24 / a / 1.3, 1);
    };
    if (p.shot) loader.load(p.shot, (t) => {
      textures.push(t);
      if (!(artMat.map instanceof THREE.VideoTexture)) show(t, t.image.width, t.image.height);
    });
    let video: HTMLVideoElement | undefined;
    if (p.video) {
      const v = (video = document.createElement('video'));
      Object.assign(v, { src: p.video, muted: true, loop: true, playsInline: true, preload: 'none' });
      v.addEventListener('playing', () => {
        const t = new THREE.VideoTexture(v);
        textures.push(t);
        show(t, v.videoWidth, v.videoHeight);
      }, { once: true });
    }
    const pt = tex(400, 120, (c, w) => {
      c.fillStyle = '#ededee';
      c.fillRect(0, 0, w, 120);
      c.fillStyle = '#55555c';
      c.font = `18px ${FM}`;
      c.fillText(`${words.no} ${nn(k)}`, 18, 36);
      c.fillStyle = '#0b0b0d';
      fit(c, p.title, w - 36, 30, 500, FD);
      c.fillText(p.title, 18, 84);
    });
    plane(1, 0.3, std({ map: pt, roughness: 0.9 }), 0.9, -1.5, 0.01, 0, 0, g);
    const hit = box(3, 2.6, 0.6, hitMat, 0, 0, 0.3, g);
    hit.userData['i'] = k;
    const top = new THREE.Object3D();
    top.position.set(0, 1.45, 0.1);
    g.add(top);
    scene.add(g);
    return { hit, top, video, spot: spotOf(left(k) ? -2.4 : 2.4, ZW(k), WX(k), 3.4, ZW(k)) };
  });

  /* end wall: the next exhibition */
  const endTex = tex(1100, 650, (c, w, h) => {
    c.fillStyle = '#1c1c1f';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#a1a1a8';
    c.font = `26px ${FM}`;
    c.fillText(`${words.no} ${nn(projects.length)} · ${words.nextPrint}`, 60, 90);
    c.fillStyle = '#ff4d2e';
    c.font = `300 150px ${FD}`;
    c.fillText(words.yourTeam, 54, 380);
    c.fillStyle = '#ededee';
    c.font = `26px ${FM}`;
    c.fillText('tahirmartinanicole@gmail.com', 60, h - 70);
  });
  plane(5.8, 4.2, shadowMat, 0, 3.75, WE + 0.01);
  box(5.4, 3.6, 0.12, frameMat, 0, 3.9, WE + 0.08);
  plane(5, 3.2, matMat, 0, 3.9, WE + 0.145);
  plane(4.4, 2.6, std({ map: endTex, roughness: 0.7 }), 0, 3.9, WE + 0.15);
  const endSpot = spotOf(0, WE + 6.5, 0, 3.9, WE);

  /* labels: HTML buttons projected over each work */
  let labels: HTMLElement[] = [];
  const v3 = new THREE.Vector3();
  const place = (el: HTMLElement, obj: THREE.Object3D, show: boolean) => {
    if (show) {
      obj.getWorldPosition(v3).project(cam);
      show = v3.z <= 1 && Math.abs(v3.x) <= 1.05 && Math.abs(v3.y) <= 1.05;
    }
    el.style.visibility = show ? 'visible' : 'hidden';
    if (show) el.style.transform = `translate(${(v3.x * 0.5 + 0.5) * innerWidth}px,${(-v3.y * 0.5 + 0.5) * innerHeight}px) translate(-50%,-100%)`;
  };

  /* picking */
  const off = new AbortController();
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const hits = works.map((w) => w.hit);
  const inSala = () => story.u >= 3 && story.u < 4;
  const hit = (e: PointerEvent | MouseEvent) => {
    ndc.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
    ray.setFromCamera(ndc, cam);
    const h = ray.intersectObjects(hits);
    return h.length ? (h[0].object.userData['i'] as number) : -1;
  };
  addEventListener('pointermove', (e) => (canvas.style.cursor = inSala() && hit(e) >= 0 ? 'pointer' : ''), { signal: off.signal, passive: true });
  canvas.addEventListener('click', (e) => {
    if (!inSala()) return;
    const i = hit(e);
    if (i >= 0) hooks.pick(i);
  }, { signal: off.signal });

  /* theme: safelight darkroom (dark) / white gallery (light) */
  const SAFE1 = punctual(2.4, 10, 40), SAFE2 = punctual(2, 10, 34);
  const setTheme = (dark: boolean) => {
    const bg = dark ? 0x0b0b0d : 0xd9d4cb;
    renderer.setClearColor(bg, 1);
    fog.color.set(bg);
    fog.near = dark ? 18 : 26;
    fog.far = dark ? 80 : 110;
    roomWall.color.set(dark ? 0x1a1819 : 0xcdc6bb);
    galWall.color.set(dark ? 0x26262a : 0xe2ddd4);
    floorMat.color.set(dark ? 0x1a1a1d : 0x7d7166);
    ceilMat.color.set(dark ? 0x0d0d0f : 0xd2ccc3);
    const sc = dark ? 0xff3a1c : 0xfff2e2;
    safe1.color.set(sc);
    safe2.color.set(sc);
    safe1.intensity = SAFE1 * (dark ? 1 : 0.9 / 2.4);
    safe2.intensity = SAFE2 * (dark ? 1 : 0.8 / 2);
    safeMat.color.set(dark ? 0xff4d2e : 0xf2ebe2);
    glows.forEach((m) => (m.opacity = dark ? 0.55 : 0));
    hemi.color.set(dark ? 0x8a6a62 : 0xffffff);
    hemi.groundColor.set(dark ? 0x1a1212 : 0x6e665c);
    hemi.intensity = (dark ? 0.5 : 0.7) * LEGACY;
    amb.intensity = (dark ? 0.18 : 0.2) * LEGACY;
    [...works.map((w) => w.spot), endSpot].forEach((s) => s.color.set(dark ? 0xffdcc0 : 0xffffff));
  };
  setTheme(story.dark);

  const resize = () => {
    const W = innerWidth, Hh = innerHeight;
    renderer.setSize(W, Hh, false);
    cam.aspect = W / Hh;
    // Phones: keep ~44° across so a work fits, and lift the image above the docked panels.
    const narrow = W <= 760;
    cam.fov = narrow ? Math.min(80, (2 * Math.atan(Math.tan(0.384) / cam.aspect) * 180) / Math.PI) : 50;
    // Desktop: the story panel sits left, so the scene frames to the right.
    if (W > 900) cam.setViewOffset(W, Hh, -W * 0.17, 0, W, Hh);
    else if (narrow) cam.setViewOffset(W, Hh, 0, Hh * 0.2, W, Hh);
    else cam.clearViewOffset();
    cam.updateProjectionMatrix();
  };
  addEventListener('resize', resize, { signal: off.signal });
  resize();

  /* scroll -> camera path */
  const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
  const clamp = (x: number) => Math.max(0, Math.min(1, x));
  const ease = (x: number) => x * x * (3 - 2 * x);
  const HERO = { p: V(1.9, 4.1, 3.9), l: V(-1.5, 1.05, -0.1) };
  const SV = (z: number) => ({ p: V(-0.8, 4.5, z + 2.2), l: V(6.75, 4.6, z - 0.6) });
  const DOOR = { p: V(0, 3, W0), l: V(0, 2.8, W0 - 30) };
  const END = { p: V(0, 3.6, WE + 7), l: V(0, 3.75, WE) };
  const tP = V(0, 0, 0), tL = V(0, 0, 0), camP = HERO.p.clone(), camL = HERO.l.clone(), fP = V(0, 0, 0), fL = V(0, 0, 0);
  // gz: where the visitor stands in the gallery. It walks to the current work, not to the scroll.
  let focusW = 0, camIdx = -1, gz = W0, fk = 0;
  const target = (u: number) => {
    camIdx = -1;
    if (u < 1) {
      const f = ease(clamp((u - 0.62) / 0.38)), s = SV(ZS(0));
      tP.lerpVectors(HERO.p, s.p, f);
      tL.lerpVectors(HERO.l, s.l, f);
      if (f > 0.6) camIdx = 0;
    } else if (u < 2) {
      camIdx = Math.max(0, Math.min(last, (u - 1) * revisions.length - 0.5));
      const s = SV(ZS(camIdx));
      tP.copy(s.p);
      tL.copy(s.l);
    } else if (u < 3) {
      camIdx = last;
      const f = ease(clamp((u - 2) / 0.9)), s = SV(ZS(last));
      tP.lerpVectors(s.p, DOOR.p, f);
      tL.lerpVectors(s.l, DOOR.l, f);
    } else {
      camIdx = last;
      tP.set(0, 3, gz);
      tL.set(0, 2.8, gz - 30);
      if (u >= 4) {
        const f = ease(clamp((u - 4) / 0.35));
        tP.lerp(END.p, f);
        tL.lerp(END.l, f);
      }
    }
  };

  const SPOT = punctual(1, 5.6, 18), END_SPOT = punctual(1, 6.5, 18);
  const clock = new THREE.Clock();
  let raf = 0;
  const loop = () => {
    raf = requestAnimationFrame(loop);
    // Easing is exponential, so a large step stays stable: slow machines still arrive on time.
    const dt = Math.min(clock.getDelta(), 0.25), T = clock.elapsedTime;
    if (story.flat) {
      works.forEach((w) => w.video?.pause());
      return;
    }
    const reduce = story.reduce;
    // Walk the corridor to the current work, then turn to face it. Leaving, walk back to the door.
    const goal = story.u < 3 ? W0 : story.u < 4 ? ZW(story.cur) : gz;
    gz += (goal - gz) * (1 - Math.exp(-dt * (reduce ? 20 : 2.4)));
    target(story.u);
    if (focusW < 0.05) fk = story.cur;
    const face = inSala() && fk === story.cur && Math.abs(gz - ZW(fk)) < 1.5;
    focusW += ((face ? 1 : 0) - focusW) * (1 - Math.exp(-dt * (reduce ? 20 : 2.6)));
    if (focusW > 0.001) {
      fL.set(WX(fk), 3.35, ZW(fk));
      fP.set(left(fk) ? -0.9 : 0.9, 3.3, ZW(fk));
      tP.lerp(fP, focusW);
      tL.lerp(fL, focusW);
    }
    const k = 1 - Math.exp(-dt * (reduce ? 20 : 3));
    camP.lerp(tP, k);
    camL.lerp(tL, k);
    cam.position.copy(camP);
    cam.lookAt(camL);
    /* development: prints reveal gradually once the camera reaches them */
    const dev = reduce ? 99 : dt * 0.7;
    stripMat.opacity = Math.min(1, reduce ? 1 : T / 3.5);
    prints.forEach((p, i) => {
      const on = camIdx >= i - 0.35;
      const o = p.img.opacity;
      p.img.opacity = on ? Math.min(1, o + dev) : Math.max(0, o - dev * 2);
      if (on !== p.on) hooks.lit(i, (p.on = on));
      if (!reduce) p.g.rotation.z = TILT[i] + Math.sin(T * 0.8 + i) * 0.006;
    });
    /* spotlights: dim until you stand in front of the work */
    const sala = story.u >= 2.5, light = story.dark ? 1 : 0.85;
    works.forEach((w, i) => {
      const near = sala && Math.abs(ZW(i) - gz) < 7;
      const tI = !sala ? 0 : (i === story.cur && inSala() ? 2.4 : near ? 1.8 : 1.3) * light * SPOT;
      w.spot.intensity += (tI - w.spot.intensity) * (1 - Math.exp(-dt * 4));
    });
    endSpot.intensity += ((story.u >= 3.9 ? 2.4 : 0) * light * END_SPOT - endSpot.intensity) * (1 - Math.exp(-dt * 3));
    // Videos only play while you stand near their work.
    works.forEach((w, i) => {
      if (!w.video) return;
      const on = inSala() && !reduce && Math.abs(ZW(i) - gz) < 12;
      if (on && w.video.paused) w.video.play().catch(() => {});
      else if (!on && !w.video.paused) w.video.pause();
    });
    labels.forEach((el, i) => place(el, works[i].top, inSala() && Math.abs(ZW(i) - gz) < 16));
    renderer.render(scene, cam);
  };
  raf = requestAnimationFrame(loop);

  return {
    setTheme,
    setLabels(els) {
      labels = els;
    },
    destroy() {
      cancelAnimationFrame(raf);
      works.forEach((w) => {
        w.video?.pause();
        w.video?.removeAttribute('src');
      });
      off.abort();
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh || o instanceof THREE.Sprite) {
          o.geometry.dispose();
          (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
        }
      });
      textures.forEach((t) => t.dispose());
      renderer.dispose();
    },
  };
}
