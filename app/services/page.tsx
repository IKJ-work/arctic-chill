'use client';

import { useEffect, useRef, useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

/* ─────────────── DATA ──────────────────────────────────────── */
const services = [
  {
    icon: '⬡',
    num: '01',
    title: 'Precision Installation',
    description:
      'Full site survey, load calculation, and CAD-modelled placement before a single bracket is drilled. We size every unit to the exact BTU requirement of your space — no guesswork, no oversizing.',
    price: 'From PKR 8,500',
    features: ['Load calculation report', 'CAD layout plan', '3-year labour warranty', 'Same-day commissioning'],
    acLayer: 'OUTER CASING',
    acPart: 'Precision-fitted housing calibrated to ±0.1mm',
  },
  {
    icon: '◈',
    num: '02',
    title: 'Smart Maintenance',
    description:
      'Annual contract covering two full system services per year. Our 40-point diagnostic checklist catches degradation before it becomes failure. Includes remote monitoring via the Arctic Chill app.',
    price: 'From PKR 4,200 / yr',
    features: ['40-point diagnostic', 'Remote monitoring', 'Filter replacement', 'Priority response'],
    acLayer: 'FRONT GRILLE & FILTER',
    acPart: 'Multi-layer filtration system, inspected at every service',
  },
  {
    icon: '◉',
    num: '03',
    title: 'Emergency Repair',
    description:
      'When it breaks at 2am in July, we answer. Our rapid-response fleet carries over 800 SKUs of spare parts. Average time-to-fix: 87 minutes from your call.',
    price: 'From PKR 2,000',
    features: ['24/7 availability', '800+ parts in-van', '87 min avg fix time', 'No call-out surcharge'],
    acLayer: 'FAN & MOTOR ASSEMBLY',
    acPart: '800+ spare SKUs carried in-fleet for immediate replacement',
  },
  {
    icon: '◎',
    num: '04',
    title: 'Energy Audit',
    description:
      'Full thermal imaging and energy-consumption analysis. We model potential savings with precise ROI timelines — typically 18-24 months payback.',
    price: 'From PKR 6,000',
    features: ['Thermal imaging', 'Energy consumption report', 'ROI modelling', 'Upgrade roadmap'],
    acLayer: 'EVAPORATOR COIL',
    acPart: 'Thermal-imaged for hotspots and refrigerant charge verification',
  },
  {
    icon: '◑',
    num: '05',
    title: 'Enterprise Deployment',
    description:
      'End-to-end VRF and chiller system design, procurement, installation, and ongoing managed services — under one contract, one point of contact.',
    price: 'Custom quote',
    features: ['VRF & chiller design', 'BMS integration', 'Dedicated account engineer', 'SLA-backed uptime'],
    acLayer: 'COMPRESSOR CORE',
    acPart: 'Industrial-grade compressor units for multi-floor deployments',
  },
];

const processSteps = [
  { step: '01', title: 'You Call', desc: 'A real engineer picks up, 24/7. Not a bot.' },
  { step: '02', title: 'Site Survey', desc: 'We visit, measure, model. Precise scope agreed in writing.' },
  { step: '03', title: 'Installation', desc: 'Trained team, clean job, zero mess left behind.' },
  { step: '04', title: 'Commissioning', desc: 'Full test, remote monitoring activated, handover complete.' },
];

/* ─────────────── HOOK ──────────────────────────────────────── */
function useInView(ref: React.RefObject<HTMLElement>, threshold = 0.15) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref, threshold]);
  return inView;
}

/* ─────────────── AC EXPLODED DIAGRAM ──────────────────────── */
/**
 * Draws a realistic-ish split AC indoor unit in blueprint style.
 * layerProgress: 0-5, how many layers are revealed (float for animation).
 */
function drawACUnit(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  layerProgress: number, // 0..5
  t: number,
) {
  ctx.clearRect(0, 0, W, H);

  const cx = W * 0.5;
  const cy = H * 0.5;

  // Unit dimensions (blueprint coordinate system)
  const uw = W * 0.72;  // unit width
  const uh = H * 0.38;  // unit height
  const ux = cx - uw / 2;
  const uy = cy - uh / 2;
  const r = uh * 0.12;  // corner radius

  // Helper: alpha for each layer (0=outer casing ... 4=compressor)
  // 🔁 REPLACED FUNCTION (step 1)
  const la = (layer: number) => {
    return layerProgress >= layer ? 1 : 0;
  };

  /* ── LAYER 0: OUTER CASING ─────────────────────────── */
  if (la(0) > 0) {
    ctx.save();
    ctx.globalAlpha = la(0);

    // Shadow
    ctx.shadowColor = 'rgba(255,255,255,0.06)';
    ctx.shadowBlur = 40;

    // Body
    ctx.strokeStyle = 'rgba(255,255,255,0.55)';
    ctx.lineWidth = 1.5;
    ctx.fillStyle = 'rgba(255,255,255,0.03)';
    ctx.beginPath();
    ctx.moveTo(ux + r, uy);
    ctx.lineTo(ux + uw - r, uy);
    ctx.quadraticCurveTo(ux + uw, uy, ux + uw, uy + r);
    ctx.lineTo(ux + uw, uy + uh - r);
    ctx.quadraticCurveTo(ux + uw, uy + uh, ux + uw - r, uy + uh);
    ctx.lineTo(ux + r, uy + uh);
    ctx.quadraticCurveTo(ux, uy + uh, ux, uy + uh - r);
    ctx.lineTo(ux, uy + r);
    ctx.quadraticCurveTo(ux, uy, ux + r, uy);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Top seam line
    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.lineWidth = 0.8;
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(ux + r, uy + uh * 0.14);
    ctx.lineTo(ux + uw - r, uy + uh * 0.14);
    ctx.stroke();

    // Mounting bracket indicators
    [-0.25, 0, 0.25].forEach((off) => {
      ctx.strokeStyle = 'rgba(255,255,255,0.25)';
      ctx.lineWidth = 1;
      const bx = cx + off * uw;
      ctx.beginPath();
      ctx.moveTo(bx - 8, uy - 2);
      ctx.lineTo(bx - 8, uy - 14);
      ctx.lineTo(bx + 8, uy - 14);
      ctx.lineTo(bx + 8, uy - 2);
      ctx.stroke();
    });

    // Dimension arrows top
    ctx.strokeStyle = 'rgba(255,255,255,0.15)';
    ctx.lineWidth = 0.6;
    ctx.setLineDash([3, 4]);
    ctx.beginPath();
    ctx.moveTo(ux, uy - 28);
    ctx.lineTo(ux + uw, uy - 28);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(255,255,255,0.3)';
    ctx.font = `${Math.max(8, W * 0.018)}px 'Space Mono', monospace`;
    ctx.textAlign = 'center';
    ctx.fillText(`${Math.round(uw)}mm`, cx, uy - 34);

    // Label
    drawLayerLabel(ctx, W, H, 0, 'OUTER CASING', la(0), t);
    ctx.restore();
  }

  /* ── LAYER 1: FRONT GRILLE ─────────────────────────── */
  if (la(1) > 0) {
    ctx.save();
    ctx.globalAlpha = la(1);

    const grille_y = uy + uh * 0.18;
    const grille_h = uh * 0.42;
    const grille_x = ux + uw * 0.06;
    const grille_w = uw * 0.88;
    const slats = 14;

    // Grille border
    ctx.strokeStyle = 'rgba(255,255,255,0.4)';
    ctx.lineWidth = 1;
    ctx.strokeRect(grille_x, grille_y, grille_w, grille_h);

    // Horizontal slats
    for (let s = 0; s < slats; s++) {
      const sy = grille_y + (s / slats) * grille_h;
      const slat_alpha = 0.12 + 0.1 * Math.sin(t * 1.4 + s * 0.2);
      ctx.strokeStyle = `rgba(255,255,255,${slat_alpha})`;
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.moveTo(grille_x + 4, sy);
      ctx.lineTo(grille_x + grille_w - 4, sy);
      ctx.stroke();
    }

    // Vane angle indicators
    const vane_angle = Math.sin(t * 0.6) * 0.18;
    ctx.strokeStyle = 'rgba(255,255,255,0.5)';
    ctx.lineWidth = 1.5;
    [0.25, 0.5, 0.75].forEach((px) => {
      const vx = grille_x + grille_w * px;
      const vy = grille_y + grille_h * 0.5;
      ctx.save();
      ctx.translate(vx, vy);
      ctx.rotate(vane_angle);
      ctx.beginPath();
      ctx.moveTo(0, -grille_h * 0.35);
      ctx.lineTo(0, grille_h * 0.35);
      ctx.stroke();
      ctx.restore();
    });

    // Filter indicator
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    ctx.fillRect(grille_x + 2, grille_y + 2, grille_w - 4, grille_h * 0.08);
    ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    ctx.lineWidth = 0.5;
    ctx.strokeRect(grille_x + 2, grille_y + 2, grille_w - 4, grille_h * 0.08);

    drawLayerLabel(ctx, W, H, 1, 'GRILLE / FILTER', la(1), t);
    ctx.restore();
  }

  /* ── LAYER 2: FAN ASSEMBLY ─────────────────────────── */
  if (la(2) > 0) {
    ctx.save();
    ctx.globalAlpha = la(2);

    const fan_cx = cx;
    const fan_cy = cy + uh * 0.04;
    const fan_r = uh * 0.3;
    const blades = 7;
    const fanAngle = t * 1.8 * la(2);

    // Fan housing ring
    ctx.strokeStyle = 'rgba(255,255,255,0.3)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(fan_cx, fan_cy, fan_r + 8, 0, Math.PI * 2);
    ctx.stroke();

    // Blades
    for (let b = 0; b < blades; b++) {
      const ba = (b / blades) * Math.PI * 2 + fanAngle;
      ctx.save();
      ctx.translate(fan_cx, fan_cy);
      ctx.rotate(ba);
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.strokeStyle = 'rgba(255,255,255,0.35)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(
        fan_r * 0.3, -fan_r * 0.15,
        fan_r * 0.8, -fan_r * 0.3,
        fan_r, 0
      );
      ctx.bezierCurveTo(
        fan_r * 0.8, fan_r * 0.08,
        fan_r * 0.3, fan_r * 0.04,
        0, 0
      );
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // Hub
    ctx.fillStyle = '#111';
    ctx.strokeStyle = 'rgba(255,255,255,0.5)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(fan_cx, fan_cy, uh * 0.038, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // RPM readout animation
    const rpm = Math.round(1200 + Math.sin(t * 0.5) * 80);
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.font = `${Math.max(7, W * 0.016)}px 'Space Mono', monospace`;
    ctx.textAlign = 'center';
    ctx.fillText(`${rpm} RPM`, fan_cx, fan_cy + fan_r + 20);

    drawLayerLabel(ctx, W, H, 2, 'FAN MOTOR', la(2), t);
    ctx.restore();
  }

  /* ── LAYER 3: EVAPORATOR COIL ──────────────────────── */
  if (la(3) > 0) {
    ctx.save();
    ctx.globalAlpha = la(3);

    const coil_x = ux + uw * 0.06;
    const coil_y = uy + uh * 0.6;
    const coil_w = uw * 0.88;
    const coil_h = uh * 0.3;
    const rows = 3;
    const cols = 22;

    // Coil background
    ctx.fillStyle = 'rgba(255,255,255,0.02)';
    ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    ctx.lineWidth = 0.8;
    ctx.strokeRect(coil_x, coil_y, coil_w, coil_h);

    // Fins
    for (let c = 0; c < cols; c++) {
      const fx = coil_x + (c / cols) * coil_w;
      const heat = Math.sin(t * 0.8 + c * 0.4) * 0.5 + 0.5;
      ctx.strokeStyle = `rgba(255,255,255,${0.06 + heat * 0.12})`;
      ctx.lineWidth = (coil_w / cols) * 0.7;
      ctx.beginPath();
      ctx.moveTo(fx, coil_y + 2);
      ctx.lineTo(fx, coil_y + coil_h - 2);
      ctx.stroke();
    }

    // Refrigerant tubes
    for (let row = 0; row < rows; row++) {
      const ty = coil_y + ((row + 0.5) / rows) * coil_h;
      ctx.strokeStyle = `rgba(255,255,255,0.35)`;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(coil_x + 4, ty);
      ctx.lineTo(coil_x + coil_w - 4, ty);
      ctx.stroke();

      // Flow direction arrows
      for (let a = 0; a < 4; a++) {
        const ax = coil_x + coil_w * ((a + 0.5) / 4);
        const dir = row % 2 === 0 ? 1 : -1;
        const flowPhase = (t * 0.4 * dir + a * 0.3) % 1;
        const arrowX = coil_x + coil_w * 0.1 + flowPhase * coil_w * 0.8;
        ctx.fillStyle = `rgba(255,255,255,${0.4 * (1 - Math.abs(flowPhase - 0.5) * 2)})`;
        ctx.beginPath();
        ctx.moveTo(arrowX, ty - 4 * dir);
        ctx.lineTo(arrowX + 5 * dir, ty);
        ctx.lineTo(arrowX, ty + 4 * dir);
        ctx.fill();
      }
    }

    // Temp readout
    const temp = (18.4 + Math.sin(t * 0.3) * 0.3).toFixed(1);
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.font = `${Math.max(7, W * 0.016)}px 'Space Mono', monospace`;
    ctx.textAlign = 'right';
    ctx.fillText(`${temp}°C EVAP`, coil_x + coil_w - 4, coil_y - 8);

    drawLayerLabel(ctx, W, H, 3, 'EVAPORATOR COIL', la(3), t);
    ctx.restore();
  }

  /* ── LAYER 4: PCB / ELECTRONICS ────────────────────── */
  if (la(4) > 0) {
    ctx.save();
    ctx.globalAlpha = la(4) * 0.85;

    const pcb_x = ux + uw * 0.72;
    const pcb_y = uy + uh * 0.18;
    const pcb_w = uw * 0.18;
    const pcb_h = uh * 0.6;

    // PCB board
    ctx.fillStyle = 'rgba(255,255,255,0.04)';
    ctx.strokeStyle = 'rgba(255,255,255,0.3)';
    ctx.lineWidth = 0.8;
    ctx.fillRect(pcb_x, pcb_y, pcb_w, pcb_h);
    ctx.strokeRect(pcb_x, pcb_y, pcb_w, pcb_h);

    // Traces
    const traces = [
      [[0.1, 0.15], [0.9, 0.15], [0.9, 0.35]],
      [[0.1, 0.45], [0.5, 0.45], [0.5, 0.75], [0.9, 0.75]],
      [[0.1, 0.65], [0.4, 0.65]],
    ];
    ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    ctx.lineWidth = 0.8;
    traces.forEach((trace) => {
      ctx.beginPath();
      trace.forEach(([tx, ty], i) => {
        const px = pcb_x + tx * pcb_w;
        const py = pcb_y + ty * pcb_h;
        i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      });
      ctx.stroke();
    });

    // Component pads
    [[0.3, 0.2], [0.6, 0.2], [0.3, 0.5], [0.6, 0.5], [0.3, 0.75], [0.6, 0.75]].forEach(([px, py], i) => {
      const pulse = Math.sin(t * 2 + i * 1.1) * 0.5 + 0.5;
      ctx.fillStyle = `rgba(255,255,255,${0.15 + pulse * 0.25})`;
      ctx.beginPath();
      ctx.arc(pcb_x + px * pcb_w, pcb_y + py * pcb_h, 3, 0, Math.PI * 2);
      ctx.fill();
    });

    // Label
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.font = `${Math.max(6, W * 0.014)}px 'Space Mono', monospace`;
    ctx.textAlign = 'center';
    ctx.save();
    ctx.translate(pcb_x + pcb_w / 2, pcb_y + pcb_h / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('PCB REV.3.2', 0, 0);
    ctx.restore();

    drawLayerLabel(ctx, W, H, 4, 'AI CONTROL PCB', la(4), t);
    ctx.restore();
  }

  /* ── CROSS-SECTION ANNOTATION LINES ─────────────────── */
  if (layerProgress > 0.3) {
    ctx.save();
    ctx.globalAlpha = Math.min(1, (layerProgress - 0.3) * 0.5);
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 0.5;
    ctx.setLineDash([2, 6]);
    // vertical center guide
    ctx.beginPath();
    ctx.moveTo(cx, uy - 40);
    ctx.lineTo(cx, uy + uh + 40);
    ctx.stroke();
    // horizontal center guide
    ctx.beginPath();
    ctx.moveTo(ux - 40, cy);
    ctx.lineTo(ux + uw + 40, cy);
    ctx.stroke();
    ctx.restore();
  }
}

/* Draw floating label for each layer */
function drawLayerLabel(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  layer: number,
  label: string,
  alpha: number,
  t: number,
) {
  const positions = [
    { x: W * 0.05, y: H * 0.12 },  // 0 outer casing - top left
    { x: W * 0.05, y: H * 0.38 },  // 1 grille - left
    { x: W * 0.5,  y: H * 0.88 },  // 2 fan - bottom
    { x: W * 0.05, y: H * 0.72 },  // 3 coil - bottom left
    { x: W * 0.82, y: H * 0.12 },  // 4 PCB - top right
  ];

  const pos = positions[layer];
  if (!pos) return;

  ctx.save();
  // 🔁 REPLACED LINE (step 2)
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#fff';
  ctx.font = `${Math.max(7, W * 0.016)}px 'Space Mono', monospace`;
  ctx.textAlign = layer === 4 ? 'right' : layer === 2 ? 'center' : 'left';
  ctx.fillText(`// ${label}`, pos.x, pos.y);
  ctx.restore();
}

/* ─────────────── AC DIAGRAM SECTION ───────────────────────── */
function ACDiagramSection({ activeLayer }: { activeLayer: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const layerRef = useRef(activeLayer);

  useEffect(() => { layerRef.current = activeLayer; }, [activeLayer]);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const resize = () => {
      const p = canvas.parentElement!;
      canvas.width = p.clientWidth;
      canvas.height = p.clientHeight;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas.parentElement!);

    const draw = () => {
      const ctx = canvas.getContext('2d')!;
      const W = canvas.width, H = canvas.height;
      const t = Date.now() / 1000;
      drawACUnit(ctx, W, H, layerRef.current, t);
      rafRef.current = requestAnimationFrame(draw);
    };
    rafRef.current = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(rafRef.current); ro.disconnect(); };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ display: 'block', width: '100%', height: '100%' }}
    />
  );
}

/* ─────────────── SCROLL-DRIVEN SERVICE SECTION (UPDATED) ───── */
function ServicesExplodedSection() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [activeLayer, setActiveLayer] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const blockRefs = useRef<(HTMLDivElement | null)[]>([]);
  const isAutoScrolling = useRef(false);

  const targetLayer = useRef(0);
  const currentLayer = useRef(0);
  const [smoothLayer, setSmoothLayer] = useState(0);
  const rafRef = useRef<number>(0);

  // Auto-scroll active block into view
  useEffect(() => {
    const activeBlock = blockRefs.current[activeIndex];
    if (!activeBlock || isAutoScrolling.current) return;

    const rect = activeBlock.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const isFullyVisible = rect.top >= 80 && rect.bottom <= viewportHeight - 80;

    if (!isFullyVisible) {
      isAutoScrolling.current = true;
      activeBlock.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
      setTimeout(() => {
        isAutoScrolling.current = false;
      }, 500);
    }
  }, [activeIndex]);

  useEffect(() => {
    const onScroll = () => {
      if (isAutoScrolling.current) return;

      const winH = window.innerHeight;
      let best = 0;
      let bestScore = -Infinity;

      blockRefs.current.forEach((el, i) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const score = -Math.abs(center - winH * 0.42);
        if (score > bestScore) {
          bestScore = score;
          best = i;
        }
      });

      setActiveIndex(best);

      const el = blockRefs.current[best];
      if (el) {
        const rect = el.getBoundingClientRect();
        const p = Math.max(0, Math.min(1, (winH - rect.top) / (winH * 0.6)));
        targetLayer.current = best + p;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const tick = () => {
      const diff = targetLayer.current - currentLayer.current;
      if (Math.abs(diff) > 0.002) {
        currentLayer.current += diff * 0.07;
        setSmoothLayer(currentLayer.current);
        setActiveLayer(Math.round(currentLayer.current));
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div ref={wrapRef} className="se-wrap">
      {/* Sticky canvas */}
      <div className="se-sticky">
        <div
          className="se-canvas-box"
          style={{
            transform: `translateX(${(activeIndex - 2) * 6}%)`
          }}
        >
          {/* 🔁 REPLACED activeLayer prop (step 3) */}
          <ACDiagramSection activeLayer={activeLayer} />

          <div className="se-annotation">
            <div className="se-annotation__num">
              {String(activeIndex + 1).padStart(2, '0')}
            </div>
            <div className="se-annotation__layer">
              {services[activeIndex]?.acLayer}
            </div>
            <div className="se-annotation__part">
              {services[activeIndex]?.acPart}
            </div>
          </div>

          <div className="se-progress">
            {services.map((_, i) => (
              <div
                key={i}
                className={`se-progress__dot ${
                  i === activeIndex ? 'active' : i < activeIndex ? 'done' : ''
                }`}
              />
            ))}
          </div>

          <div className="se-blueprint-grid" />
        </div>
      </div>

      {/* Scrollable blocks */}
      <div className="se-blocks">
        {services.map((s, i) => (
          <div
            key={s.num}
            ref={(el) => { blockRefs.current[i] = el; }}
            className={`se-block ${i === activeIndex ? 'active' : ''}`}
          >
            <div className="se-block__inner">
              <div className="se-block__header">
                <span className="se-block__num">{s.num}</span>
                <span className="se-block__icon">{s.icon}</span>
              </div>
              <h3 className="se-block__title">{s.title}</h3>
              <p className="se-block__desc">{s.description}</p>

              <ul className="se-block__features">
                {s.features.map((f) => (
                  <li key={f}>
                    <span className="se-block__feat-arrow">→</span>
                    {f}
                  </li>
                ))}
              </ul>

              <div className="se-block__footer">
                <span className="se-block__price">{s.price}</span>
                <div className="se-block__bar">
                  <div
                    className="se-block__bar-fill"
                    style={{ width: i === activeIndex ? '100%' : '0%' }}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .se-wrap {
          display: grid;
          grid-template-columns: 1fr 1fr;
          max-width: var(--max-w);
          margin: 0 auto;
          padding: 0 clamp(20px,5vw,60px);
          gap: clamp(24px,4vw,60px);
          align-items: start;
        }

        /* sticky canvas col */
        .se-sticky {
          position: sticky;
          top: calc(var(--header-h) + 20px);
        }

        .se-canvas-box {
          position: relative;
          aspect-ratio: 1 / 1;
          background: #030303;
          border: 1px solid rgba(255,255,255,0.1);
          overflow: hidden;
          transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
          will-change: transform;
        }

        /* Blueprint crosshatch overlay */
        .se-blueprint-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px);
          background-size: 32px 32px;
          pointer-events: none;
        }

        /* annotation bottom */
        .se-annotation {
          position: absolute;
          bottom: 18px;
          left: 18px;
          right: 18px;
          pointer-events: none;
        }
        .se-annotation__num {
          font-family: var(--font-mono);
          font-size: 0.55rem;
          letter-spacing: 0.2em;
          color: rgba(255,255,255,0.2);
          margin-bottom: 4px;
        }
        .se-annotation__layer {
          font-family: var(--font-mono);
          font-size: 0.68rem;
          letter-spacing: 0.16em;
          color: rgba(255,255,255,0.65);
          margin-bottom: 3px;
        }
        .se-annotation__part {
          font-family: var(--font-mono);
          font-size: 0.58rem;
          letter-spacing: 0.08em;
          color: rgba(255,255,255,0.25);
        }

        /* dot progress */
        .se-progress {
          position: absolute;
          right: 14px;
          top: 50%;
          transform: translateY(-50%);
          display: flex;
          flex-direction: column;
          gap: 9px;
        }
        .se-progress__dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,0.25);
          transition: background 0.35s, border-color 0.35s;
        }
        .se-progress__dot.active {
          background: #fff;
          border-color: #fff;
        }
        .se-progress__dot.done {
          background: rgba(255,255,255,0.3);
          border-color: rgba(255,255,255,0.3);
        }

        /* scrollable blocks */
        .se-blocks {
          display: flex;
          flex-direction: column;
          gap: 3px;
        }

        .se-block {
          border: 1px solid rgba(255,255,255,0.06);
          background: #080808;
          transition: border-color 0.45s, background 0.45s, transform 0.3s ease;
        }
        .se-block.active {
          border-color: rgba(255,255,255,0.22);
          background: #111;
          transform: translateX(4px);
        }

        .se-block__inner {
          padding: clamp(24px,3.5vw,44px);
        }

        .se-block__header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 14px;
        }
        .se-block__num {
          font-family: var(--font-mono);
          font-size: 0.62rem;
          letter-spacing: 0.2em;
          color: rgba(255,255,255,0.18);
        }
        .se-block__icon {
          font-size: 1.1rem;
          color: rgba(255,255,255,0.2);
          transition: color 0.45s;
        }
        .se-block.active .se-block__icon {
          color: rgba(255,255,255,0.7);
        }

        .se-block__title {
          font-family: var(--font-mono);
          font-size: clamp(1rem, 1.8vw, 1.3rem);
          font-weight: 700;
          margin-bottom: 12px;
          color: rgba(255,255,255,0.22);
          transition: color 0.45s;
          letter-spacing: -0.01em;
        }
        .se-block.active .se-block__title { color: #fff; }

        .se-block__desc {
          font-size: 0.88rem;
          line-height: 1.8;
          color: rgba(170,170,170,0.28);
          max-width: 44ch;
          transition: color 0.45s;
          margin-bottom: 18px;
        }
        .se-block.active .se-block__desc { color: rgba(170,170,170,0.75); }

        .se-block__features {
          display: flex;
          flex-direction: column;
          gap: 7px;
          margin-bottom: 22px;
        }
        .se-block__features li {
          display: flex;
          align-items: center;
          gap: 10px;
          font-family: var(--font-mono);
          font-size: 0.7rem;
          letter-spacing: 0.06em;
          color: rgba(255,255,255,0.18);
          transition: color 0.45s;
        }
        .se-block.active .se-block__features li { color: rgba(255,255,255,0.55); }
        .se-block__feat-arrow {
          color: rgba(255,255,255,0.15);
          transition: color 0.45s;
        }
        .se-block.active .se-block__feat-arrow { color: rgba(255,255,255,0.5); }

        .se-block__footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }
        .se-block__price {
          font-family: var(--font-mono);
          font-size: 0.72rem;
          letter-spacing: 0.1em;
          color: rgba(255,255,255,0.2);
          transition: color 0.45s;
          white-space: nowrap;
        }
        .se-block.active .se-block__price { color: rgba(255,255,255,0.65); }

        .se-block__bar {
          flex: 1;
          height: 1px;
          background: rgba(255,255,255,0.05);
          overflow: hidden;
        }
        .se-block__bar-fill {
          height: 100%;
          background: #fff;
          transition: width 0.8s cubic-bezier(0.16,1,0.3,1);
        }

        @media (max-width: 820px) {
          .se-wrap {
            grid-template-columns: 1fr;
          }
          .se-sticky {
            position: relative;
            top: 0;
            margin-bottom: 32px;
          }
          .se-canvas-box {
            aspect-ratio: 4 / 3;
          }
        }
      `}</style>
    </div>
  );
}

/* ─────────────── PROCESS STEPS ─────────────────────────────── */
function ProcessStep({ item, index }: { item: typeof processSteps[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref as React.RefObject<HTMLElement>, 0.3);
  return (
    <div
      ref={ref}
      className={`ps-card ${inView ? 'ps-visible' : ''}`}
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <div className="ps-num">{item.step}</div>
      <div className="ps-connector" />
      <h3 className="ps-title">{item.title}</h3>
      <p className="ps-desc">{item.desc}</p>
    </div>
  );
}

/* ─────────────── HERO CANVAS ───────────────────────────────── */
function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const draw = () => {
      const ctx = canvas.getContext('2d')!;
      const W = canvas.width, H = canvas.height;
      const t = Date.now() / 1000;
      ctx.clearRect(0, 0, W, H);

      // Scanning line
      const scan = ((t * 0.18) % 1) * H;
      const sg = ctx.createLinearGradient(0, scan - 60, 0, scan + 60);
      sg.addColorStop(0, 'transparent');
      sg.addColorStop(0.5, 'rgba(255,255,255,0.035)');
      sg.addColorStop(1, 'transparent');
      ctx.fillStyle = sg;
      ctx.fillRect(0, scan - 60, W, 120);

      // Grid
      for (let x = 0; x < W; x += 40) {
        ctx.strokeStyle = 'rgba(255,255,255,0.025)';
        ctx.lineWidth = 0.5;
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
      }
      for (let y = 0; y < H; y += 40) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }

      rafRef.current = requestAnimationFrame(draw);
    };
    rafRef.current = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(rafRef.current); ro.disconnect(); };
  }, []);

  return <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }} />;
}

/* ─────────────── PAGE ──────────────────────────────────────── */
export default function ServicesPage() {
  return (
    <>
      <Header />
      <main className="sp-main">

        {/* ── HERO ────────────────────────────────────────── */}
        <section className="sp-hero">
          <HeroCanvas />
          <div className="container sp-hero__content">
            <div className="sp-hero__eyebrow">
              <span className="label">SERVICES</span>
              <span className="sp-hero__count">{services.length} DISCIPLINES</span>
            </div>
            <h1 className="sp-hero__h1">
              <span className="sp-hero__line">WHAT</span>
              <span className="sp-hero__line sp-hero__line--ghost">WE</span>
              <span className="sp-hero__line">DO.</span>
            </h1>
            <p className="sp-hero__sub">
              From single-room splits to building-wide VRF deployments.
              Every service is backed by transparent pricing and a named engineer.
            </p>
            <div className="sp-hero__tags">
              {services.map((s) => (
                <span key={s.num} className="sp-hero__tag">{s.num} {s.title}</span>
              ))}
            </div>
          </div>
        </section>

        {/* ── SCROLL SECTION header ───────────────────────── */}
        <section className="sp-intro">
          <div className="container">
            <div className="sp-intro__inner">
              <span className="label">ENGINEERING BREAKDOWN</span>
              <h2>Every service.<br/>One machine.</h2>
              <p>Scroll through each discipline as the unit builds itself — layer by layer, part by part.</p>
            </div>
          </div>
        </section>

        {/* ── EXPLODED AC + SERVICES ─────────────────────── */}
        <section className="sp-exploded">
          <ServicesExplodedSection />
        </section>

        <hr className="divider" style={{ marginTop: 'clamp(60px,8vw,120px)' }} />

        {/* ── PROCESS ────────────────────────────────────── */}
        <section className="section">
          <div className="container">
            <div className="section-header">
              <span className="label">HOW IT WORKS</span>
              <h2>From call to cold air —<br/>four steps.</h2>
            </div>
            <div className="sp-process-grid">
              {processSteps.map((item, i) => (
                <ProcessStep key={item.step} item={item} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ────────────────────────────────────────── */}
        <section className="sp-cta">
          <div className="sp-cta__grid-bg" />
          <div className="container sp-cta__inner">
            <div className="sp-cta__tag">
              <span className="label" style={{ color: '#555' }}>GET STARTED</span>
            </div>
            <h2 className="sp-cta__h2">Your quote in<br/><em>24 hours.</em> Guaranteed.</h2>
            <p>Fill in our contact form and a senior engineer will respond with a fully itemised quote within one business day.</p>
            <Link href="/contact" className="btn-primary sp-cta__btn">
              Request a Quote →
            </Link>
          </div>
        </section>

      </main>
      <Footer />

      <style>{`
        .sp-main { overflow-x: hidden; }

        /* ── HERO ────────────────────────────── */
        .sp-hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          background: #000;
          padding-top: var(--header-h);
          overflow: hidden;
        }
        .sp-hero__content {
          position: relative;
          z-index: 2;
          padding-top: 60px;
          padding-bottom: 60px;
        }
        .sp-hero__eyebrow {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 36px;
          max-width: 70ch;
        }
        .sp-hero__count {
          font-family: var(--font-mono);
          font-size: 0.62rem;
          letter-spacing: 0.22em;
          color: rgba(255,255,255,0.2);
        }
        .sp-hero__h1 {
          display: flex;
          flex-direction: column;
          font-family: var(--font-mono);
          font-weight: 700;
          line-height: 0.9;
          letter-spacing: -0.04em;
          font-size: clamp(5rem, 15vw, 11rem);
          margin-bottom: 36px;
        }
        .sp-hero__line {
          display: block;
          overflow: hidden;
          animation: heroSlide 0.8s cubic-bezier(0.16,1,0.3,1) both;
        }
        .sp-hero__line:nth-child(1) { animation-delay: 0.05s; }
        .sp-hero__line:nth-child(2) { animation-delay: 0.15s; }
        .sp-hero__line:nth-child(3) { animation-delay: 0.25s; }
        .sp-hero__line--ghost { color: rgba(255,255,255,0.18); }

        @keyframes heroSlide {
          from { transform: translateY(110%); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }

        .sp-hero__sub {
          max-width: 46ch;
          color: rgba(170,170,170,0.65);
          font-size: clamp(0.9rem,1.4vw,1rem);
          line-height: 1.8;
          margin-bottom: 36px;
          animation: fadeUp 0.9s 0.4s both;
        }
        @keyframes fadeUp {
          from { opacity:0; transform:translateY(16px); }
          to   { opacity:1; transform:translateY(0); }
        }

        .sp-hero__tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          animation: fadeUp 0.9s 0.55s both;
        }
        .sp-hero__tag {
          font-family: var(--font-mono);
          font-size: 0.6rem;
          letter-spacing: 0.14em;
          color: rgba(255,255,255,0.28);
          border: 1px solid rgba(255,255,255,0.1);
          padding: 5px 12px;
        }

        /* ── INTRO ───────────────────────────── */
        .sp-intro {
          padding: clamp(60px,8vw,100px) 0 clamp(40px,5vw,60px);
          border-top: 1px solid rgba(255,255,255,0.06);
        }
        .sp-intro__inner {
          max-width: 52ch;
        }
        .sp-intro__inner .label { display:block; margin-bottom:16px; }
        .sp-intro__inner h2  { margin-bottom:16px; }

        /* ── EXPLODED ────────────────────────── */
        .sp-exploded {
          padding-bottom: clamp(60px,8vw,120px);
        }

        /* ── PROCESS ─────────────────────────── */
        .sp-process-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2px;
          position: relative;
        }

        .ps-card {
          background: #0a0a0a;
          border: 1px solid rgba(255,255,255,0.07);
          padding: clamp(28px,3.5vw,48px);
          position: relative;
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.6s, transform 0.6s, border-color 0.3s;
          overflow: hidden;
        }
        .ps-visible { opacity:1; transform:translateY(0); }
        .ps-card:hover { border-color: rgba(255,255,255,0.18); }

        .ps-num {
          font-family: var(--font-mono);
          font-size: clamp(2.2rem,4vw,3.4rem);
          font-weight: 700;
          color: rgba(255,255,255,0.06);
          line-height: 1;
          margin-bottom: 24px;
          transition: color 0.3s;
        }
        .ps-card:hover .ps-num { color: rgba(255,255,255,0.14); }

        .ps-connector {
          position: absolute;
          top: clamp(28px,3.5vw,48px);
          right: -1px;
          width: 1px;
          height: clamp(2.2rem,4vw,3.4rem);
          background: rgba(255,255,255,0.08);
        }
        .ps-card:last-child .ps-connector { display:none; }

        .ps-title {
          font-family: var(--font-mono);
          font-size: clamp(0.9rem,1.4vw,1.1rem);
          font-weight: 700;
          margin-bottom: 10px;
          color: #fff;
        }
        .ps-desc {
          font-size: 0.87rem;
          line-height: 1.75;
          color: rgba(170,170,170,0.6);
          max-width: 26ch;
        }

        /* ── CTA ─────────────────────────────── */
        .sp-cta {
          position: relative;
          background: #fff;
          padding: clamp(80px,10vw,140px) 0;
          overflow: hidden;
        }
        .sp-cta__grid-bg {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px);
          background-size: 44px 44px;
          pointer-events: none;
        }
        .sp-cta__inner { position: relative; z-index:2; }
        .sp-cta__h2 {
          font-family: var(--font-mono);
          font-size: clamp(2rem,5vw,3.8rem);
          font-weight: 700;
          color: #000;
          line-height: 1.08;
          margin: 16px 0 20px;
          letter-spacing: -0.03em;
        }
        .sp-cta__h2 em {
          font-style: italic;
          color: rgba(0,0,0,0.35);
        }
        .sp-cta__inner p { color: #555; }
        .sp-cta__btn {
          background: #000;
          color: #fff;
          border-color: #000;
          margin-top: 36px;
          display: inline-block;
        }
        .sp-cta__btn:hover {
          background: transparent;
          color: #000;
        }

        /* ── Responsive ──────────────────────── */
        @media (max-width: 860px) {
          .sp-process-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 540px) {
          .sp-process-grid { grid-template-columns: 1fr; }
          .ps-connector { display:none; }
        }
      `}</style>
    </>
  );
}