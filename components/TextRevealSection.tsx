'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

/* ── Block data ─────────────────────────────────────────────── */
const blocks = [
  {
    num: '01',
    title: 'ENERGY EFFICIENCY',
    tag: 'SEER 28+',
    body: 'Our systems achieve an industry-leading SEER rating of 28+. Inverter-driven compressors modulate output in real time — consuming only the exact energy needed, reducing electricity bills by up to 60% versus legacy installations.',
    stat: '60%',
    statLabel: 'energy saved',
  },
  {
    num: '02',
    title: 'SMART SENSORS',
    tag: 'AI DRIVEN',
    body: 'Eight distributed AI micro-sensors continuously map room temperature, humidity, and occupancy. The neural scheduler predicts load 30 minutes ahead, pre-cooling spaces before you need it — invisible, frictionless comfort.',
    stat: '8',
    statLabel: 'sensor nodes',
  },
  {
    num: '03',
    title: 'PRECISION ENGINEERING',
    tag: '±0.1°C',
    body: 'Every Arctic Chill unit is calibrated to ±0.1°C tolerance. CNC-machined fins, hermetically sealed compressor chambers, and military-spec refrigerant lines eliminate vibration and noise below 19 dB — quieter than a library.',
    stat: '19dB',
    statLabel: 'noise floor',
  },
];

/* ── Canvas drawing helpers ─────────────────────────────────── */
function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function drawEnergy(ctx: CanvasRenderingContext2D, W: number, H: number, t: number) {
  const cx = W / 2;
  const cy = H / 2;
  ctx.clearRect(0, 0, W, H);
  const now = Date.now() / 1000;

  ctx.save();
  ctx.strokeStyle = `rgba(255,255,255,${lerp(0, 0.12, t)})`;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(cx, cy, Math.min(W, H) * 0.4, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  for (let i = 0; i < 4; i++) {
    const phase = (now * 0.55 + i * 0.85) % 1;
    const r = phase * Math.min(W, H) * 0.38;
    const alpha = lerp(0, (1 - phase) * 0.3, t);
    ctx.save();
    ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  ctx.save();
  ctx.globalAlpha = lerp(0, 1, t);
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  const s = Math.min(W, H) * 0.16;
  ctx.beginPath();
  ctx.moveTo(cx + s * 0.22, cy - s);
  ctx.lineTo(cx - s * 0.12, cy + s * 0.05);
  ctx.lineTo(cx + s * 0.1, cy + s * 0.05);
  ctx.lineTo(cx - s * 0.22, cy + s);
  ctx.stroke();
  ctx.restore();

  const bars = [0.38, 0.55, 0.72, 0.52, 0.91, 0.64, 0.4];
  const barW = W * 0.055;
  const barMaxH = H * 0.2;
  const startX = cx - (bars.length * barW * 1.4) / 2;
  const baseY = H * 0.84;
  bars.forEach((h, i) => {
    const bh = barMaxH * h * Math.max(0, Math.min(1, t * 2.2 - i * 0.1));
    ctx.save();
    ctx.globalAlpha = lerp(0, i === 4 ? 0.85 : 0.22, t);
    ctx.fillStyle = '#fff';
    ctx.fillRect(startX + i * barW * 1.4, baseY - bh, barW, bh);
    ctx.restore();
  });

  ctx.save();
  ctx.globalAlpha = lerp(0, 1, t);
  ctx.fillStyle = '#555';
  ctx.font = `${Math.max(9, W * 0.026)}px 'Space Mono', monospace`;
  ctx.textAlign = 'center';
  ctx.fillText('CONSUMPTION INDEX', cx, baseY + 18);
  ctx.restore();
}

function drawSensors(ctx: CanvasRenderingContext2D, W: number, H: number, t: number) {
  const cx = W / 2;
  const cy = H / 2;
  ctx.clearRect(0, 0, W, H);
  const now = Date.now() / 1000;

  ctx.save();
  ctx.strokeStyle = `rgba(255,255,255,${lerp(0, 0.05, t)})`;
  ctx.lineWidth = 1;
  const step = W / 6;
  for (let x = 0; x <= W; x += step) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
  }
  for (let y = 0; y <= H; y += step) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }
  ctx.restore();

  const nodes = [
    { x: 0.2, y: 0.2 }, { x: 0.8, y: 0.18 }, { x: 0.14, y: 0.58 },
    { x: 0.86, y: 0.54 }, { x: 0.5, y: 0.14 }, { x: 0.5, y: 0.8 },
    { x: 0.26, y: 0.84 }, { x: 0.77, y: 0.82 },
  ];

  nodes.forEach((a, i) => {
    nodes.forEach((b, j) => {
      if (j <= i) return;
      const dist = Math.hypot((a.x - b.x) * W, (a.y - b.y) * H);
      if (dist > W * 0.44) return;
      ctx.save();
      ctx.globalAlpha = lerp(0, 0.1, t);
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.moveTo(a.x * W, a.y * H);
      ctx.lineTo(b.x * W, b.y * H);
      ctx.stroke();
      ctx.restore();
    });
  });

  nodes.forEach((pos, i) => {
    const nx = pos.x * W;
    const ny = pos.y * H;
    const pulse = Math.sin(now * 2.1 + i * 0.9) * 0.5 + 0.5;
    const nodeT = Math.max(0, Math.min(1, t * 2.2 - i * 0.12));

    ctx.save();
    ctx.globalAlpha = pulse * lerp(0, 0.38, nodeT);
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(nx, ny, 10 + pulse * 13, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = lerp(0, 1, nodeT);
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(nx, ny, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = lerp(0, 0.55, nodeT);
    ctx.fillStyle = '#888';
    ctx.font = `${Math.max(8, W * 0.022)}px 'Space Mono', monospace`;
    ctx.textAlign = 'center';
    ctx.fillText(`S${String(i + 1).padStart(2, '0')}`, nx, ny - 14);
    ctx.restore();
  });

  ctx.save();
  ctx.globalAlpha = lerp(0, 1, t);
  ctx.strokeStyle = 'rgba(255,255,255,0.14)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(cx, cy, Math.min(W, H) * 0.11, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#fff';
  ctx.font = `bold ${Math.max(11, W * 0.034)}px 'Space Mono', monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('AI', cx, cy);
  ctx.restore();
}

function drawPrecision(ctx: CanvasRenderingContext2D, W: number, H: number, t: number) {
  const cx = W / 2;
  const cy = H / 2;
  ctx.clearRect(0, 0, W, H);
  const now = Date.now() / 1000;

  [0.38, 0.26, 0.14].forEach((r, i) => {
    const radius = Math.min(W, H) * r;
    ctx.save();
    ctx.strokeStyle = `rgba(255,255,255,${lerp(0, 0.1 + i * 0.07, t)})`;
    ctx.lineWidth = 1;
    if (i === 0) ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.arc(cx, cy, radius * lerp(0.3, 1, t), 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  });

  const outerR = Math.min(W, H) * 0.38;
  for (let i = 0; i < 36; i++) {
    const angle = (i / 36) * Math.PI * 2;
    const isMajor = i % 9 === 0;
    const isMid = i % 3 === 0;
    const len = isMajor ? 13 : isMid ? 7 : 3;
    ctx.save();
    ctx.globalAlpha = lerp(0, isMajor ? 0.7 : 0.28, t);
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = isMajor ? 1.5 : 0.7;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * outerR, cy + Math.sin(angle) * outerR);
    ctx.lineTo(cx + Math.cos(angle) * (outerR - len), cy + Math.sin(angle) * (outerR - len));
    ctx.stroke();
    ctx.restore();
  }

  const cross = Math.min(W, H) * 0.42;
  ctx.save();
  ctx.globalAlpha = lerp(0, 0.18, t);
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 0.8;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(cx - cross, cy); ctx.lineTo(cx + cross, cy);
  ctx.moveTo(cx, cy - cross); ctx.lineTo(cx, cy + cross);
  ctx.stroke();
  ctx.restore();

  const needleAngle = now * 0.38;
  const needleLen = Math.min(W, H) * 0.29;
  ctx.save();
  ctx.globalAlpha = lerp(0, 0.9, t);
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(needleAngle) * needleLen, cy + Math.sin(needleAngle) * needleLen);
  ctx.stroke();
  ctx.globalAlpha = lerp(0, 0.2, t);
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx - Math.cos(needleAngle) * needleLen * 0.35, cy - Math.sin(needleAngle) * needleLen * 0.35);
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.globalAlpha = lerp(0, 1, t);
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(cx, cy, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const reading = (19.0 + Math.sin(now * 0.65) * 0.05).toFixed(2);
  ctx.save();
  ctx.globalAlpha = lerp(0, 1, t);
  ctx.fillStyle = '#fff';
  ctx.font = `bold ${Math.max(13, W * 0.044)}px 'Space Mono', monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`${reading} dB`, cx, cy + Math.min(W, H) * 0.2);
  ctx.fillStyle = '#555';
  ctx.font = `${Math.max(8, W * 0.024)}px 'Space Mono', monospace`;
  ctx.fillText('NOISE FLOOR', cx, cy + Math.min(W, H) * 0.28);
  ctx.restore();
}

const DRAWERS = [drawEnergy, drawSensors, drawPrecision];

/* ── Inline Canvas for each block ───────────────────────────── */
function BlockCanvas({ index, progress }: { index: number; progress: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const progressRef = useRef(progress);

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const p = canvas.parentElement!;
      canvas.width = p.clientWidth * window.devicePixelRatio;
      canvas.height = p.clientHeight * window.devicePixelRatio;
      canvas.style.width = '100%';
      canvas.style.height = '100%';
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas.parentElement!);

    const draw = DRAWERS[index];

    const loop = () => {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const w = canvas.parentElement!.clientWidth;
        const h = canvas.parentElement!.clientHeight;
        draw(ctx, w, h, progressRef.current);
      }
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, [index]);

  return <canvas ref={canvasRef} style={{ display: 'block', width: '100%', height: '100%' }} />;
}

/* ── Single block row ───────────────────────────────────────── */
function BlockRow({ block, index }: { block: typeof blocks[0]; index: number }) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  const rafRef = useRef<number>(0);
  const targetProgress = useRef(0);
  const currentProgress = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const el = rowRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const winH = window.innerHeight;

      // Progress: 0 when block enters bottom, 1 when block center hits 40% from top
      const p = Math.max(0, Math.min(1, (winH - rect.top) / (winH * 0.65)));
      targetProgress.current = p;
      setVisible(p > 0.05);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const tick = () => {
      const diff = targetProgress.current - currentProgress.current;
      if (Math.abs(diff) > 0.001) {
        currentProgress.current += diff * 0.08;
        setProgress(currentProgress.current);
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Alternate layout: even = canvas left, odd = canvas right
  const isEven = index % 2 === 0;

  return (
    <div
      ref={rowRef}
      className={`trs-row ${visible ? 'trs-row--visible' : ''} ${isEven ? 'trs-row--normal' : 'trs-row--reversed'}`}
      style={{ '--row-progress': progress } as React.CSSProperties}
    >
      {/* Canvas panel */}
      <div className="trs-row__canvas-wrap">
        <BlockCanvas index={index} progress={progress} />

        {/* Overlay bottom */}
        <div className="trs-row__overlay">
          <span className="trs-overlay-tag">{block.tag}</span>
          <div className="trs-overlay-stat">
            <span className="trs-stat-num">{block.stat}</span>
            <span className="trs-stat-lbl">{block.statLabel}</span>
          </div>
        </div>

        {/* Corner decoration */}
        <div className="trs-row__corner trs-row__corner--tl" />
        <div className="trs-row__corner trs-row__corner--br" />
      </div>

      {/* Text panel */}
      <div className="trs-row__text">
        <div className="trs-row__text-inner">
          <div className="trs-row__top">
            <span className="trs-block-num">{block.num}</span>
            <span className="trs-block-tag">{block.tag}</span>
          </div>
          <h3 className="trs-block-title">{block.title}</h3>
          <p className="trs-block-body">{block.body}</p>
          <div className="trs-block-bar">
            <div
              className="trs-block-bar-fill"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Main export ────────────────────────────────────────────── */
export default function TextRevealSection() {
  return (
    <section className="trs-section">
      {/* Section header */}
      <div className="trs-header container">
        <span className="label">CORE TECHNOLOGY</span>
        <h2 className="glitch" data-text="BUILT DIFFERENT.">
          BUILT DIFFERENT.
        </h2>
        <p>
          Three pillars define every Arctic Chill installation. Not marketing —
          measurable, verifiable engineering decisions that you feel on day one.
        </p>
      </div>

      {/* Blocks */}
      <div className="trs-blocks container">
        {blocks.map((block, i) => (
          <BlockRow key={block.num} block={block} index={i} />
        ))}
      </div>

      <style>{`
        /* ── Section ──────────────────────────────────────── */
        .trs-section {
          padding: clamp(80px, 10vw, 140px) 0;
          overflow: hidden;
        }

        .trs-header {
          margin-bottom: clamp(60px, 8vw, 100px);
        }
        .trs-header h2 { margin: 16px 0 16px; }
        .trs-header p  { max-width: 55ch; }

        /* ── Blocks container ─────────────────────────────── */
        .trs-blocks {
          display: flex;
          flex-direction: column;
          gap: clamp(48px, 8vw, 100px);
        }

        /* ── Single row ───────────────────────────────────── */
        .trs-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(24px, 4vw, 64px);
          align-items: center;
          opacity: 0;
          transform: translateY(40px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }

        .trs-row--visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* Reversed layout for odd blocks */
        .trs-row--reversed {
          direction: rtl;
        }
        .trs-row--reversed > * {
          direction: ltr;
        }

        /* ── Canvas panel ─────────────────────────────────── */
        .trs-row__canvas-wrap {
          position: relative;
          aspect-ratio: 1 / 1;
          background: #090909;
          border: 1px solid rgba(255,255,255,0.1);
          overflow: hidden;
          transition: border-color 0.5s;
        }

        .trs-row--visible .trs-row__canvas-wrap {
          border-color: rgba(255,255,255,0.2);
        }

        /* Corner accents */
        .trs-row__corner {
          position: absolute;
          width: 16px;
          height: 16px;
          border-color: rgba(255,255,255,0.5);
          border-style: solid;
          transition: opacity 0.5s;
          opacity: 0;
        }
        .trs-row--visible .trs-row__corner { opacity: 1; }

        .trs-row__corner--tl {
          top: 10px; left: 10px;
          border-width: 1px 0 0 1px;
        }
        .trs-row__corner--br {
          bottom: 10px; right: 10px;
          border-width: 0 1px 1px 0;
        }

        /* Overlay stat */
        .trs-row__overlay {
          position: absolute;
          bottom: 16px;
          left: 18px;
          right: 18px;
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          pointer-events: none;
        }

        .trs-overlay-tag {
          font-family: var(--font-mono);
          font-size: 0.6rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.38);
          border: 1px solid rgba(255,255,255,0.1);
          padding: 4px 9px;
        }

        .trs-overlay-stat { text-align: right; }

        .trs-stat-num {
          display: block;
          font-family: var(--font-mono);
          font-size: 1.4rem;
          font-weight: 700;
          line-height: 1;
          color: #fff;
        }

        .trs-stat-lbl {
          font-family: var(--font-mono);
          font-size: 0.55rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.35);
        }

        /* ── Text panel ───────────────────────────────────── */
        .trs-row__text {
          display: flex;
          align-items: center;
        }

        .trs-row__text-inner {
          width: 100%;
        }

        .trs-row__top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
        }

        .trs-block-num {
          font-family: var(--font-mono);
          font-size: 0.66rem;
          letter-spacing: 0.18em;
          color: rgba(255,255,255,0.2);
        }

        .trs-block-tag {
          font-family: var(--font-mono);
          font-size: 0.6rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.5);
          border: 1px solid rgba(255,255,255,0.15);
          padding: 3px 8px;
        }

        .trs-block-title {
          font-family: var(--font-mono);
          font-size: clamp(1.2rem, 2.5vw, 1.7rem);
          font-weight: 700;
          margin-bottom: 18px;
          color: #fff;
          letter-spacing: -0.01em;
          opacity: 0;
          transform: translateX(-12px);
          transition: opacity 0.6s 0.15s ease, transform 0.6s 0.15s ease;
        }

        .trs-row--reversed .trs-block-title {
          transform: translateX(12px);
        }

        .trs-row--visible .trs-block-title {
          opacity: 1;
          transform: translateX(0);
        }

        .trs-block-body {
          font-size: clamp(0.88rem, 1.2vw, 0.95rem);
          line-height: 1.85;
          color: rgba(170,170,170,0.75);
          max-width: 48ch;
          opacity: 0;
          transition: opacity 0.6s 0.3s ease;
        }

        .trs-row--visible .trs-block-body { opacity: 1; }

        /* Progress bar */
        .trs-block-bar {
          height: 1px;
          background: rgba(255,255,255,0.06);
          margin-top: 28px;
          overflow: hidden;
        }

        .trs-block-bar-fill {
          height: 100%;
          background: #fff;
          transition: width 0.04s linear;
        }

        /* ── Responsive ───────────────────────────────────── */
        @media (max-width: 760px) {
          .trs-row {
            grid-template-columns: 1fr;
          }

          .trs-row--reversed {
            direction: ltr;
          }

          .trs-row__canvas-wrap {
            aspect-ratio: 4 / 3;
          }
        }
      `}</style>
    </section>
  );
}