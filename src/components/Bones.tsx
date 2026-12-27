"use client";
import { useEffect, useRef, type CSSProperties } from "react";
import { phaseName, pose, SHANK, STRIDE, THIGH } from "@/lib/gait";

/** A long bone lying from (0,0) down to (0,length), with rounded double ends. */
const bone = (l: number, shaft: number, top: number, bottom: number) => {
  const h = top * 1.15, g = bottom * 1.05;
  return `M${-shaft} ${h}C${-shaft} ${h * 0.6} ${-top} ${h * 0.75} ${-top} ${h * 0.2}C${-top} ${-h * 0.35} ${-top * 0.2} ${-h * 0.35} 0 ${h * 0.02}C${top * 0.2} ${-h * 0.35} ${top} ${-h * 0.35} ${top} ${h * 0.2}C${top} ${h * 0.75} ${shaft} ${h * 0.6} ${shaft} ${h}`
    + `C${shaft * 0.75} ${l * 0.4} ${shaft * 0.75} ${l * 0.6} ${shaft} ${l - g}C${shaft} ${l - g * 0.5} ${bottom} ${l - g * 0.7} ${bottom} ${l - g * 0.1}C${bottom} ${l + g * 0.4} ${bottom * 0.2} ${l + g * 0.35} 0 ${l - g * 0.02}C${-bottom * 0.2} ${l + g * 0.35} ${-bottom} ${l + g * 0.4} ${-bottom} ${l - g * 0.1}C${-bottom} ${l - g * 0.7} ${-shaft} ${l - g * 0.5} ${-shaft} ${l - g}C${-shaft * 0.75} ${l * 0.6} ${-shaft * 0.75} ${l * 0.4} ${-shaft} ${h}Z`;
};
const FEMUR = bone(THIGH, 2.7, 6.2, 7.2), TIBIA = bone(SHANK, 2.5, 6.6, 4.6), FIBULA = bone(SHANK - 6, 1.1, 2, 2.2), HUMERUS = bone(52, 2, 4.8, 4.2), RADIUS = bone(44, 1.3, 2.4, 2.8), ULNA = bone(43, 1.2, 2.8, 1.8);
const VERTEBRA = "M-5 -2.6C-3.600 -1.500 -3.600 1.500 -5 2.600L5 2.600C3.700 1.500 3.700 -1.500 5 -2.600ZM-5 -1C-8 -1.500 -10 0.500 -13.500 3.400C-11 3.800 -8 2.800 -5 1.400";
const spine = Array.from({ length: 24 }, (_, i) => { const t = i / 23; return { x: -9 + 7 * Math.sin(t * Math.PI * 2.05 - 0.2) * (1 - t * 0.35) + t * 8, y: -30 - 102 * t ** 0.94, size: 1.12 - 0.5 * t, turn: 11 * Math.cos(t * Math.PI * 2.05) }; });
const ribs = Array.from({ length: 10 }, (_, i) => { const s = spine[8 + Math.round(i * 0.98)], reach = 27 - Math.abs(i - 3.500) * 1.900; return `M${s.x + 2} ${s.y}C${s.x + 5} ${s.y - 8} ${s.x + reach} ${s.y - 3} ${s.x + reach} ${s.y + 9}C${s.x + reach} ${s.y + 14} ${s.x + reach - 3} ${s.y + 17} ${s.x + reach - 6} ${s.y + 17}`; });

function Leg({ side, joints }: { side: "N" | "F"; joints: Record<string, string> }) {
  return (
    <g data-j={`hip${side}`} transform={joints[`hip${side}`]}>
      <g data-j={`knee${side}`} transform={joints[`knee${side}`]}>
        <g data-j={`ankle${side}`} transform={joints[`ankle${side}`]}><path d="M-5 0C-2 -3 4 -3 7 1L11 4L6 8L-1 8L-4 13L-11 13C-14 10 -12 5 -8 4Z" /><path d="M9 4L24 10L23 13L7 9ZM7 9L22 13L6 13Z" /><path d="M24.500 10L31 11.300C32.500 12 32 13 30.500 13L23.800 13Z" /></g>
        <path d={FIBULA} transform="translate(-4.500 5)" /><path d={TIBIA} />
      </g>
      <path d={FEMUR} /><ellipse cx="6.500" cy={THIGH - 5} rx="2.700" ry="4.200" />
    </g>
  );
}
function Arm({ side, joints }: { side: "N" | "F"; joints: Record<string, string> }) {
  return (
    <g data-j={`arm${side}`} transform={joints[`arm${side}`]}>
      <g data-j={`elbow${side}`} transform={joints[`elbow${side}`]}><path d={ULNA} transform="translate(-2 0)" /><path d={RADIUS} transform="translate(2 1)" /><path d="M-3 46C-1 44.500 3 44.500 5 46L4.500 51L-2.500 51ZM-2.300 52L-1.600 62M0.200 52L1.200 65M2.500 52L4 64M4.300 51L7.500 60M-1.600 63L-0.500 69M1.200 66L2.600 73M4 65L5.800 71" /></g>
      <path d={HUMERUS} />
    </g>
  );
}

/** The whole figure, side on. Its hip sits at 0,0 and the ground is at y = 161. */
function Figure({ phase, className }: { phase: number; className?: string }) {
  const j = pose(phase);
  return (
    <g className={`skeleton ${className ?? ""}`}><g data-j="body" transform={j.body}>
      <g className="is-far"><Arm side="F" joints={j} /><Leg side="F" joints={j} /></g>
      {spine.map((v, i) => <path key={i} d={VERTEBRA} transform={`translate(${v.x.toFixed(2)} ${v.y.toFixed(2)}) rotate(${v.turn.toFixed(1)}) scale(${v.size.toFixed(2)})`} />)}
      <path d="M-13 -28C-16 -20 -17 -10 -14 -3L-10 -8L-7 -24Z" />
      <g className="ribs">{ribs.map((d) => <path key={d} d={d} />)}<path d="M16 -104L25 -74L22 -72L13 -103Z" /></g>
      <path d="M-10 -106C-4 -111 2 -110 4 -106L-3 -82C-6 -84 -9 -92 -10 -106Z" /><path d="M2 -108C8 -112 12 -108 16 -106" className="line" />
      <path d="M-13 -25C-8 -34 7 -34 12 -25C13 -19 8 -15 7 -9C9 -4 13 -2 12 4C8 10 0 12 -4 9C-2 4 -7 2 -8 -4C-9 -12 -14 -17 -13 -25Z" /><ellipse cx="4" cy="4.500" rx="3" ry="2.600" className="hole" />
      <g transform="translate(-3 -2)">
        <path d="M9 -141L11 -130C13 -125 21 -124 26 -126L27.500 -134L21 -133L14 -140Z" />
        <path d="M-14 -152C-17 -172 0 -181 14 -178C25 -175 29 -166 28 -159L29.500 -157L28 -153L31.500 -147L27.500 -145L28 -138L17 -137L14 -141C9 -145 4 -143 0 -141C-7 -138 -13 -144 -14 -152Z" />
        <path d="M18 -158C20 -161 25 -160.500 26 -157.500C26 -153.500 21 -152 18.500 -154Z" className="hole" /><path d="M27 -151L28.800 -147.600L25.600 -148Z" className="hole" /><path d="M20 -138V-134.500M22.300 -138V-134.500M24.600 -138V-134.500M26.600 -138V-134.500M4 -146C9 -148 14 -148 19 -149" className="line" />
      </g>
      <Leg side="N" joints={j} /><Arm side="N" joints={j} />
    </g></g>
  );
}
const move = (root: Element, phase: number) => { for (const [name, value] of Object.entries(pose(phase))) root.querySelector(`[data-j="${name}"]`)?.setAttribute("transform", value); };

const ghosts = [0.02, 1.27, 2.58, 3.79];

/** Scrolling walks the skeleton across the page. It leaves its earlier positions behind, like a gait study. */
export function GaitWalk() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current!, walker = el.querySelector<SVGGElement>(".walker")!, name = el.querySelector<HTMLElement>(".gait-now")!;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0, shown = -1;
    const draw = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      if (r.bottom < -80 || r.top > innerHeight + 80) return;
      const scale = r.height / 352, room = r.width / scale - 130;
      const goal = calm ? 1 : Math.min(1, Math.max(0, (innerHeight * 0.98 - r.top) / (innerHeight * 0.92)));
      shown = shown < 0 ? goal : shown + (goal - shown) * 0.16;
      const x = shown * room;
      walker.setAttribute("transform", `translate(${(60 + x).toFixed(1)} 190)`);
      move(walker, x / STRIDE);
      name.textContent = phaseName(x / STRIDE); name.style.transform = `translateX(${((60 + x) * scale).toFixed(1)}px) translateX(-50%)`;
      el.querySelectorAll<SVGGElement>(".ghost").forEach((g, i) => g.toggleAttribute("data-past", x > ghosts[i] * STRIDE + 70));
      if (Math.abs(goal - shown) > 0.0005) frame = requestAnimationFrame(draw);
    };
    const queue = () => { frame ||= requestAnimationFrame(draw); };
    draw(); addEventListener("scroll", queue, { passive: true }); addEventListener("resize", queue);
    return () => { cancelAnimationFrame(frame); removeEventListener("scroll", queue); removeEventListener("resize", queue); };
  }, []);
  return (
    <div className="gait" ref={box} role="img" aria-label="A skeleton walking from left to right, showing the stages of a step">
      <svg viewBox="0 0 1400 352" aria-hidden="true">
        {ghosts.map((g) => <g key={g} className="ghost" transform={`translate(${60 + g * STRIDE} 190)`}><Figure phase={g} /></g>)}
        <g className="walker" transform="translate(60 190)"><Figure phase={0} /></g>
      </svg>
      <span className="gait-now" aria-hidden="true">Heel strike</span>
    </div>
  );
}

/** Walks on the spot, like a patient on the college's treadmill. */
export function Treadmill() {
  const svg = useRef<SVGSVGElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0, visible = true; const start = performance.now(), el = svg.current!;
    const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !frame) frame = requestAnimationFrame(step); });
    const step = (now: number) => { const phase = (now - start) / 1900; move(el, phase); el.querySelector(".belt")?.setAttribute("stroke-dashoffset", String((phase * STRIDE) % 28)); frame = visible ? requestAnimationFrame(step) : 0; };
    seen.observe(el);
    return () => { cancelAnimationFrame(frame); seen.disconnect(); };
  }, []);
  return <svg ref={svg} className="bones" viewBox="-120 -192 240 362" aria-hidden="true"><Figure phase={0.1} /><path className="belt" d="M-120 165H120" strokeDasharray="18 10" /></svg>;
}

const BIG = bone(170, 11, 21, 31), SHIN = bone(170, 9.500, 29, 17), THIN = bone(150, 3.600, 7, 8);
/** A knee that bends and straightens. */
export function Knee() {
  return (
    <svg className="bones knee" viewBox="-190 -190 330 372" aria-hidden="true">
      <g className="skeleton"><g className="knee-shin"><path d={THIN} transform="translate(-21 24)" /><path d={SHIN} transform="translate(0 8)" /></g><path d={BIG} transform="translate(0 -176)" /><path className="knee-cap" d="M24 -22C33 -27 41 -17 39 -4C37 8 28 12 24 4C21 -4 20 -15 24 -22Z" /></g>
    </svg>
  );
}

/** A spine across the full width. Each vertebra follows the one before it. */
export function SpineLine() {
  return (
    <svg className="spine-line" data-reveal="draw" viewBox="0 0 1440 84" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g className="spine-in">{Array.from({ length: 50 }, (_, i) => <g key={i} transform={`translate(${14 + i * 29} 50)`}><g className="vert" style={{ "--i": i } as CSSProperties}><path d="M-10 -9C-6.500 -7 6.500 -7 10 -9C12 -4 12 5 10 10C6.500 7.500 -6.500 7.500 -10 10C-12 5 -12 -4 -10 -9Z" /><path d="M-4 -8.500C-4 -14 -1 -18 6 -27C9 -26 9 -23 7.500 -19C6 -15 6 -12 6 -8" /><path d="M14.500 -6V7" className="line" /></g></g>)}</g>
    </svg>
  );
}

const column = Array.from({ length: 24 }, (_, i) => ({ y: 8 + i * 12.5 + i * i * 0.13, w: 5.500 + i * 0.27, x: 5.500 * Math.sin((i / 23) * Math.PI * 2.1 + 0.4) }));
/** Scroll progress as a spine: 24 vertebrae turn gold from the neck down. */
export function SpineScroll() {
  return (
    <svg className="spine-scroll" viewBox="0 0 44 420" aria-hidden="true">
      {column.map((v, i) => <path key={i} style={{ "--i": i } as CSSProperties} transform={`translate(${22 + v.x} ${v.y})`} d={`M${-v.w} -4C${-v.w * 0.75} -2 ${-v.w * 0.75} 3 ${-v.w} 5L${v.w} 5C${v.w * 0.75} 3 ${v.w * 0.75} -2 ${v.w} -4ZM${v.w * 0.9} -1L${v.w + 6} 3L${v.w * 0.9} 3`} />)}
      <path style={{ "--i": 24 } as CSSProperties} d="M14 386C18 383 32 383 36 386C36 398 30 408 27 416C24 408 15 398 14 386Z" />
    </svg>
  );
}
