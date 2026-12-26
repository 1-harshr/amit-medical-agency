import * as THREE from "three";
import type { Lang } from "./content";

/** The medicine strip: a printed foil sheet with ten clear pockets, a capsule in each. */

const LONG = 6.4;
const SHORT = 3.1;
const CAP_R = 0.27;
const CAP_LEN = 0.56;
const TEX = 2048;

type Pocket = { capsule: THREE.Group; dome: THREE.Mesh; home: THREE.Vector3; popped: boolean; age: number; spin: number; lift: number };

export type Label = { name: string; latin: string; trade: string; since: string; hours: string; address: string; phone: string };

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => { const t = clamp(n); return t * t * (3 - 2 * t); };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
/** The sheet is slightly bowed and crinkled, which is what makes foil glint. */
const relief = (x: number, y: number) =>
  -0.018 * (x * x + y * y * 0.4) + 0.008 * Math.sin(x * 5.1 + y * 3.3) + 0.006 * Math.sin(y * 7.7 - x * 2.9);

function studio(renderer: THREE.WebGLRenderer) {
  const room = new THREE.Scene();
  room.add(new THREE.Mesh(new THREE.SphereGeometry(20), new THREE.MeshBasicMaterial({ color: "#5b6670", side: THREE.BackSide })));
  const lamp = (w: number, h: number, at: [number, number, number], power: number, tint = "#ffffff") => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(tint).multiplyScalar(power), side: THREE.DoubleSide }));
    m.position.set(...at);
    m.lookAt(0, 0, 0);
    room.add(m);
  };
  lamp(14, 6, [0, 12, 8], 5);
  lamp(3, 14, [-12, 2, 8], 4);
  lamp(2, 12, [11, 0, 9], 3.5);
  lamp(7, 16, [-6, -2, 14], 1.9, "#fafafa");
  lamp(5, 16, [6, 3, 14], 1.5, "#f4f4f4");
  lamp(14, 6, [0, -14, 2], 0.25, "#404a52");
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(room, 0.03).texture;
  pmrem.dispose();
  return env;
}

/** Fine diamond pressing, as on real blister foil. */
function knurl() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  g.fillStyle = "#999";
  g.fillRect(0, 0, 64, 64);
  g.strokeStyle = "#444";
  g.lineWidth = 7;
  for (const s of [-1, 1]) for (let i = -1; i <= 1; i++) {
    g.beginPath();
    g.moveTo(-8 + i * 64, s > 0 ? -8 : 72);
    g.lineTo(72 + i * 64, s > 0 ? 72 : -8);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

/** The page's own colours, so that strip and page always match. */
const ink = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(`--${name}`).trim();

export function createStrip(host: HTMLElement) {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.toneMapping = THREE.NeutralToneMapping;
  host.append(renderer.domElement);
  const scene = new THREE.Scene();
  scene.environment = studio(renderer);
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 60);
  camera.position.z = 10;
  const sun = new THREE.DirectionalLight("#ffffff", 1.6);
  sun.position.set(-3, 5, 6);
  scene.add(sun);

  const strip = new THREE.Group();
  scene.add(strip);
  const press = knurl();
  const front = { canvas: document.createElement("canvas"), tex: null as unknown as THREE.CanvasTexture };
  const back = { canvas: document.createElement("canvas"), tex: null as unknown as THREE.CanvasTexture };
  const foil = () => new THREE.MeshStandardMaterial({ metalness: 0.92, roughness: 0.27, bumpMap: press, bumpScale: 0.5, alphaTest: 0.5 });
  const frontMat = foil();
  const backMat = foil();
  backMat.metalness = 0.68; // duller, so the label reads at any angle
  // Clear plastic: black, added to what is behind it, so only the reflections show. Far cheaper than real refraction.
  const plastic = new THREE.MeshPhysicalMaterial({ color: "#000000", roughness: 0.07, metalness: 0, envMapIntensity: 1, transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor, depthWrite: false });
  const gel = (color: string) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.08 });
  const cap = gel(ink("main"));
  const white = gel("#fbfbfb");

  // Half a capsule each, the cap a touch wider than the body, as real shells are.
  const half = (r: number, reach: number) => {
    const pts = [new THREE.Vector2(r * 0.96, 0), new THREE.Vector2(r, 0.02), new THREE.Vector2(r, reach)];
    for (let i = 1; i <= 12; i++) { const a = (i / 12) * Math.PI / 2; pts.push(new THREE.Vector2(Math.max(0.0001, Math.cos(a) * r), reach + Math.sin(a) * r)); }
    return new THREE.LatheGeometry(pts, 36);
  };
  const capGeo = half(CAP_R, CAP_LEN / 2 + 0.03);
  const bodyGeo = half(CAP_R * 0.95, CAP_LEN / 2);
  const domeGeo = new THREE.CapsuleGeometry(0.37, CAP_LEN + 0.04, 14, 40);
  const dp = domeGeo.attributes.position;
  for (let i = 0; i < dp.count; i++) dp.setZ(i, dp.getZ(i) <= 0 ? 0 : 0.62 * Math.pow(dp.getZ(i) / 0.37, 0.62));
  domeGeo.computeVertexNormals();

  let tall: boolean | null = null;
  let pockets: Pocket[] = [];
  let printed: { label: Label; lang: Lang; font: string } | null = null;

  const build = (portrait: boolean) => {
    tall = portrait;
    strip.clear();
    const W = portrait ? SHORT : LONG;
    const H = portrait ? LONG : SHORT;
    for (const [side, mat, face] of [[front, frontMat, 1], [back, backMat, -1]] as const) {
      side.canvas.width = portrait ? Math.round(TEX * SHORT / LONG) : TEX;
      side.canvas.height = portrait ? TEX : Math.round(TEX * SHORT / LONG);
      side.tex?.dispose();
      side.tex = new THREE.CanvasTexture(side.canvas);
      side.tex.colorSpace = THREE.SRGBColorSpace;
      side.tex.anisotropy = 8;
      mat.map = side.tex;
      mat.needsUpdate = true;
      const geo = new THREE.PlaneGeometry(W, H, portrait ? 36 : 80, portrait ? 80 : 36);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) pos.setZ(i, face * relief(face * pos.getX(i), pos.getY(i)));
      geo.computeVertexNormals();
      const sheet = new THREE.Mesh(geo, mat);
      if (face < 0) sheet.rotation.y = Math.PI;
      sheet.position.z = face * 0.012;
      strip.add(sheet);
    }
    press.repeat.set(W * 13, H * 13);

    pockets = Array.from({ length: 10 }, (_, i) => {
      const a = ((i % 5) - 2) * 1.2;
      const b = i < 5 ? 0.72 : -0.72;
      const x = portrait ? -b : a;
      const y = portrait ? -a : b;
      const z = relief(x, y);
      const holder = new THREE.Group();
      holder.position.set(x, y, z + 0.04);
      holder.rotation.set(-0.0144 * y, 0.036 * x, portrait ? Math.PI / 2 : 0, "XYZ"); // lie flat on the bowed sheet
      const dome = new THREE.Mesh(domeGeo, plastic);
      dome.userData.pocket = i;
      dome.renderOrder = 2;
      const capsule = new THREE.Group();
      const top = new THREE.Mesh(capGeo, cap);
      const bottom = new THREE.Mesh(bodyGeo, white);
      bottom.rotation.x = Math.PI;
      capsule.add(top, bottom);
      const home = new THREE.Vector3(0, 0, CAP_R + 0.02);
      capsule.position.copy(home);
      capsule.rotation.z = Math.sin(i * 7.3) * 0.05;
      holder.add(dome, capsule);
      strip.add(holder);
      return { capsule, dome, home, popped: false, age: 0, spin: Math.sin(i * 12.9) , lift: 0 };
    });
    if (printed) paint();
  };

  const paint = () => {
    const { label, font } = printed!;
    const type = (g: CanvasRenderingContext2D, weight: number, size: number) => { g.font = `${weight} ${size}px ${font}`; };
    const fit = (g: CanvasRenderingContext2D, text: string, weight: number, size: number, max: number) => {
      type(g, weight, size);
      const w = g.measureText(text).width;
      const s = w > max ? size * max / w : size;
      type(g, weight, s);
      return s;
    };
    const sheet = (c: HTMLCanvasElement) => {
      const g = c.getContext("2d")!;
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.clearRect(0, 0, c.width, c.height);
      g.beginPath();
      g.roundRect(3, 3, c.width - 6, c.height - 6, 96);
      g.save();
      g.clip();
      g.fillStyle = "#f1f4f4";
      g.fillRect(0, 0, c.width, c.height);
      return g;
    };
    const both = `${label.name}   ${label.latin}   `;

    // Front: the name runs between the pockets; soft shade under each one.
    {
      const c = front.canvas;
      const g = sheet(c);
      const k = TEX / LONG;
      g.translate(c.width / 2, c.height / 2);
      if (tall) g.rotate(Math.PI / 2);
      g.fillStyle = ink("main");
      g.textAlign = "center";
      g.textBaseline = "middle";
      type(g, 700, 46);
      const line = both.repeat(4);
      for (const y of [-1.45, 0, 1.45]) g.fillText(line, 0, y * k);
      for (let i = 0; i < 10; i++) {
        g.save();
        g.translate(((i % 5) - 2) * 1.2 * k, (i < 5 ? -0.72 : 0.72) * k);
        g.filter = "blur(14px)";
        g.fillStyle = "rgba(10,25,30,.45)";
        g.beginPath();
        g.roundRect(-0.36 * k, -0.64 * k, 0.72 * k, 1.28 * k, 0.36 * k);
        g.fill();
        g.restore();
      }
      g.restore();
      front.tex.needsUpdate = true;
    }

    // Back: the name repeated across the foil, and the shop's details where a medicine's label goes.
    {
      const c = back.canvas;
      const g = sheet(c);
      const { width: w, height: h } = c;
      g.save();
      g.translate(w / 2, h / 2);
      g.rotate(-0.32);
      g.fillStyle = ink("mid");
      g.textAlign = "center";
      type(g, 700, 40);
      const line = both.repeat(6);
      for (let y = -1500, i = 0; y < 1500; y += 84, i++) g.fillText(line, i % 2 ? 260 : 0, y);
      g.restore();

      const m = tall ? 70 : 120;
      const top = tall ? 300 : 105;
      const bottom = h - top;
      g.fillStyle = "#f1f4f4";
      g.beginPath();
      g.roundRect(m, top, w - m * 2, bottom - top, 60);
      g.fill();
      g.strokeStyle = g.fillStyle = ink("navy");
      g.lineWidth = 8;
      g.stroke();
      g.textBaseline = "alphabetic";
      g.textAlign = "left";
      const x = m + (tall ? 50 : 70);
      const room = w - x * 2;
      const rows = [label.hours, label.address, label.phone];
      if (tall) {
        const words = label.name.split(" ");
        const lines = [words.slice(0, 1).join(" "), words[1], words[2]];
        const size = Math.min(...lines.map((l) => fit(g, l, 800, 210, room)));
        type(g, 800, size);
        lines.forEach((l, i) => g.fillText(l, x, top + 230 + i * size * 1.12));
        let y = top + 230 + size * 2.24 + 110;
        fit(g, label.trade, 700, 66, room);
        g.fillText(label.trade, x, y);
        y += 60;
        g.fillRect(x, y, room, 12);
        y += 100;
        fit(g, label.since, 800, 78, room);
        g.fillText(label.since, x, y);
        for (const row of rows) { y += 96; fit(g, row, 600, 58, room); g.fillText(row, x, y); }
      } else {
        const size = fit(g, label.name, 800, 260, room);
        g.fillText(label.name, x, top + 70 + size * 0.86);
        const y = top + 70 + size * 0.86 + 128;
        type(g, 700, 80);
        g.fillText(label.trade, x, y);
        g.textAlign = "right";
        type(g, 800, 80);
        g.fillText(label.since, w - x, y);
        g.textAlign = "left";
        g.fillRect(x, y + 42, room, 12);
        type(g, 600, 58);
        g.fillText(label.hours, x, y + 146);
        fit(g, label.address, 600, 58, room * 0.62);
        g.fillText(label.address, x, y + 228);
        g.textAlign = "right";
        type(g, 800, 118);
        g.fillText(label.phone, w - x, y + 200);
      }
      g.restore();
      back.tex.needsUpdate = true;
    }
  };

  let progress = 0;
  let shown = 0;
  const aim = { x: 0, y: 0 };
  const tilt = { x: 0, y: 0 };
  let hovered = -1;
  let visible = true;
  let frame = 0;
  let last = 0;
  let dirty = true;
  let refill = 0;
  let halfW = 1;
  let clearOf = 0; // on upright screens, the height the strip must start below so it never sits on the buttons
  const halfH = Math.tan(THREE.MathUtils.degToRad(17.5)) * 10;

  const place = (dt: number) => {
    const p = shown;
    const flip = ease((p - 0.08) / 0.34); // front to back
    const again = ease((p - 0.66) / 0.24); // back to front
    const label = tall
      ? Math.min((halfW * 2 * 0.88) / SHORT, (halfH * 2 * 0.8) / LONG)
      : Math.min((halfW * 2 * 0.82) / LONG, (halfH * 2 * 0.76) / SHORT);
    const start = tall
      ? { x: halfW * 0.12, y: clearOf - halfW * 0.62 * 2.92, s: halfW * 0.62, rx: -0.5, ry: -0.28, rz: -0.62 }
      : { x: halfW * 0.5, y: -halfH * 0.1, s: Math.min(1.12, halfW * 0.165), rx: -0.3, ry: -0.42, rz: 0.5 };
    strip.position.set(mix(start.x, 0, flip), mix(start.y, -halfH * 0.07, flip), 0); // a little low, to clear the bar at the top
    strip.scale.setScalar(mix(start.s, label, flip) * mix(1, 0.86, again));
    strip.rotation.set(
      mix(start.rx, 0, flip) - tilt.y * 0.1 - again * 0.25,
      mix(start.ry, Math.PI, flip) + again * Math.PI + tilt.x * 0.14 + Math.sin(ease((p - 0.4) / 0.28) * Math.PI) * 0.1,
      mix(start.rz, 0, flip) + again * 0.12,
    );
    pockets.forEach((k, i) => {
      if (k.popped) k.age += dt;
      k.lift = mix(k.lift, hovered === i && !k.popped ? 1 : 0, 1 - Math.exp(-dt * 14));
      const c = k.capsule;
      const t = k.age;
      const burst = clamp((p - 0.8 - (i * 0.37 % 1) * 0.05) / 0.15);
      const side = i % 5 - 2;
      c.position.set(
        k.home.x + k.spin * t * 1.6 + side * burst * 0.9,
        k.home.y + t * 1.8 - t * t * 5.2 + k.spin * burst * 1.6,
        k.home.z + k.lift * 0.1 + t * 4.2 + burst * burst * 9,
      );
      c.rotation.set(t * 5 + burst * 5 * (k.spin + 0.4), t * 2, Math.sin(i * 7.3) * 0.05 + k.spin * (t * 6 + burst * 3));
      c.visible = t < 2.2 && burst < 1;
      k.dome.scale.z = mix(1, 0.34, clamp(Math.max(t * 9, burst * 8)));
    });
  };

  const tick = (now: number) => {
    frame = 0;
    if (!visible || tall === null) return;
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
    last = now;
    const k = calm ? 1 : 1 - Math.exp(-dt * 9);
    shown += (progress - shown) * k;
    tilt.x += (aim.x - tilt.x) * k * 0.6;
    tilt.y += (aim.y - tilt.y) * k * 0.6;
    if (refill && now > refill) { refill = 0; pockets.forEach((q) => { q.popped = false; q.age = 0; }); }
    place(dt);
    renderer.render(scene, camera);
    const moving = dirty || refill || Math.abs(progress - shown) > 0.0004 || Math.abs(aim.x - tilt.x) + Math.abs(aim.y - tilt.y) > 0.002
      || pockets.some((q, i) => (q.popped && q.age < 2.2) || Math.abs(q.lift - (hovered === i && !q.popped ? 1 : 0)) > 0.01);
    dirty = false;
    if (moving) wake();
    else last = 0;
  };
  const wake = () => { if (!frame) frame = requestAnimationFrame(tick); };
  const redraw = () => { dirty = true; wake(); };

  const size = () => {
    const w = host.clientWidth;
    const h = host.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, w < 700 ? 2 : 1.75));
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    halfW = halfH * camera.aspect;
    const buttons = document.getElementById("order")!;
    clearOf = halfH * (1 - ((buttons.offsetTop + buttons.offsetHeight - 34) / h) * 2);
    if (tall !== w < h) build(w < h);
    redraw();
  };
  const resized = new ResizeObserver(size);
  resized.observe(host);
  size();
  const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; last = 0; if (visible) redraw(); });
  seen.observe(host);

  const ray = new THREE.Raycaster();
  const at = new THREE.Vector2();
  const hit = (e: MouseEvent) => {
    if (shown > 0.12) return -1;
    const r = host.getBoundingClientRect();
    at.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2);
    ray.setFromCamera(at, camera);
    return (ray.intersectObjects(pockets.map((k) => k.dome))[0]?.object.userData.pocket as number) ?? -1;
  };
  const move = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    if (!calm) { aim.x = (e.clientX / innerWidth) * 2 - 1; aim.y = (e.clientY / innerHeight) * 2 - 1; }
    hovered = e.target === renderer.domElement ? hit(e) : -1;
    renderer.domElement.style.cursor = hovered >= 0 && !pockets[hovered].popped ? "pointer" : "";
    wake();
  };
  /** A press throws the capsule out of its pocket. When all ten are gone the strip fills up again. */
  const click = (e: MouseEvent) => {
    const i = hit(e);
    if (i < 0 || pockets[i].popped || refill) return;
    pockets[i].popped = true;
    if (calm) pockets[i].age = 3;
    if (pockets.every((k) => k.popped)) refill = performance.now() + 2600;
    redraw();
  };
  addEventListener("pointermove", move, { passive: true });
  renderer.domElement.addEventListener("click", click);

  return {
    async print(label: Label, lang: Lang) {
      const font = getComputedStyle(document.body).fontFamily;
      await Promise.all([600, 700, 800].map((w) => document.fonts.load(`${w} 40px ${font}`, label.name + label.latin))).catch(() => {});
      printed = { label, lang, font };
      paint();
      size();
    },
    scroll(p: number) { progress = calm ? 0 : p; wake(); },
    destroy() {
      cancelAnimationFrame(frame);
      resized.disconnect();
      seen.disconnect();
      removeEventListener("pointermove", move);
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
