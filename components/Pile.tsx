"use client";

import type Matter from "matter-js";
import { useEffect, useRef } from "react";
import { BRANDS, brandLogo } from "@/lib/content";

/** Which of the page's greens the edge of each carton has. */
const BAND: Record<string, string> = { sun: "sky", drreddys: "navy", alkem: "mid", aristo: "navy", glenmark: "sky", himalaya: "mid", mankind: "navy", intas: "sky", cadila: "mid" };

type Item = { kind: "carton" | "capsule" | "tablet"; w: number; h: number; brand?: (typeof BRANDS)[number]; tone?: string };

const capsule = (tone: string): Item => ({ kind: "capsule", w: 96, h: 38, tone });
const tablet: Item = { kind: "tablet", w: 46, h: 46 };
const loose = [
  capsule("deep"), tablet, capsule("main"), capsule("deep"), tablet, capsule("sky"),
  capsule("main"), tablet, capsule("deep"), tablet, capsule("main"), capsule("deep"),
];

// Alternate cartons with loose medicine so the pile looks mixed.
const ITEMS: Item[] = [];
for (let i = 0; i < Math.max(BRANDS.length, loose.length); i++) {
  if (BRANDS[i]) ITEMS.push({ kind: "carton", w: BRANDS[i].w, h: BRANDS[i].h, brand: BRANDS[i] });
  if (loose[i]) ITEMS.push(loose[i]);
}

const STEP = 1000 / 60;
const UPRIGHT_FOR = 420; // steps after a disturbance during which leaning cartons are turned back up

/** Cartons and loose medicine standing at the foot of the page. They are already there when the visitor arrives, and can be picked up and thrown. */
export default function Pile() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let gone = false;
    let stop = () => {};
    // Not needed for the first screen, so it comes after it. Without it the cartons are left out.
    import("matter-js").then((m) => { if (!gone) stop = play(m.default, box.current!); }).catch(() => {});
    return () => { gone = true; stop(); };
  }, []);

  return (
    <div className="pile" ref={box} aria-hidden="true">
      {ITEMS.map((it, i) => (
        <div
          key={i}
          data-item
          className={`item ${it.kind} ${it.tone ?? ""}`}
          style={{ "--w": it.w, "--h": it.h, "--band": it.brand && `var(--${BAND[it.brand.id]})` } as React.CSSProperties}
        >
          {it.brand && <span className="face"><img src={brandLogo(it.brand.id)} alt="" draggable={false} />{it.brand.id === "himalaya" && <b>Himalaya</b>}</span>}
        </div>
      ))}
    </div>
  );
}

function play({ Bodies, Body, Composite, Constraint, Engine, Sleeping }: typeof Matter, root: HTMLElement) {
  const els = [...root.children] as HTMLElement[];

  let engine: Matter.Engine;
  let bodies: Matter.Body[] = [];
  let grab: Matter.Constraint | null = null;
  let width = 0;
  let height = 0;
  let floor: Matter.Body;
  let frame = 0;
  let last = 0;
  let debt = 0;
  let visible = true;
  let steps = 0;

  const draw = () =>
    bodies.forEach((b, i) => {
      const el = els[i];
      el.style.transform = `translate(${b.position.x - el.offsetWidth / 2}px, ${b.position.y - el.offsetHeight / 2}px) rotate(${b.angle}rad)`;
    });

  const step = () => {
    Engine.update(engine, STEP);
    if (steps++ > UPRIGHT_FOR) return;
    // Turn leaning cartons back up, so the company names stay readable.
    bodies.forEach((b, i) => {
      if (ITEMS[i].kind !== "carton" || b.isSleeping || grab?.bodyB === b) return;
      const lean = Math.atan2(Math.sin(b.angle), Math.cos(b.angle));
      if (Math.abs(lean) > 0.2) Body.setAngularVelocity(b, b.angularVelocity * 0.85 - lean * 0.02);
    });
  };

  const build = () => {
    width = root.clientWidth;
    height = root.clientHeight;
    const k = Math.min(1.1, Math.max(0.52, width / 1340));
    root.style.setProperty("--k", String(k));
    grab = null;
    steps = 0;
    engine = Engine.create({ enableSleeping: true, positionIterations: 10 });
    const wall = { isStatic: true, friction: 0.6 };
    floor = Bodies.rectangle(width / 2, height + 200, width + 1000, 400, wall);
    Composite.add(engine.world, [
      floor,
      Bodies.rectangle(-200, height - 4000, 400, 10000, wall),
      Bodies.rectangle(width + 200, height - 4000, 400, 10000, wall),
    ]);
    bodies = ITEMS.map((it, i) => {
      const w = it.w * k;
      const h = it.h * k;
      const lane = ((i * 0.382 + 0.12) % 1) * (width - w) + w / 2; // evenly scattered, same every visit
      const y = -h - i * 62 * k;
      const opts = { friction: 0.5, restitution: 0.18, density: 0.001, angle: Math.sin(i * 2.4) * 0.16 };
      if (it.kind === "tablet") return Bodies.circle(lane, y, w / 2, opts);
      return Bodies.rectangle(lane, y, w, h, { ...opts, chamfer: { radius: it.kind === "capsule" ? h / 2 - 0.5 : 14 * k } });
    });
    // Heavier turning keeps most cartons upright, so the logos stay readable.
    bodies.forEach((b, i) => ITEMS[i].kind === "carton" && Body.setInertia(b, b.inertia * 4));
    Composite.add(engine.world, bodies);
    // Everything comes to rest before it is shown: nobody sees it fall.
    for (let i = 0; i < 1200 && bodies.some((b) => !b.isSleeping); i++) step();
    bodies.forEach((b) => Sleeping.set(b, true));
    draw();
    root.dataset.ready = "true";
  };

  const tick = (now: number) => {
    frame = 0;
    debt = Math.min(debt + (last ? now - last : STEP), STEP * 4);
    last = now;
    while (debt >= STEP) {
      step();
      debt -= STEP;
    }
    draw();
    run();
  };
  const run = () => {
    const moving = grab || bodies.some((b) => !b.isSleeping);
    if (!frame && visible && moving) frame = requestAnimationFrame(tick);
    else if (!moving) last = 0;
  };
  const wake = () => {
    steps = 0;
    bodies.forEach((b) => Sleeping.set(b, false));
    run();
  };

  const point = (e: PointerEvent) => {
    const r = root.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  const down = (e: PointerEvent) => {
    const i = els.indexOf((e.target as HTMLElement).closest<HTMLElement>("[data-item]")!);
    if (i < 0) return;
    const b = bodies[i];
    wake();
    if (e.pointerType !== "mouse") return; // touch scrolls the page; a tap is handled below
    e.preventDefault();
    const p = point(e);
    grab = Constraint.create({
      pointA: p, bodyB: b, pointB: { x: p.x - b.position.x, y: p.y - b.position.y }, length: 0, stiffness: 0.12, damping: 0.1,
    });
    Composite.add(engine.world, grab);
    root.dataset.grabbing = "true";
    run();
  };
  const move = (e: PointerEvent) => {
    if (grab) grab.pointA = point(e);
  };
  const up = () => {
    if (!grab) return;
    Composite.remove(engine.world, grab);
    grab = null;
    delete root.dataset.grabbing;
  };
  const tap = (e: MouseEvent) => {
    if ((e as PointerEvent).pointerType === "mouse") return;
    const i = els.indexOf((e.target as HTMLElement).closest<HTMLElement>("[data-item]")!);
    if (i < 0) return;
    wake();
    Body.setVelocity(bodies[i], { x: (i % 2 ? 1 : -1) * 3, y: -13 });
    Body.setAngularVelocity(bodies[i], (i % 2 ? 1 : -1) * 0.12);
  };

  build();

  const size = new ResizeObserver(() => {
    if (Math.abs(root.clientWidth - width) >= 2) {
      return build();
    }
    // Fonts or styles arriving late change the hero's height: move the floor and the pile with it.
    const dy = root.clientHeight - height;
    if (!dy) return;
    height += dy;
    [floor, ...bodies].forEach((b) => Body.translate(b, { x: 0, y: dy }));
    draw();
  });
  size.observe(root);
  const seen = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    last = 0;
    run();
  });
  seen.observe(root);
  root.addEventListener("pointerdown", down);
  root.addEventListener("click", tap);
  addEventListener("pointermove", move);
  addEventListener("pointerup", up);
  addEventListener("pointercancel", up);
  return () => {
    cancelAnimationFrame(frame);
          size.disconnect();
    seen.disconnect();
    root.removeEventListener("pointerdown", down);
    root.removeEventListener("click", tap);
    removeEventListener("pointermove", move);
    removeEventListener("pointerup", up);
    removeEventListener("pointercancel", up);
  };
}
