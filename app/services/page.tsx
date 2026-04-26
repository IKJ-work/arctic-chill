'use client';

import { useEffect, useRef, useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

/* ─────────────────────────── DATA ───────────────────────────── */
const services = [
  {
    icon: '⬡', num: '01',
    title: 'Precision Installation',
    description: 'Full site survey, load calculation, and CAD-modelled placement before a single bracket is drilled. We size every unit to the exact BTU requirement of your space — no guesswork, no oversizing.',
    price: 'From PKR 8,500',
    features: ['Load calculation report', 'CAD layout plan', '3-year labour warranty', 'Same-day commissioning'],
    acLayer: 'OUTER CASING',
    acPart: 'Precision-fitted housing calibrated to ±0.1mm',
    stat: '±0.1mm', statLabel: 'calibration tolerance',
  },
  {
    icon: '◈', num: '02',
    title: 'Smart Maintenance',
    description: 'Annual contract covering two full system services per year. Our 40-point diagnostic checklist catches degradation before it becomes failure. Includes remote monitoring via the Arctic Chill app.',
    price: 'From PKR 4,200 / yr',
    features: ['40-point diagnostic', 'Remote monitoring', 'Filter replacement', 'Priority response'],
    acLayer: 'FRONT GRILLE & FILTER',
    acPart: 'Multi-layer filtration system, inspected at every service',
    stat: '40pt', statLabel: 'diagnostic checklist',
  },
  {
    icon: '◉', num: '03',
    title: 'Emergency Repair',
    description: 'When it breaks at 2am in July, we answer. Our rapid-response fleet carries over 800 SKUs of spare parts. Average time-to-fix: 87 minutes from your call.',
    price: 'From PKR 2,000',
    features: ['24/7 availability', '800+ parts in-van', '87 min avg fix time', 'No call-out surcharge'],
    acLayer: 'FAN & MOTOR ASSEMBLY',
    acPart: '800+ spare SKUs carried in-fleet for immediate replacement',
    stat: '87min', statLabel: 'average fix time',
  },
  {
    icon: '◎', num: '04',
    title: 'Energy Audit',
    description: 'Full thermal imaging and energy-consumption analysis. We model potential savings with precise ROI timelines — typically 18-24 months payback.',
    price: 'From PKR 6,000',
    features: ['Thermal imaging', 'Energy consumption report', 'ROI modelling', 'Upgrade roadmap'],
    acLayer: 'EVAPORATOR COIL',
    acPart: 'Thermal-imaged for hotspots and refrigerant charge verification',
    stat: '60%', statLabel: 'avg energy saved',
  },
  {
    icon: '◑', num: '05',
    title: 'Enterprise Deployment',
    description: 'End-to-end VRF and chiller system design, procurement, installation, and ongoing managed services — under one contract, one point of contact.',
    price: 'Custom quote',
    features: ['VRF & chiller design', 'BMS integration', 'Dedicated account engineer', 'SLA-backed uptime'],
    acLayer: 'COMPRESSOR CORE',
    acPart: 'Industrial-grade compressor units for multi-floor deployments',
    stat: '99.1%', statLabel: 'first-fix rate',
  },
];

const processSteps = [
  { step: '01', title: 'You Call',      desc: 'A real engineer picks up, 24/7. Not a bot.' },
  { step: '02', title: 'Site Survey',   desc: 'We visit, measure, model. Precise scope agreed in writing.' },
  { step: '03', title: 'Installation',  desc: 'Trained team, clean job, zero mess left behind.' },
  { step: '04', title: 'Commissioning', desc: 'Full test, remote monitoring activated, handover complete.' },
];

/* ─────────────────────────── LERP ───────────────────────────── */
function lerp(a: number, b: number, t: number) { return a + (b - a) * t; }
function easeOut(t: number) { return 1 - Math.pow(1 - t, 3); }

/* ──────────────────── AC DRAW ───────────────────────────────── */
function drawACUnit(ctx: CanvasRenderingContext2D, W: number, H: number, layerIndex: number, t: number) {
  ctx.clearRect(0, 0, W, H);
  const cx = W * 0.5, cy = H * 0.5;
  const uw = W * 0.78, uh = H * 0.42;
  const ux = cx - uw / 2, uy = cy - uh / 2;
  const r = uh * 0.1;

  // Grid
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.018)';
  ctx.lineWidth = 0.5;
  for (let x = 0; x <= W; x += 28) { ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,H); ctx.stroke(); }
  for (let y = 0; y <= H; y += 28) { ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(W,y); ctx.stroke(); }
  ctx.restore();

  // LAYER 0: OUTER CASING
  ctx.save();
  ctx.globalAlpha = 0.85;
  const l0active = layerIndex === 0;
  ctx.strokeStyle = l0active ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.22)';
  ctx.lineWidth = l0active ? 1.8 : 1;
  ctx.fillStyle = l0active ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.01)';
  ctx.beginPath();
  ctx.moveTo(ux+r,uy); ctx.lineTo(ux+uw-r,uy);
  ctx.quadraticCurveTo(ux+uw,uy,ux+uw,uy+r);
  ctx.lineTo(ux+uw,uy+uh-r);
  ctx.quadraticCurveTo(ux+uw,uy+uh,ux+uw-r,uy+uh);
  ctx.lineTo(ux+r,uy+uh);
  ctx.quadraticCurveTo(ux,uy+uh,ux,uy+uh-r);
  ctx.lineTo(ux,uy+r);
  ctx.quadraticCurveTo(ux,uy,ux+r,uy); ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.strokeStyle = l0active ? 'rgba(255,255,255,0.35)' : 'rgba(255,255,255,0.07)';
  ctx.lineWidth = 0.7;
  ctx.beginPath(); ctx.moveTo(ux+r,uy+uh*0.13); ctx.lineTo(ux+uw-r,uy+uh*0.13); ctx.stroke();
  if (l0active) {
    [-0.3,0,0.3].forEach(off => {
      const bx = cx + off * uw;
      ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(bx-8,uy-2); ctx.lineTo(bx-8,uy-16); ctx.lineTo(bx+8,uy-16); ctx.lineTo(bx+8,uy-2); ctx.stroke();
    });
    ctx.strokeStyle='rgba(255,255,255,0.18)'; ctx.lineWidth=0.6; ctx.setLineDash([3,4]);
    ctx.beginPath(); ctx.moveTo(ux,uy-30); ctx.lineTo(ux+uw,uy-30); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle='rgba(255,255,255,0.4)'; ctx.font=`${Math.max(9,W*0.02)}px 'Space Mono',monospace`;
    ctx.textAlign='center'; ctx.fillText(`${Math.round(uw)}mm`,cx,uy-36);
    ctx.fillStyle='rgba(255,255,255,0.55)'; ctx.textAlign='left';
    ctx.fillText('// OUTER CASING',ux,uy-52);
  }
  ctx.restore();

  // LAYER 1: GRILLE
  if (layerIndex >= 1) {
    ctx.save();
    const l1a = layerIndex === 1;
    ctx.globalAlpha = l1a ? 1 : 0.28;
    const gx=ux+uw*0.05,gy=uy+uh*0.16,gw=uw*0.9,gh=uh*0.44;
    ctx.strokeStyle=l1a?'rgba(255,255,255,0.7)':'rgba(255,255,255,0.14)'; ctx.lineWidth=1;
    ctx.strokeRect(gx,gy,gw,gh);
    for (let s=0;s<13;s++) {
      const sy=gy+(s/13)*gh;
      const a=l1a?0.1+0.12*Math.sin(t*1.4+s*0.2):0.04;
      ctx.strokeStyle=`rgba(255,255,255,${a})`; ctx.lineWidth=0.7;
      ctx.beginPath(); ctx.moveTo(gx+4,sy); ctx.lineTo(gx+gw-4,sy); ctx.stroke();
    }
    if (l1a) {
      const va=Math.sin(t*0.6)*0.18;
      [0.25,0.5,0.75].forEach(px => {
        const vx=gx+gw*px,vy=gy+gh*0.5;
        ctx.save(); ctx.translate(vx,vy); ctx.rotate(va);
        ctx.strokeStyle='rgba(255,255,255,0.7)'; ctx.lineWidth=2;
        ctx.beginPath(); ctx.moveTo(0,-gh*0.36); ctx.lineTo(0,gh*0.36); ctx.stroke();
        ctx.restore();
      });
      ctx.fillStyle='rgba(255,255,255,0.55)'; ctx.font=`${Math.max(8,W*0.018)}px 'Space Mono',monospace`;
      ctx.textAlign='left'; ctx.fillText('// GRILLE / FILTER',ux,gy-12);
    }
    ctx.restore();
  }

  // LAYER 2: FAN
  if (layerIndex >= 2) {
    ctx.save();
    const l2a = layerIndex === 2;
    ctx.globalAlpha = l2a ? 1 : 0.28;
    const fcx=cx,fcy=cy+uh*0.02,fr=uh*0.28;
    const fanAngle=l2a?t*2.2:0;
    ctx.strokeStyle=l2a?'rgba(255,255,255,0.35)':'rgba(255,255,255,0.09)'; ctx.lineWidth=1;
    ctx.beginPath(); ctx.arc(fcx,fcy,fr+10,0,Math.PI*2); ctx.stroke();
    for (let b=0;b<7;b++) {
      const ba=(b/7)*Math.PI*2+fanAngle;
      ctx.save(); ctx.translate(fcx,fcy); ctx.rotate(ba);
      ctx.fillStyle=l2a?'rgba(255,255,255,0.1)':'rgba(255,255,255,0.03)';
      ctx.strokeStyle=l2a?'rgba(255,255,255,0.55)':'rgba(255,255,255,0.1)'; ctx.lineWidth=0.8;
      ctx.beginPath(); ctx.moveTo(0,0);
      ctx.bezierCurveTo(fr*0.3,-fr*0.14,fr*0.8,-fr*0.28,fr,0);
      ctx.bezierCurveTo(fr*0.8,fr*0.09,fr*0.3,fr*0.04,0,0);
      ctx.fill(); ctx.stroke(); ctx.restore();
    }
    ctx.fillStyle='#080808'; ctx.strokeStyle=l2a?'rgba(255,255,255,0.7)':'rgba(255,255,255,0.18)'; ctx.lineWidth=1;
    ctx.beginPath(); ctx.arc(fcx,fcy,uh*0.04,0,Math.PI*2); ctx.fill(); ctx.stroke();
    if (l2a) {
      const rpm=Math.round(1200+Math.sin(t*0.5)*80);
      ctx.fillStyle='rgba(255,255,255,0.55)'; ctx.font=`${Math.max(8,W*0.018)}px 'Space Mono',monospace`;
      ctx.textAlign='center'; ctx.fillText(`${rpm} RPM`,fcx,fcy+fr+22);
      ctx.textAlign='left'; ctx.fillText('// FAN MOTOR',ux,fcy-fr-24);
    }
    ctx.restore();
  }

  // LAYER 3: EVAP COIL
  if (layerIndex >= 3) {
    ctx.save();
    const l3a = layerIndex === 3;
    ctx.globalAlpha = l3a ? 1 : 0.28;
    const ex=ux+uw*0.05,ey=uy+uh*0.62,ew=uw*0.9,eh=uh*0.28;
    ctx.strokeStyle=l3a?'rgba(255,255,255,0.55)':'rgba(255,255,255,0.1)'; ctx.lineWidth=0.8;
    ctx.strokeRect(ex,ey,ew,eh);
    for (let c=0;c<22;c++) {
      const fx=ex+(c/22)*ew;
      const heat=l3a?Math.sin(t*0.8+c*0.4)*0.5+0.5:0.3;
      ctx.strokeStyle=`rgba(255,255,255,${l3a?0.06+heat*0.14:0.04})`; ctx.lineWidth=(ew/22)*0.65;
      ctx.beginPath(); ctx.moveTo(fx,ey+2); ctx.lineTo(fx,ey+eh-2); ctx.stroke();
    }
    for (let row=0;row<3;row++) {
      const ty=ey+((row+0.5)/3)*eh;
      ctx.strokeStyle=l3a?'rgba(255,255,255,0.45)':'rgba(255,255,255,0.09)'; ctx.lineWidth=2.5;
      ctx.beginPath(); ctx.moveTo(ex+4,ty); ctx.lineTo(ex+ew-4,ty); ctx.stroke();
      if (l3a) {
        const dir=row%2===0?1:-1;
        const fp=(t*0.4*dir+row*0.5)%1;
        const ax=ex+ew*0.1+((fp+1)%1)*ew*0.8;
        ctx.fillStyle=`rgba(255,255,255,${0.5*(1-Math.abs(((fp+1)%1)-0.5)*2)})`;
        ctx.beginPath(); ctx.moveTo(ax,ty-5*dir); ctx.lineTo(ax+6*dir,ty); ctx.lineTo(ax,ty+5*dir); ctx.fill();
      }
    }
    if (l3a) {
      const temp=(18.4+Math.sin(t*0.3)*0.3).toFixed(1);
      ctx.fillStyle='rgba(255,255,255,0.55)'; ctx.font=`${Math.max(8,W*0.018)}px 'Space Mono',monospace`;
      ctx.textAlign='right'; ctx.fillText(`${temp}°C EVAP`,ex+ew-4,ey-12);
      ctx.textAlign='left'; ctx.fillText('// EVAPORATOR COIL',ux,ey-12);
    }
    ctx.restore();
  }

  // LAYER 4: PCB
  if (layerIndex >= 4) {
    ctx.save();
    const l4a = layerIndex === 4;
    ctx.globalAlpha = l4a ? 0.9 : 0.28;
    const px=ux+uw*0.73,py=uy+uh*0.16,pw=uw*0.18,ph=uh*0.62;
    ctx.fillStyle='rgba(255,255,255,0.04)';
    ctx.strokeStyle=l4a?'rgba(255,255,255,0.5)':'rgba(255,255,255,0.1)'; ctx.lineWidth=0.8;
    ctx.fillRect(px,py,pw,ph); ctx.strokeRect(px,py,pw,ph);
    [[0.1,0.15,0.9,0.15],[0.9,0.15,0.9,0.38],[0.1,0.5,0.6,0.5],[0.6,0.5,0.6,0.78],[0.1,0.68,0.45,0.68]].forEach(([x1,y1,x2,y2]) => {
      ctx.strokeStyle=l4a?'rgba(255,255,255,0.22)':'rgba(255,255,255,0.05)'; ctx.lineWidth=0.8;
      ctx.beginPath(); ctx.moveTo(px+x1*pw,py+y1*ph); ctx.lineTo(px+x2*pw,py+y2*ph); ctx.stroke();
    });
    [[0.3,0.2],[0.65,0.2],[0.3,0.52],[0.65,0.52],[0.3,0.78],[0.65,0.78]].forEach(([ppx,ppy],i) => {
      const pulse=l4a?Math.sin(t*2.2+i*1.1)*0.5+0.5:0.2;
      ctx.fillStyle=`rgba(255,255,255,${l4a?0.15+pulse*0.3:0.05})`;
      ctx.beginPath(); ctx.arc(px+ppx*pw,py+ppy*ph,3.5,0,Math.PI*2); ctx.fill();
    });
    if (l4a) {
      ctx.fillStyle='rgba(255,255,255,0.6)'; ctx.font=`${Math.max(8,W*0.018)}px 'Space Mono',monospace`;
      ctx.textAlign='right'; ctx.fillText('// AI CONTROL PCB',px+pw,py-12);
    }
    ctx.restore();
  }

  // Crosshair guides
  if (layerIndex > 0) {
    ctx.save();
    ctx.globalAlpha=0.07; ctx.strokeStyle='#fff'; ctx.lineWidth=0.5; ctx.setLineDash([2,7]);
    ctx.beginPath(); ctx.moveTo(cx,uy-50); ctx.lineTo(cx,uy+uh+50); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(ux-50,cy); ctx.lineTo(ux+uw+50,cy); ctx.stroke();
    ctx.restore();
  }
}

/* ──────────────────── CANVAS COMPONENT ──────────────────────── */
function ServiceCanvas({ layerIndex }: { layerIndex: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const layerRef = useRef(layerIndex);
  useEffect(() => { layerRef.current = layerIndex; }, [layerIndex]);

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
      drawACUnit(ctx, canvas.width, canvas.height, layerRef.current, Date.now()/1000);
      rafRef.current = requestAnimationFrame(draw);
    };
    rafRef.current = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(rafRef.current); ro.disconnect(); };
  }, []);

  return <canvas ref={canvasRef} style={{ display:'block', width:'100%', height:'100%' }} />;
}

/* ──────────────────── CINEMATIC SCROLL SECTION ──────────────── */
function ServicesScrollSection() {
  const trackRef = useRef<HTMLDivElement>(null);

  // Raw state
  const [sceneIndex, setSceneIndex] = useState(0);
  const [sceneProgress, setSceneProgress] = useState(0);

  // Smoothed display values
  const smoothIdx = useRef(0);
  const smoothProg = useRef(0);
  const targetIdx = useRef(0);
  const targetProg = useRef(0);
  const [dispIdx, setDispIdx] = useState(0);
  const [dispProg, setDispProg] = useState(0);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const onScroll = () => {
      const track = trackRef.current;
      if (!track) return;

      // How far the track's top is from the page top
      const trackTop = track.offsetTop;
      // Total scrollable distance within the track
      const scrollable = track.offsetHeight - window.innerHeight;
      // How far we've scrolled into the track
      const scrolled = Math.max(0, window.scrollY - trackTop);
      const total = Math.max(0, Math.min(1, scrolled / scrollable));

      const rawScene = total * services.length;
      const idx = Math.min(services.length - 1, Math.floor(rawScene));
      const prog = Math.min(1, rawScene - idx);

      targetIdx.current = idx;
      targetProg.current = prog;
      setSceneIndex(idx);
      setSceneProgress(prog);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const tick = () => {
      smoothIdx.current = lerp(smoothIdx.current, targetIdx.current, 0.09);
      smoothProg.current = lerp(smoothProg.current, targetProg.current, 0.07);
      setDispIdx(smoothIdx.current);
      setDispProg(smoothProg.current);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const s = services[sceneIndex];
  const isEven = sceneIndex % 2 === 0;

  // ── PANEL MOTION LOGIC ──────────────────────────────────────
  // Phase: 0→0.15 = enter, 0.15→0.82 = hold, 0.82→1 = exit
  const ENTER_END = 0.20;
  const EXIT_START = 0.75;

  const calcX = (fromDir: -1|1, prog: number): number => {
    if (prog < ENTER_END) {
      // enter from fromDir side
      const p = easeOut(prog / ENTER_END);
      return fromDir * (1 - p) * 105;
    } else if (prog > EXIT_START) {
      // exit to opposite side
      const p = ((prog - EXIT_START) / (1 - EXIT_START));
      const ease = p * p;
      return -fromDir * ease * 105;
    }
    return 0;
  };

  const calcOpacity = (prog: number): number => {
    if (prog < ENTER_END * 0.5) return prog / (ENTER_END * 0.5);
    if (prog > EXIT_START + (1 - EXIT_START) * 0.5) return 1 - (prog - (EXIT_START + (1 - EXIT_START) * 0.5)) / ((1 - EXIT_START) * 0.5);
    return 1;
  };

  // Canvas: left on even scenes (comes from left), right on odd (comes from right)
  // Text:   opposite side
  const canvasDir: -1|1 = isEven ? -1 : 1;
  const textDir: -1|1 = isEven ? 1 : -1;

  const canvasX = calcX(canvasDir, sceneProgress);
  const textX = calcX(textDir, sceneProgress);
  const opacity = calcOpacity(sceneProgress);

  const featVisible = sceneProgress > ENTER_END && sceneProgress < EXIT_START;

  return (
    <div ref={trackRef} className="ss-track">
      <div className="ss-sticky">

        {/* Watermark number */}
        <div className="ss-watermark" style={{ opacity: opacity * 0.038 }}>
          {s.num}
        </div>

        {/* Main scene — two panels */}
        <div className={`ss-scene ${isEven ? '' : 'ss-scene--flipped'}`}>

          {/* ── CANVAS PANEL ────────────────────────────── */}
          <div
            className="ss-panel ss-panel--canvas"
            style={{
              transform: `translateX(${canvasX}vw)`,
              opacity,
            }}
          >
            <div className="ss-canvas-box">
              <ServiceCanvas layerIndex={sceneIndex} />

              {/* Corner brackets */}
              <div className="ss-cor ss-cor--tl"/><div className="ss-cor ss-cor--tr"/>
              <div className="ss-cor ss-cor--bl"/><div className="ss-cor ss-cor--br"/>

              {/* Bottom annotation */}
              <div className="ss-canvas-ann">
                <div className="ss-canvas-ann__layer">{s.acLayer}</div>
                <div className="ss-canvas-ann__part">{s.acPart}</div>
              </div>

              {/* Top-right stat */}
              <div className="ss-canvas-stat">
                <span className="ss-canvas-stat__num">{s.stat}</span>
                <span className="ss-canvas-stat__lbl">{s.statLabel}</span>
              </div>
            </div>
          </div>

          {/* ── TEXT PANEL ──────────────────────────────── */}
          <div
            className="ss-panel ss-panel--text"
            style={{
              transform: `translateX(${textX}vw)`,
              opacity,
            }}
          >
            <div className="ss-text-box">
              <div className="ss-text-top">
                <span className="ss-num">{s.num}</span>
                <span className="ss-icon">{s.icon}</span>
                <span className="ss-total">/ {services.length}</span>
              </div>

              <h2 className="ss-title">{s.title}</h2>
              <p className="ss-desc">{s.description}</p>

              <ul className="ss-features">
                {s.features.map((f, fi) => (
                  <li
                    key={f}
                    className="ss-feat"
                    style={{
                      opacity: featVisible ? 1 : 0,
                      transform: featVisible ? 'none' : 'translateX(-14px)',
                      transitionDelay: `${fi * 0.07}s`,
                    }}
                  >
                    <span className="ss-feat-arr">→</span>{f}
                  </li>
                ))}
              </ul>

              <div className="ss-footer">
                <span className="ss-price">{s.price}</span>
                <Link href="/contact" className="ss-enquire">Enquire ↗</Link>
              </div>
            </div>
          </div>
        </div>

        {/* ── UI CHROME ───────────────────────────────── */}
        {/* Bottom progress bar */}
        <div className="ss-bar">
          <div className="ss-bar__fill" style={{ width: `${((sceneIndex + sceneProgress) / services.length) * 100}%` }} />
        </div>

        {/* Side dots */}
        <div className="ss-dots">
          {services.map((_, i) => (
            <div key={i} className={`ss-dot${i === sceneIndex ? ' active' : i < sceneIndex ? ' done' : ''}`} />
          ))}
        </div>

        {/* Counter */}
        <div className="ss-counter">
          <span className="ss-counter__n">{String(sceneIndex + 1).padStart(2,'0')}</span>
          <span className="ss-counter__sep"> — </span>
          <span className="ss-counter__t">{String(services.length).padStart(2,'0')}</span>
        </div>

        {/* Scroll hint (only on first scene at start) */}
        {sceneIndex === 0 && sceneProgress < 0.3 && (
          <div className="ss-scroll-hint" style={{ opacity: 1 - sceneProgress / 0.3 }}>
            <div className="ss-scroll-hint__line" />
            <span>SCROLL</span>
          </div>
        )}

      </div>

      <style>{`
        .ss-track {
          height: ${services.length * 150}vh;
          position: relative;
        }
        .ss-sticky {
          position: sticky;
          top: 0;
          height: 100vh;
          overflow: hidden;
          background: #000;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* Giant watermark */
        .ss-watermark {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-mono);
          font-size: clamp(16rem, 42vw, 36rem);
          font-weight: 700;
          color: #fff;
          letter-spacing: -0.06em;
          pointer-events: none;
          user-select: none;
          line-height: 1;
        }

        /* Two-column scene */
        .ss-scene {
          display: grid;
          grid-template-columns: 1fr 1fr;
          width: 100%;
          max-width: var(--max-w);
          padding: 0 clamp(20px,4vw,60px);
          padding-top: var(--header-h);
          gap: clamp(20px,3vw,52px);
          align-items: center;
          height: 100%;
        }
        /* Flipped: canvas goes to col 2, text to col 1 */
        .ss-scene--flipped .ss-panel--canvas { order: 2; }
        .ss-scene--flipped .ss-panel--text   { order: 1; }

        /* Panels */
        .ss-panel {
          will-change: transform, opacity;
        }
        .ss-panel--canvas {
          height: clamp(260px, 48vh, 520px);
        }

        /* Canvas box */
        .ss-canvas-box {
          position: relative;
          width: 100%;
          height: 100%;
          background: #030303;
          border: 1px solid rgba(255,255,255,0.1);
          overflow: hidden;
        }
        /* Blueprint grid bg */
        .ss-canvas-box::before {
          content:'';
          position:absolute;inset:0;
          background-image:
            linear-gradient(rgba(255,255,255,0.014) 1px,transparent 1px),
            linear-gradient(90deg,rgba(255,255,255,0.014) 1px,transparent 1px);
          background-size:30px 30px;
          pointer-events:none;
          z-index:0;
        }

        /* Corner brackets */
        .ss-cor { position:absolute; width:13px; height:13px; border-color:rgba(255,255,255,0.45); border-style:solid; z-index:2; }
        .ss-cor--tl { top:8px;    left:8px;   border-width:1px 0 0 1px; }
        .ss-cor--tr { top:8px;    right:8px;  border-width:1px 1px 0 0; }
        .ss-cor--bl { bottom:8px; left:8px;   border-width:0 0 1px 1px; }
        .ss-cor--br { bottom:8px; right:8px;  border-width:0 1px 1px 0; }

        /* Canvas overlays */
        .ss-canvas-ann {
          position:absolute; bottom:16px; left:14px; right:44px;
          pointer-events:none; z-index:2;
        }
        .ss-canvas-ann__layer {
          font-family:var(--font-mono); font-size:0.6rem; letter-spacing:0.18em;
          color:rgba(255,255,255,0.55); margin-bottom:3px;
        }
        .ss-canvas-ann__part {
          font-family:var(--font-mono); font-size:0.52rem; letter-spacing:0.08em;
          color:rgba(255,255,255,0.22);
        }

        .ss-canvas-stat {
          position:absolute; top:14px; right:14px;
          text-align:right; z-index:2; pointer-events:none;
        }
        .ss-canvas-stat__num {
          display:block; font-family:var(--font-mono);
          font-size:clamp(1rem,2.2vw,1.5rem); font-weight:700;
          color:#fff; line-height:1;
        }
        .ss-canvas-stat__lbl {
          font-family:var(--font-mono); font-size:0.5rem;
          letter-spacing:0.14em; color:rgba(255,255,255,0.28);
        }

        /* Text box */
        .ss-text-box {
          display:flex; flex-direction:column; gap:0;
          padding: clamp(20px,3vw,40px);
          border: 1px solid rgba(255,255,255,0.07);
          background: #080808;
        }

        .ss-text-top {
          display:flex; align-items:center; gap:12px; margin-bottom:18px;
        }
        .ss-num {
          font-family:var(--font-mono); font-size:0.62rem;
          letter-spacing:0.22em; color:rgba(255,255,255,0.2);
        }
        .ss-icon { font-size:1rem; color:rgba(255,255,255,0.55); }
        .ss-total {
          font-family:var(--font-mono); font-size:0.58rem;
          letter-spacing:0.14em; color:rgba(255,255,255,0.12);
        }

        .ss-title {
          font-family:var(--font-mono); font-weight:700;
          font-size:clamp(1.3rem,2.8vw,2.2rem); letter-spacing:-0.02em;
          color:#fff; margin-bottom:16px; line-height:1.1;
        }
        .ss-desc {
          font-size:clamp(0.83rem,1.1vw,0.93rem); line-height:1.82;
          color:rgba(170,170,170,0.7); max-width:44ch; margin-bottom:22px;
        }

        .ss-features {
          display:flex; flex-direction:column; gap:7px; margin-bottom:24px;
        }
        .ss-feat {
          display:flex; align-items:center; gap:10px;
          font-family:var(--font-mono); font-size:0.7rem;
          letter-spacing:0.05em; color:rgba(255,255,255,0.48);
          transition: opacity 0.35s, transform 0.35s;
        }
        .ss-feat-arr { color:rgba(255,255,255,0.25); font-size:0.72rem; }

        .ss-footer {
          display:flex; align-items:center; gap:20px;
          padding-top:18px; border-top:1px solid rgba(255,255,255,0.07);
        }
        .ss-price {
          font-family:var(--font-mono); font-size:0.75rem;
          letter-spacing:0.1em; color:rgba(255,255,255,0.5);
        }
        .ss-enquire {
          font-family:var(--font-mono); font-size:0.7rem;
          letter-spacing:0.12em; padding:8px 18px;
          background:#fff; color:#000; border:1px solid #fff;
          text-decoration:none; transition:background 0.2s,color 0.2s;
        }
        .ss-enquire:hover { background:transparent; color:#fff; }

        /* Progress bar */
        .ss-bar {
          position:absolute; bottom:0; left:0; right:0;
          height:2px; background:rgba(255,255,255,0.05); overflow:hidden;
        }
        .ss-bar__fill {
          height:100%; background:#fff; transition:width 0.06s linear;
        }

        /* Dot nav */
        .ss-dots {
          position:absolute; right:clamp(14px,2.5vw,32px); top:50%;
          transform:translateY(-50%);
          display:flex; flex-direction:column; gap:10px; z-index:10;
        }
        .ss-dot {
          width:5px; height:5px; border-radius:50%;
          border:1px solid rgba(255,255,255,0.2);
          transition:background 0.3s,border-color 0.3s,transform 0.3s;
        }
        .ss-dot.active { background:#fff; border-color:#fff; transform:scale(1.5); }
        .ss-dot.done   { background:rgba(255,255,255,0.22); border-color:rgba(255,255,255,0.22); }

        /* Counter */
        .ss-counter {
          position:absolute; left:clamp(14px,2.5vw,32px); bottom:clamp(16px,2.5vh,32px);
          font-family:var(--font-mono); font-size:0.58rem;
          letter-spacing:0.16em; color:rgba(255,255,255,0.18);
        }
        .ss-counter__n { color:rgba(255,255,255,0.5); font-size:0.7rem; }

        /* Scroll hint */
        .ss-scroll-hint {
          position:absolute; bottom:clamp(16px,2.5vh,32px); right:clamp(14px,2.5vw,32px);
          display:flex; flex-direction:column; align-items:center; gap:8px;
          font-family:var(--font-mono); font-size:0.55rem; letter-spacing:0.2em;
          color:rgba(255,255,255,0.2);
        }
        .ss-scroll-hint__line {
          width:1px; height:40px;
          background:linear-gradient(to bottom,rgba(255,255,255,0.3),transparent);
          animation:scrollPulse 2s ease-in-out infinite;
        }
        @keyframes scrollPulse { 0%,100%{opacity:0.3}50%{opacity:1} }

        @media (max-width: 760px) {
          .ss-track { height: ${services.length * 180}vh; }
          .ss-scene {
            grid-template-columns:1fr;
            grid-template-rows:auto auto;
            gap:14px; padding-bottom:48px;
          }
          .ss-scene--flipped .ss-panel--canvas { order:1; }
          .ss-scene--flipped .ss-panel--text   { order:2; }
          .ss-panel--canvas { height:38vh; }
          .ss-watermark { font-size:clamp(7rem,26vw,14rem); }
          .ss-text-box { padding:16px; }
        }
      `}</style>
    </div>
  );
}

/* ──────────────────── useInView ─────────────────────────────── */
function useInView(ref: React.RefObject<HTMLElement>, threshold = 0.2) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref, threshold]);
  return inView;
}

function ProcessStep({ item, index }: { item: typeof processSteps[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref as React.RefObject<HTMLElement>, 0.3);
  return (
    <div ref={ref} className={`ps-card ${inView ? 'ps-vis' : ''}`} style={{ transitionDelay:`${index*0.1}s` }}>
      <div className="ps-num">{item.step}</div>
      <div className="ps-conn" />
      <h3 className="ps-title">{item.title}</h3>
      <p className="ps-desc">{item.desc}</p>
    </div>
  );
}

function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  useEffect(() => {
    const canvas = canvasRef.current!;
    const resize = () => { canvas.width=canvas.offsetWidth; canvas.height=canvas.offsetHeight; };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(canvas);
    const draw = () => {
      const ctx=canvas.getContext('2d')!,W=canvas.width,H=canvas.height,t=Date.now()/1000;
      ctx.clearRect(0,0,W,H);
      const scan=((t*0.15)%1)*H;
      const sg=ctx.createLinearGradient(0,scan-70,0,scan+70);
      sg.addColorStop(0,'transparent'); sg.addColorStop(0.5,'rgba(255,255,255,0.03)'); sg.addColorStop(1,'transparent');
      ctx.fillStyle=sg; ctx.fillRect(0,scan-70,W,140);
      ctx.strokeStyle='rgba(255,255,255,0.022)'; ctx.lineWidth=0.5;
      for(let x=0;x<W;x+=44){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}
      for(let y=0;y<H;y+=44){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
      rafRef.current=requestAnimationFrame(draw);
    };
    rafRef.current=requestAnimationFrame(draw);
    return()=>{cancelAnimationFrame(rafRef.current);ro.disconnect();};
  },[]);
  return <canvas ref={canvasRef} style={{position:'absolute',inset:0,width:'100%',height:'100%',pointerEvents:'none'}}/>;
}

/* ──────────────────── PAGE ──────────────────────────────────── */
export default function ServicesPage() {
  return (
    <>
      <Header />
      <main className="sp-main">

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
              Each service panel flies in from the sides as you scroll.
            </p>
            <div className="sp-hero__tags">
              {services.map(s=>(
                <span key={s.num} className="sp-hero__tag">{s.num} {s.title}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="sp-intro">
          <div className="container">
            <div className="sp-intro__inner">
              <span className="label">ENGINEERING BREAKDOWN</span>
              <h2>Every service.<br/>One machine.</h2>
              <p>Panels fly in from opposite sides on each scene. The AC unit builds layer by layer as you scroll.</p>
            </div>
          </div>
        </section>

        <ServicesScrollSection />

        <hr className="divider" />

        <section className="section">
          <div className="container">
            <div className="section-header">
              <span className="label">HOW IT WORKS</span>
              <h2>From call to cold air —<br/>four steps.</h2>
            </div>
            <div className="sp-process-grid">
              {processSteps.map((item,i)=><ProcessStep key={item.step} item={item} index={i}/>)}
            </div>
          </div>
        </section>

        <section className="sp-cta">
          <div className="sp-cta__grid-bg"/>
          <div className="container sp-cta__inner">
            <span className="label" style={{color:'#555',display:'block',marginBottom:16}}>GET STARTED</span>
            <h2 className="sp-cta__h2">Your quote in<br/><em>24 hours.</em> Guaranteed.</h2>
            <p>A senior engineer responds with a fully itemised quote within one business day.</p>
            <Link href="/contact" className="btn-primary sp-cta__btn">Request a Quote →</Link>
          </div>
        </section>

      </main>
      <Footer />

      <style>{`
        .sp-main{overflow-x:hidden;}
        .sp-hero{position:relative;min-height:100vh;display:flex;align-items:center;background:#000;padding-top:var(--header-h);overflow:hidden;}
        .sp-hero__content{position:relative;z-index:2;padding-top:60px;padding-bottom:60px;}
        .sp-hero__eyebrow{display:flex;align-items:center;justify-content:space-between;margin-bottom:36px;max-width:70ch;}
        .sp-hero__count{font-family:var(--font-mono);font-size:0.62rem;letter-spacing:0.22em;color:rgba(255,255,255,0.2);}
        .sp-hero__h1{display:flex;flex-direction:column;font-family:var(--font-mono);font-weight:700;line-height:0.9;letter-spacing:-0.04em;font-size:clamp(5rem,15vw,11rem);margin-bottom:36px;}
        .sp-hero__line{display:block;overflow:hidden;animation:heroSlide 0.8s cubic-bezier(0.16,1,0.3,1) both;}
        .sp-hero__line:nth-child(1){animation-delay:0.05s;}
        .sp-hero__line:nth-child(2){animation-delay:0.15s;}
        .sp-hero__line:nth-child(3){animation-delay:0.25s;}
        .sp-hero__line--ghost{color:rgba(255,255,255,0.18);}
        @keyframes heroSlide{from{transform:translateY(110%);opacity:0}to{transform:translateY(0);opacity:1}}
        .sp-hero__sub{max-width:46ch;color:rgba(170,170,170,0.65);font-size:clamp(0.9rem,1.4vw,1rem);line-height:1.8;margin-bottom:36px;animation:fadeUp 0.9s 0.4s both;}
        @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
        .sp-hero__tags{display:flex;flex-wrap:wrap;gap:8px;animation:fadeUp 0.9s 0.55s both;}
        .sp-hero__tag{font-family:var(--font-mono);font-size:0.6rem;letter-spacing:0.14em;color:rgba(255,255,255,0.28);border:1px solid rgba(255,255,255,0.1);padding:5px 12px;}
        .sp-intro{padding:clamp(60px,8vw,100px) 0 clamp(40px,5vw,60px);border-top:1px solid rgba(255,255,255,0.06);}
        .sp-intro__inner{max-width:52ch;}
        .sp-intro__inner .label{display:block;margin-bottom:16px;}
        .sp-intro__inner h2{margin-bottom:16px;}
        .sp-process-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:2px;}
        .ps-card{background:#0a0a0a;border:1px solid rgba(255,255,255,0.07);padding:clamp(28px,3.5vw,48px);position:relative;opacity:0;transform:translateY(28px);transition:opacity 0.6s,transform 0.6s,border-color 0.3s;overflow:hidden;}
        .ps-vis{opacity:1;transform:translateY(0);}
        .ps-card:hover{border-color:rgba(255,255,255,0.18);}
        .ps-num{font-family:var(--font-mono);font-size:clamp(2.2rem,4vw,3.4rem);font-weight:700;color:rgba(255,255,255,0.06);line-height:1;margin-bottom:24px;transition:color 0.3s;}
        .ps-card:hover .ps-num{color:rgba(255,255,255,0.14);}
        .ps-conn{position:absolute;top:clamp(28px,3.5vw,48px);right:-1px;width:1px;height:clamp(2.2rem,4vw,3.4rem);background:rgba(255,255,255,0.08);}
        .ps-card:last-child .ps-conn{display:none;}
        .ps-title{font-family:var(--font-mono);font-size:clamp(0.9rem,1.4vw,1.1rem);font-weight:700;margin-bottom:10px;color:#fff;}
        .ps-desc{font-size:0.87rem;line-height:1.75;color:rgba(170,170,170,0.6);max-width:26ch;}
        .sp-cta{position:relative;background:#fff;padding:clamp(80px,10vw,140px) 0;overflow:hidden;}
        .sp-cta__grid-bg{position:absolute;inset:0;background-image:linear-gradient(rgba(0,0,0,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(0,0,0,0.04) 1px,transparent 1px);background-size:44px 44px;pointer-events:none;}
        .sp-cta__inner{position:relative;z-index:2;}
        .sp-cta__h2{font-family:var(--font-mono);font-size:clamp(2rem,5vw,3.8rem);font-weight:700;color:#000;line-height:1.08;margin:16px 0 20px;letter-spacing:-0.03em;}
        .sp-cta__h2 em{font-style:italic;color:rgba(0,0,0,0.35);}
        .sp-cta__inner p{color:#555;}
        .sp-cta__btn{background:#000;color:#fff;border-color:#000;margin-top:36px;display:inline-block;}
        .sp-cta__btn:hover{background:transparent;color:#000;}
        @media(max-width:860px){.sp-process-grid{grid-template-columns:1fr 1fr;}}
        @media(max-width:540px){.sp-process-grid{grid-template-columns:1fr;}.ps-conn{display:none;}}
      `}</style>
    </>
  );
}