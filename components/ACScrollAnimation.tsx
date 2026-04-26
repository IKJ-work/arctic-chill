'use client';

import { useEffect, useRef, useState } from 'react';

/* ─────────────────────────────────────────────────────────────
   ARCTIC CHILL — AC Internal Exploded-View Animation
   The AC front panel splits open → inner parts are revealed
   one by one with annotation lines, like an engineering diagram.
   Air particles flow from the vents during the final reveal.
───────────────────────────────────────────────────────────────*/

const STEPS = [
  { id: 'closed',      label: 'UNIT CLOSED'      },
  { id: 'panel',       label: 'PANEL OPENS'       },
  { id: 'evaporator',  label: 'EVAPORATOR COIL'   },
  { id: 'blower',      label: 'BLOWER WHEEL'      },
  { id: 'pcb',         label: 'CONTROL BOARD'     },
  { id: 'filter',      label: 'AIR FILTER'        },
  { id: 'airflow',     label: 'AIRFLOW ACTIVE'     },
];

/* ── Math helpers ────────────────────────────────────────────── */
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp  = (a: number, b: number, t: number) => a + (b - a) * t;
const ph    = (progress: number, i: number) => clamp((progress - i / 7) * 7);

/* ── Easings ─────────────────────────────────────────────────── */
const easeOutExpo    = (t: number) => t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
const easeOutBack    = (t: number) => { const c = 1.70158+1; return 1+c*Math.pow(t-1,3)+1.70158*Math.pow(t-1,2); };
const easeInOutQuart = (t: number) => t < .5 ? 8*t*t*t*t : 1-Math.pow(-2*t+2,4)/2;

/* ── Air particle type ───────────────────────────────────────── */
interface Particle { x: number; y: number; vx: number; vy: number; life: number; maxLife: number; size: number; }

/* ── Build full animation state from scroll progress + tick ──── */
function buildState(progress: number, tick: number, W: number, H: number, particles: Particle[]) {
  const p0 = ph(progress, 0); // unit closed → starts opening
  const p1 = ph(progress, 1); // front panel splits open
  const p2 = ph(progress, 2); // evaporator coil annotated
  const p3 = ph(progress, 3); // blower wheel annotated
  const p4 = ph(progress, 4); // PCB annotated
  const p5 = ph(progress, 5); // air filter annotated
  const p6 = ph(progress, 6); // airflow particles

  const panelOpen  = easeOutBack(clamp(p1));   // 0=closed, 1=open
  const innerReveal = easeOutExpo(clamp(p1));   // inner parts fade in

  return { p0, p1, p2, p3, p4, p5, p6, panelOpen, innerReveal,
    annEvap:  easeOutExpo(p2),
    annBlower:easeOutExpo(p3),
    annPcb:   easeOutExpo(p4),
    annFilter:easeOutExpo(p5),
    airflow:  easeOutExpo(p6),
    tick, W, H, particles,
  };
}
type DS = ReturnType<typeof buildState>;

/* ══════════════════════════════════════════════════════════════
   ANNOTATION LINE + LABEL COMPONENT
   Draws a clean leader line with a dot, horizontal arm, and label
══════════════════════════════════════════════════════════════ */
function Ann({
  x, y,          // anchor point on the part
  dx, dy,        // direction of leader line (unit-ish vector, scaled by len)
  len,           // total length of diagonal part
  label,         // annotation text
  sublabel,      // secondary text (e.g. spec)
  alpha,
  s,             // scene scale factor
  right,         // text arm goes right (default left)
}: {
  x:number; y:number; dx:number; dy:number; len:number;
  label:string; sublabel?:string; alpha:number; s:number; right?:boolean;
}) {
  if (alpha < 0.01) return null;
  const ex = x + dx * len * s;
  const ey = y + dy * len * s;
  const armLen = right ? 55*s : -55*s;
  const tx = ex + armLen;

  return (
    <g opacity={alpha} style={{transition:'opacity .2s'}}>
      {/* Dot on part */}
      <circle cx={x} cy={y} r={3*s} fill="white"/>
      {/* Diagonal leader */}
      <line x1={x} y1={y} x2={ex} y2={ey} stroke="rgba(255,255,255,0.5)" strokeWidth={.8*s}/>
      {/* Horizontal arm */}
      <line x1={ex} y1={ey} x2={tx} y2={ey} stroke="rgba(255,255,255,0.5)" strokeWidth={.8*s}/>
      {/* Small end tick */}
      <line x1={tx} y1={ey-4*s} x2={tx} y2={ey+4*s} stroke="rgba(255,255,255,0.35)" strokeWidth={.8*s}/>
      {/* Label text */}
      <text x={right ? tx+8*s : tx-8*s} y={ey-3*s}
        fill="white" fontSize={9.5*s} fontFamily="Space Mono,monospace"
        textAnchor={right ? 'start' : 'end'} letterSpacing="0.8">
        {label}
      </text>
      {sublabel && (
        <text x={right ? tx+8*s : tx-8*s} y={ey+9*s}
          fill="#666" fontSize={7.5*s} fontFamily="Space Mono,monospace"
          textAnchor={right ? 'start' : 'end'} letterSpacing="0.5">
          {sublabel}
        </text>
      )}
    </g>
  );
}

/* ══════════════════════════════════════════════════════════════
   MAIN SVG SCENE
══════════════════════════════════════════════════════════════ */
function Scene({ st }: { st: DS }) {
  const { W, H, s: _s } = { ...st, s: Math.min(st.W, st.H) / 580 };
  const s  = Math.min(W, H) / 580;
  const cx = W / 2;
  const cy = H / 2 + 10*s;
  const t  = st.tick;

  /* AC unit outer dimensions */
  const UW = 230*s;  // unit width
  const UH = 160*s;  // unit height

  /* Panel open: top panel rotates up, bottom panel rotates down */
  const topPanelRot  = lerp(0, -38, st.panelOpen);
  const botPanelRot  = lerp(0,  38, st.panelOpen);

  /* Blower wheel rotation (always spins once revealed) */
  const blowerSpin = t * 2.2;

  /* Evaporator coil wave offset */
  const coilWave = Math.sin(t * 0.04) * 1.5;

  /* Air flow arrow pulse */
  const flowPulse = 0.5 + 0.5 * Math.sin(t * 0.08);

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ display: 'block' }}>
      <defs>
        <filter id="glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation={3*s} result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="glowBlue" x="-80%" y="-80%" width="260%" height="260%">
          <feColorMatrix type="matrix" values="0 0 0 0 0.4  0 0 0 0 0.7  0 0 0 0 1  0 0 0 1 0"/>
          <feGaussianBlur stdDeviation={5*s} result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <clipPath id="unitClip">
          <rect x={cx-UW/2-2*s} y={cy-UH/2-2*s} width={UW+4*s} height={UH+4*s}/>
        </clipPath>
        {/* Gradient for evaporator coil cool glow */}
        <linearGradient id="evapGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#4af" stopOpacity={st.annEvap * .35}/>
          <stop offset="100%" stopColor="#08f" stopOpacity={st.annEvap * .1}/>
        </linearGradient>
        {/* Gradient for filter mesh */}
        <pattern id="filterMesh" x="0" y="0" width={5*s} height={5*s} patternUnits="userSpaceOnUse">
          <rect width={5*s} height={5*s} fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth={.5*s}/>
        </pattern>
        {/* Air particle gradient */}
        <radialGradient id="airGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(180,230,255,0.9)"/>
          <stop offset="100%" stopColor="rgba(100,180,255,0)"/>
        </radialGradient>
      </defs>

      {/* ── Background grid ─────────────────────────────────── */}
      <g opacity=".03" stroke="white" strokeWidth="1">
        {Array.from({length: Math.ceil(W/44)+1}, (_,i) => (
          <line key={`v${i}`} x1={i*44} y1={0} x2={i*44} y2={H}/>
        ))}
        {Array.from({length: Math.ceil(H/44)+1}, (_,i) => (
          <line key={`h${i}`} x1={0} y1={i*44} x2={W} y2={i*44}/>
        ))}
      </g>

      {/* ── COLD AIR PARTICLES (phase 6) ───────────────────── */}
      {st.particles.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y}
          r={p.size * s}
          fill="url(#airGrad)"
          opacity={Math.min(1, p.life / 20) * st.airflow * (p.life / p.maxLife) * .85}
        />
      ))}

      {/* ── INNER PARTS (revealed as panel opens) ──────────── */}
      <g opacity={st.innerReveal}>

        {/* ── AIR FILTER (front-most, left side) ─────────── */}
        {/* Filter mesh panel */}
        <rect x={cx - UW/2 + 8*s} y={cy - UH/2 + 8*s}
          width={30*s} height={UH - 16*s}
          fill="url(#filterMesh)"
          opacity={st.annFilter > 0 ? 0.9 : 0.4}
          stroke="rgba(255,255,255,0.4)" strokeWidth={s}
        />
        {/* Filter frame */}
        <rect x={cx - UW/2 + 8*s} y={cy - UH/2 + 8*s}
          width={30*s} height={UH - 16*s}
          fill="none" stroke="white" strokeWidth={1.2*s}
        />

        {/* ── EVAPORATOR COIL (A-frame coil, center-left) ── */}
        {/* Coil background glow */}
        <rect x={cx - 55*s} y={cy - UH/2 + 12*s}
          width={72*s} height={UH - 24*s}
          fill="url(#evapGrad)" rx={2*s}
        />
        {/* A-frame coil tubes (horizontal rows) */}
        {Array.from({length: 14}, (_, i) => {
          const yy = cy - UH/2 + 18*s + i * (UH-36*s)/13;
          const wave = Math.sin(t*0.03 + i*0.4) * coilWave * s;
          return (
            <g key={i}>
              <line
                x1={cx - 52*s} y1={yy + wave}
                x2={cx + 18*s} y2={yy + wave}
                stroke={i%2===0 ? 'rgba(100,180,255,0.7)' : 'rgba(255,255,255,0.5)'}
                strokeWidth={2.5*s}
              />
              {/* U-bends at right edge */}
              {i < 13 && (
                <path
                  d={`M${cx+18*s},${yy+wave} Q${cx+24*s},${yy+(UH-36*s)/26+wave} ${cx+18*s},${yy+(UH-36*s)/13+wave}`}
                  fill="none"
                  stroke="rgba(255,255,255,0.35)"
                  strokeWidth={2.5*s}
                />
              )}
            </g>
          );
        })}
        {/* Coil frame */}
        <rect x={cx - 55*s} y={cy - UH/2 + 12*s}
          width={72*s} height={UH - 24*s}
          fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth={s}
        />
        {/* Condensate drip tray */}
        <rect x={cx - 55*s} y={cy + UH/2 - 20*s}
          width={72*s} height={10*s}
          fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth={s}
        />

        {/* ── BLOWER WHEEL (right side, cylindrical fan) ── */}
        <g transform={`translate(${cx + 72*s}, ${cy})`}>
          {/* Scroll housing */}
          <path
            d={`M ${-24*s},${-UH/2+14*s}
                A ${56*s},${56*s} 0 1 1 ${-24*s},${UH/2-14*s}
                L ${40*s},${UH/2-14*s}
                L ${40*s},${-UH/2+14*s} Z`}
            fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth={s}
          />
          {/* Spinning blower drum */}
          <g transform={`rotate(${blowerSpin})`}>
            {/* Drum end rings */}
            <ellipse cx={0} cy={0} rx={38*s} ry={14*s}
              fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth={1.2*s}/>
            <ellipse cx={0} cy={0} rx={18*s} ry={7*s}
              fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth={s}/>
            {/* Forward-curved blades (20 blades) */}
            {Array.from({length: 20}, (_, i) => {
              const angle = (i / 20) * Math.PI * 2;
              const ir = 18*s, or = 38*s;
              const bx1 = Math.cos(angle)*ir, by1 = Math.sin(angle)*ir;
              const bx2 = Math.cos(angle+0.35)*or, by2 = Math.sin(angle+0.35)*or;
              return (
                <line key={i}
                  x1={bx1} y1={by1} x2={bx2} y2={by2}
                  stroke="rgba(255,255,255,0.55)" strokeWidth={1.3*s}
                />
              );
            })}
            {/* Hub */}
            <circle cx={0} cy={0} r={6*s}
              fill="none" stroke="white" strokeWidth={1.2*s}/>
            <circle cx={0} cy={0} r={2.5*s} fill="white"/>
          </g>
          {/* Motor housing */}
          <rect x={-10*s} y={-10*s} width={20*s} height={20*s}
            fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth={s}
          />
        </g>

        {/* ── PCB / CONTROL BOARD (top area) ─────────────── */}
        <g opacity={st.p3 > 0 ? 1 : 0.3}>
          {/* Board */}
          <rect x={cx - 10*s} y={cy - UH/2 + 10*s}
            width={80*s} height={30*s}
            fill="rgba(0,20,10,0.8)"
            stroke="rgba(255,255,255,0.4)" strokeWidth={s}
          />
          {/* Traces */}
          {[
            `M${cx+0*s},${cy-UH/2+18*s} L${cx+30*s},${cy-UH/2+18*s} L${cx+30*s},${cy-UH/2+28*s}`,
            `M${cx+40*s},${cy-UH/2+15*s} L${cx+60*s},${cy-UH/2+15*s}`,
            `M${cx+50*s},${cy-UH/2+22*s} L${cx+70*s},${cy-UH/2+22*s} L${cx+70*s},${cy-UH/2+32*s}`,
          ].map((d,i) => (
            <path key={i} d={d} fill="none"
              stroke="rgba(255,255,255,0.5)" strokeWidth={.8*s}
              strokeDasharray={`${3*s} ${3*s}`}
            />
          ))}
          {/* Chips */}
          <rect x={cx+4*s} y={cy-UH/2+14*s} width={16*s} height={10*s}
            fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth={.9*s}/>
          <text x={cx+12*s} y={cy-UH/2+20.5*s} fill="#555" fontSize={4.5*s}
            fontFamily="Space Mono,monospace" textAnchor="middle">MCU</text>
          <rect x={cx+35*s} y={cy-UH/2+12*s} width={20*s} height={12*s}
            fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth={.9*s}/>
          <text x={cx+45*s} y={cy-UH/2+19*s} fill="#555" fontSize={4.5*s}
            fontFamily="Space Mono,monospace" textAnchor="middle">PWR</text>
          {/* Capacitors */}
          {[cx+62*s, cx+68*s].map((ox,i) => (
            <circle key={i} cx={ox} cy={cy-UH/2+20*s} r={4*s}
              fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth={.8*s}/>
          ))}
          {/* Status LED — blink */}
          <circle cx={cx+78*s} cy={cy-UH/2+17*s} r={2.8*s}
            fill="white" opacity={0.3 + 0.7*Math.sin(t*0.12)*Math.sin(t*0.12)}/>
        </g>

        {/* ── THERMAL INSULATION BACK WALL ────────────────── */}
        <rect x={cx - UW/2 + 2*s} y={cy - UH/2 + 2*s}
          width={UW - 4*s} height={UH - 4*s}
          fill="none"
          stroke="rgba(255,255,255,0.07)" strokeWidth={3*s}
        />

        {/* ── AIRFLOW ARROWS (inside unit, phase 6) ───────── */}
        {st.p6 > 0.01 && (
          <g opacity={st.airflow}>
            {/* Flow path: filter → evap → blower */}
            {[cy-45*s, cy-15*s, cy+15*s, cy+45*s].map((ay, i) => (
              <g key={i} opacity={0.3 + flowPulse*0.5}>
                <line
                  x1={cx - UW/2 + 45*s} y1={ay}
                  x2={cx - 50*s} y2={ay}
                  stroke="rgba(100,200,255,0.5)" strokeWidth={1.2*s}
                  strokeDasharray={`${6*s} ${6*s}`}
                  strokeDashoffset={-(t*2.5) % (12*s)}
                />
                {/* Arrow head */}
                <polygon
                  points={`${cx-50*s},${ay} ${cx-56*s},${ay-4*s} ${cx-56*s},${ay+4*s}`}
                  fill="rgba(100,200,255,0.6)"
                />
              </g>
            ))}
          </g>
        )}
      </g>

      {/* ══════════════════════════════════════════════════════
          FRONT PANEL — splits open like a clamshell
          Top half rotates up, bottom half rotates down
      ══════════════════════════════════════════════════════ */}

      {/* TOP PANEL HALF */}
      <g transform={`rotate(${topPanelRot}, ${cx}, ${cy})`}>
        {/* Panel body */}
        <rect x={cx - UW/2} y={cy - UH/2}
          width={UW} height={UH/2 - 1*s}
          fill="#111" stroke="white" strokeWidth={1.6*s}
        />
        {/* Louvre slats (decorative top) */}
        {Array.from({length: 5}, (_, i) => (
          <line key={i}
            x1={cx - UW/2 + 20*s} y1={cy - UH/2 + 14*s + i*9*s}
            x2={cx + UW/2 - 20*s} y2={cy - UH/2 + 14*s + i*9*s}
            stroke="rgba(255,255,255,0.18)" strokeWidth={s}
          />
        ))}
        {/* Brand text on panel */}
        <text x={cx} y={cy - UH/2 + 22*s}
          fill="rgba(255,255,255,0.7)" fontSize={8*s}
          fontFamily="Space Mono,monospace" textAnchor="middle" letterSpacing="3">
          ARCTIC CHILL
        </text>
        {/* Panel status strip */}
        <rect x={cx - UW/2 + 16*s} y={cy - 6*s}
          width={UW - 32*s} height={4*s}
          fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth={s}
        />
        {/* Active status (blink when open) */}
        <rect x={cx - UW/2 + 16*s} y={cy - 6*s}
          width={(UW - 32*s) * clamp(st.p6 * 2)}  height={4*s}
          fill="rgba(100,200,255,0.35)"
        />
        {/* Corner screws */}
        {[
          [cx - UW/2 + 10*s, cy - UH/2 + 10*s],
          [cx + UW/2 - 10*s, cy - UH/2 + 10*s],
        ].map(([sx, sy], i) => (
          <g key={i}>
            <circle cx={sx} cy={sy} r={4*s} fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth={s}/>
            <line x1={sx-3*s} y1={sy} x2={sx+3*s} y2={sy} stroke="rgba(255,255,255,0.4)" strokeWidth={.8*s}/>
          </g>
        ))}
        {/* Hinge line at split */}
        <line x1={cx-UW/2} y1={cy-1*s} x2={cx+UW/2} y2={cy-1*s}
          stroke="rgba(255,255,255,0.4)" strokeWidth={1.5*s}
        />
      </g>

      {/* BOTTOM PANEL HALF */}
      <g transform={`rotate(${botPanelRot}, ${cx}, ${cy})`}>
        {/* Panel body */}
        <rect x={cx - UW/2} y={cy + 1*s}
          width={UW} height={UH/2}
          fill="#111" stroke="white" strokeWidth={1.6*s}
        />
        {/* Outlet vents on bottom half */}
        {Array.from({length: 12}, (_, i) => (
          <line key={i}
            x1={cx - UW/2 + 18*s} y1={cy + 16*s + i*8*s}
            x2={cx + UW/2 - 18*s} y2={cy + 16*s + i*8*s}
            stroke="rgba(255,255,255,0.2)" strokeWidth={2*s}
            strokeLinecap="round"
          />
        ))}
        {/* Louvre angle guide lines (perspective) */}
        {Array.from({length: 12}, (_, i) => (
          <line key={`a${i}`}
            x1={cx - UW/2 + 18*s} y1={cy + 16*s + i*8*s}
            x2={cx - UW/2 + 18*s + 8*s} y2={cy + 16*s + i*8*s - 4*s}
            stroke="rgba(255,255,255,0.08)" strokeWidth={s}
          />
        ))}
        {/* Corner screws */}
        {[
          [cx - UW/2 + 10*s, cy + UH/2 - 10*s],
          [cx + UW/2 - 10*s, cy + UH/2 - 10*s],
        ].map(([sx, sy], i) => (
          <g key={i}>
            <circle cx={sx} cy={sy} r={4*s} fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth={s}/>
            <line x1={sx-3*s} y1={sy} x2={sx+3*s} y2={sy} stroke="rgba(255,255,255,0.4)" strokeWidth={.8*s}/>
          </g>
        ))}
        {/* Remote sensor on front */}
        <rect x={cx + UW/2 - 28*s} y={cy + 8*s} width={16*s} height={8*s}
          fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth={s}
        />
        <circle cx={cx + UW/2 - 20*s} cy={cy + 12*s} r={2*s}
          fill="white" opacity={0.4 + 0.6*Math.sin(t*0.1)*Math.sin(t*0.1)}
        />
      </g>

      {/* ══════════════════════════════════════════════════════
          OUTER UNIT FRAME (always visible)
      ══════════════════════════════════════════════════════ */}
      {/* Left & right side walls */}
      <line x1={cx-UW/2} y1={cy-UH/2} x2={cx-UW/2} y2={cy+UH/2}
        stroke="white" strokeWidth={1.6*s}/>
      <line x1={cx+UW/2} y1={cy-UH/2} x2={cx+UW/2} y2={cy+UH/2}
        stroke="white" strokeWidth={1.6*s}/>
      {/* Top & bottom edges */}
      <line x1={cx-UW/2} y1={cy-UH/2} x2={cx+UW/2} y2={cy-UH/2}
        stroke="white" strokeWidth={1.6*s}/>
      <line x1={cx-UW/2} y1={cy+UH/2} x2={cx+UW/2} y2={cy+UH/2}
        stroke="white" strokeWidth={1.6*s}/>
      {/* Mounting bracket top */}
      <rect x={cx-30*s} y={cy-UH/2-12*s} width={60*s} height={12*s}
        fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth={s}/>
      {/* Mounting holes */}
      {[-18*s, 18*s].map((ox, i) => (
        <circle key={i} cx={cx+ox} cy={cy-UH/2-6*s} r={3*s}
          fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth={s}/>
      ))}

      {/* ══════════════════════════════════════════════════════
          COLD AIR STREAM — exits bottom vents (phase 6)
      ══════════════════════════════════════════════════════ */}
      {st.p6 > 0.3 && (
        <g opacity={st.airflow * 0.6}>
          {[cx-80*s, cx-40*s, cx, cx+40*s, cx+80*s].map((vx, i) => (
            <g key={i}>
              {/* Wavy cold air streams */}
              <path
                d={`M${vx},${cy+UH/2+2*s}
                    Q${vx+8*s},${cy+UH/2+20*s+i*4*s}
                     ${vx},${cy+UH/2+40*s}
                    Q${vx-8*s},${cy+UH/2+60*s}
                     ${vx},${cy+UH/2+80*s}`}
                fill="none"
                stroke={`rgba(100,200,255,${0.15 + flowPulse*0.2})`}
                strokeWidth={3*s}
                strokeLinecap="round"
                strokeDasharray={`${8*s} ${8*s}`}
                strokeDashoffset={-(t*2) % (16*s)}
              />
            </g>
          ))}
          {/* COLD AIR label */}
          <text x={cx+UW/2+24*s} y={cy+UH/2+48*s}
            fill="rgba(100,200,255,0.6)" fontSize={8*s}
            fontFamily="Space Mono,monospace" letterSpacing="2">
            COLD AIR ↓
          </text>
        </g>
      )}

      {/* ══════════════════════════════════════════════════════
          ANNOTATION LINES — appear phase by phase
      ══════════════════════════════════════════════════════ */}

      {/* Evaporator coil annotation */}
      <Ann
        x={cx-18*s} y={cy}
        dx={-1} dy={-.8} len={55}
        label="EVAPORATOR COIL"
        sublabel="R-32 REFRIGERANT · 14 ROWS"
        alpha={st.annEvap}
        s={s}
        right={false}
      />

      {/* Blower wheel annotation */}
      <Ann
        x={cx+72*s} y={cy+10*s}
        dx={1} dy={0.6} len={50}
        label="BLOWER WHEEL"
        sublabel="850 RPM · FORWARD CURVED"
        alpha={st.annBlower}
        s={s}
        right={true}
      />

      {/* PCB annotation */}
      <Ann
        x={cx+30*s} y={cy-UH/2+22*s}
        dx={0.6} dy={-1} len={44}
        label="CONTROL BOARD"
        sublabel="AI SCHEDULING · Wi-Fi"
        alpha={st.annPcb}
        s={s}
        right={true}
      />

      {/* Filter annotation */}
      <Ann
        x={cx-UW/2+22*s} y={cy-10*s}
        dx={-1} dy={-0.5} len={50}
        label="AIR FILTER"
        sublabel="PM2.5 · WASHABLE MESH"
        alpha={st.annFilter}
        s={s}
        right={false}
      />

      {/* ── Scan line (subtle always-on effect) ─────────────── */}
      <rect x={cx-UW/2} y={cy-UH/2 + ((t*1.2) % (UH))}
        width={UW} height={2*s}
        fill="white" opacity=".025"
        clipPath="url(#unitClip)"
      />

      {/* ── Corner measurement ticks ─────────────────────────── */}
      {[
        [cx-UW/2, cy-UH/2, 1, 1],
        [cx+UW/2, cy-UH/2, -1, 1],
        [cx-UW/2, cy+UH/2, 1, -1],
        [cx+UW/2, cy+UH/2, -1, -1],
      ].map(([mx, my, sx2, sy2], i) => (
        <g key={i} opacity=".4">
          <line x1={mx} y1={my} x2={mx+sx2*16*s} y2={my} stroke="white" strokeWidth={.8*s}/>
          <line x1={mx} y1={my} x2={mx} y2={my+sy2*16*s} stroke="white" strokeWidth={.8*s}/>
        </g>
      ))}

      {/* ── Dimension label (width) ──────────────────────────── */}
      <g opacity=".3">
        <line x1={cx-UW/2} y1={cy+UH/2+22*s} x2={cx+UW/2} y2={cy+UH/2+22*s}
          stroke="white" strokeWidth={.7*s}/>
        <line x1={cx-UW/2} y1={cy+UH/2+18*s} x2={cx-UW/2} y2={cy+UH/2+26*s}
          stroke="white" strokeWidth={.7*s}/>
        <line x1={cx+UW/2} y1={cy+UH/2+18*s} x2={cx+UW/2} y2={cy+UH/2+26*s}
          stroke="white" strokeWidth={.7*s}/>
        <text x={cx} y={cy+UH/2+33*s}
          fill="rgba(255,255,255,0.35)" fontSize={7*s}
          fontFamily="Space Mono,monospace" textAnchor="middle">
          890mm
        </text>
      </g>
    </svg>
  );
}

/* ══════════════════════════════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════════════════════════════ */
export default function ACScrollAnimation() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const wrapRef    = useRef<HTMLDivElement>(null);

  const [dim, setDim]             = useState({ W: 900, H: 620 });
  const [progress, setProgress]   = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [tick, setTick]           = useState(0);
  const [particles, setParticles] = useState<Particle[]>([]);

  const tickRef      = useRef(0);
  const rafRef       = useRef<number>(0);
  const particleRef  = useRef<Particle[]>([]);

  /* Resize */
  useEffect(() => {
    if (!wrapRef.current) return;
    const ro = new ResizeObserver(entries => {
      const { width, height } = entries[0].contentRect;
      setDim({ W: width, H: height });
    });
    ro.observe(wrapRef.current);
    setDim({ W: wrapRef.current.clientWidth, H: wrapRef.current.clientHeight });
    return () => ro.disconnect();
  }, []);

  /* Tick + particles */
  useEffect(() => {
    const progressRef2 = { current: 0 };

    const loop = () => {
      tickRef.current += 1;

      /* spawn air particles when airflow is active */
      const airflow = ph(progressRef2.current, 6);
      if (airflow > 0.2 && Math.random() < airflow * 0.55) {
        const cx = dim.W / 2;
        const cy = dim.H / 2;
        const UW = Math.min(dim.W, dim.H) / 580 * 230;
        const UH = Math.min(dim.W, dim.H) / 580 * 160;
        particleRef.current.push({
          x: cx - UW/2 + 20 + Math.random() * (UW - 40),
          y: cy + UH/2 + Math.random()*10,
          vx: (Math.random()-0.5)*0.8,
          vy: 0.6 + Math.random()*1.2,
          life: 60 + Math.random()*40,
          maxLife: 100,
          size: 2 + Math.random()*3,
        });
      }

      /* update particles */
      particleRef.current = particleRef.current
        .map(p => ({ ...p, x: p.x+p.vx, y: p.y+p.vy, life: p.life-1 }))
        .filter(p => p.life > 0)
        .slice(-120); /* cap */

      setTick(tickRef.current);
      setParticles([...particleRef.current]);
      progressRef2.current = progressRef2.current; /* updated via closure below */
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
    // eslint-disable-next-line
  }, [dim]);

  /* GSAP + Lenis */
  useEffect(() => {
    let cleanedUp = false;
    const fns: (()=>void)[] = [];

    async function init() {
      const { gsap }          = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      const Lenis             = (await import('lenis')).default;
      if (cleanedUp) return;

      gsap.registerPlugin(ScrollTrigger);
      const lenis = new Lenis({
        duration: 1.3,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10*t)),
      });
      lenis.on('scroll', ScrollTrigger.update);

      let raf2: number;
      const tick2 = (time: number) => { lenis.raf(time*1000); raf2 = requestAnimationFrame(tick2); };
      raf2 = requestAnimationFrame(tick2);
      gsap.ticker.lagSmoothing(0);

      const trigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.2,
        onUpdate: self => {
          setProgress(self.progress);
          setActiveStep(Math.min(Math.floor(self.progress * STEPS.length), STEPS.length-1));
        },
      });

      fns.push(() => { trigger.kill(); cancelAnimationFrame(raf2); lenis.destroy(); });
    }

    init();
    return () => { cleanedUp = true; fns.forEach(f=>f()); };
  }, []);

  const state = buildState(progress, tick, dim.W, dim.H, particles);

  return (
    <div ref={sectionRef} className="ac-animation-section">
      <div className="ac-animation__scroll-track">
        <div className="ac-animation__sticky">

          {/* Step indicator */}
          <div className="ac-animation__progress">
            {STEPS.map((step, i) => (
              <div key={step.id}
                className={`ac-animation__progress-step ${i === activeStep ? 'active' : ''}`}>
                <div className="ac-animation__progress-dot"/>
                {step.label}
              </div>
            ))}
          </div>

          {/* SVG stage */}
          <div ref={wrapRef} className="ac-animation__canvas-wrap">
            <Scene st={state}/>
          </div>

          {/* Top label */}
          <div style={{
            position:'absolute', top:'36px', left:'50%', transform:'translateX(-50%)',
            fontFamily:'var(--font-mono)', fontSize:'.62rem', letterSpacing:'.22em',
            textTransform:'uppercase', color:'var(--gray-mid)', pointerEvents:'none',
          }}>
            SCROLL TO OPEN
          </div>

          {/* Bottom pills */}
          <div style={{
            position:'absolute', bottom:'28px', left:'50%', transform:'translateX(-50%)',
            display:'flex', gap:'7px', alignItems:'center',
          }}>
            {STEPS.map((_,i)=>(
              <div key={i} style={{
                height:'2px', borderRadius:'1px',
                width: i===activeStep ? '28px' : '8px',
                background: i<=activeStep ? '#fff' : 'rgba(255,255,255,0.15)',
                transition:'width .35s ease, background .3s ease',
              }}/>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}