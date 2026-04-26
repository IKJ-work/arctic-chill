'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

/* ─────────────────────────────── DATA ────────────────────────────────── */
const stats = [
  { num: 15,   suffix: '+',  label: 'Years in operation' },
  { num: 4200, suffix: '+',  label: 'Units installed' },
  { num: 99.1, suffix: '%',  label: 'First-fix rate', decimal: true },
  { num: 18,   suffix: 'min',label: 'Avg. response time' },
];

const team = [
  { initials: 'AK', name: 'Adeel Khan',   role: 'Chief Engineer',    bio: 'HVAC systems architect with 20 years designing industrial-scale climate solutions across South Asia.' },
  { initials: 'SR', name: 'Sana Raza',    role: 'AI Systems Lead',   bio: 'Computational thermofluid specialist. Developed the Arctic Chill predictive scheduling engine.' },
  { initials: 'FM', name: 'Farhan Mirza', role: 'Field Operations',  bio: 'Leads a team of 32 certified technicians. Personally oversees every Tier-1 installation.' },
];

const values = [
  { label: 'PRECISION',     text: 'Calibration to ±0.1°C. No approximations, no shortcuts.' },
  { label: 'TRANSPARENCY',  text: 'Fixed-price quotes. Every component itemised before we start.' },
  { label: 'LONGEVITY',     text: '10-year parts warranty. We build systems meant to outlast expectations.' },
  { label: 'SPEED',         text: 'Same-day emergency response. 24 / 7 / 365 support line.' },
];

/* ────────────────────── HOOK: scroll progress ─────────────────────────── */
function useScrollProgress(ref: React.RefObject<HTMLElement>) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      if (!ref.current) return;
      const { top, height } = ref.current.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, -top / (height - window.innerHeight)));
      setProgress(p);
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, [ref]);
  return progress;
}

function useInView(ref: React.RefObject<HTMLElement>, threshold = 0.2) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref, threshold]);
  return inView;
}

/* ───────────────────── HERO: 3D perspective grid ──────────────────────── */
function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const scrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => { scrollY.current = window.scrollY; };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
      const scroll = scrollY.current;

      ctx.clearRect(0, 0, W, H);

      /* perspective grid */
      const horizon = H * 0.38 + scroll * 0.12;
      const vp = { x: W / 2, y: horizon };
      const cols = 18;
      const rows = 14;

      // vertical lines radiating from VP
      for (let i = 0; i <= cols; i++) {
        const x = (i / cols) * W;
        const alpha = 0.03 + 0.04 * Math.sin(t * 0.4 + i * 0.3);
        ctx.save();
        ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(vp.x, vp.y);
        ctx.lineTo(x, H);
        ctx.stroke();
        ctx.restore();
      }

      // horizontal grid lines
      for (let j = 1; j <= rows; j++) {
        const frac = j / rows;
        const ease = frac * frac;
        const y = vp.y + (H - vp.y) * ease;
        const alpha = 0.02 + 0.06 * (1 - frac) * Math.abs(Math.sin(t * 0.3 + j * 0.4));
        ctx.save();
        ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.moveTo(0, y); ctx.lineTo(W, y);
        ctx.stroke();
        ctx.restore();
      }

      // floating rings
      [0.28, 0.42, 0.58].forEach((r, i) => {
        const cx = W * 0.5 + Math.sin(t * 0.18 + i) * W * 0.04;
        const cy = H * 0.36 + Math.cos(t * 0.14 + i * 0.7) * H * 0.03 - scroll * 0.08;
        const radius = Math.min(W, H) * r * (1 - scroll / (H * 3));
        if (radius < 0) return;
        ctx.save();
        ctx.strokeStyle = `rgba(255,255,255,${0.04 + i * 0.03})`;
        ctx.lineWidth = 1;
        if (i === 1) ctx.setLineDash([6, 5]);
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      });

      // scanning line
      const scanY = (((t * 0.25) % 1)) * H;
      const scanGrad = ctx.createLinearGradient(0, scanY - 40, 0, scanY + 40);
      scanGrad.addColorStop(0, 'rgba(255,255,255,0)');
      scanGrad.addColorStop(0.5, 'rgba(255,255,255,0.04)');
      scanGrad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = scanGrad;
      ctx.fillRect(0, scanY - 40, W, 80);

      rafRef.current = requestAnimationFrame(draw);
    };
    rafRef.current = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(rafRef.current); ro.disconnect(); };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
    />
  );
}

/* ───────────────────── LAYERED PARALLAX SECTION ───────────────────────── */
function LayeredParallax() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const scrollRef = useRef(0);
  const inView = useInView(wrapRef as React.RefObject<HTMLElement>, 0.05);

  useEffect(() => {
    const onScroll = () => { scrollRef.current = window.scrollY; };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!inView) return;
    const canvas = canvasRef.current!;
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const layers = [
      { speed: 0.06, scale: 0.85, alpha: 0.07, rings: 3,  rot: 0 },
      { speed: 0.04, scale: 0.60, alpha: 0.12, rings: 6,  rot: Math.PI / 6 },
      { speed: 0.02, scale: 0.38, alpha: 0.20, rings: 12, rot: Math.PI / 4 },
      { speed: 0.01, scale: 0.18, alpha: 0.40, rings: 24, rot: Math.PI / 3 },
    ];

    const draw = () => {
      const ctx = canvas.getContext('2d')!;
      const W = canvas.width, H = canvas.height;
      const t = Date.now() / 1000;

      // get local scroll offset
      const rect = canvas.getBoundingClientRect();
      const localScroll = Math.max(0, -rect.top);
      const maxScroll = rect.height;
      const sp = Math.min(1, localScroll / maxScroll);

      ctx.clearRect(0, 0, W, H);

      // Draw 4 concentric ring layers that peel apart on scroll
      layers.forEach((layer, li) => {
        const cx = W / 2;
        const cy = H / 2;
        const maxR = Math.min(W, H) * layer.scale;
        const yOffset = li * sp * H * 0.22;   // each layer drifts down at diff speed
        const xOffset = (li % 2 === 0 ? 1 : -1) * sp * W * 0.07 * li;
        const alphaBoost = 0.5 + sp * 0.5;

        ctx.save();
        ctx.translate(cx + xOffset, cy + yOffset);
        ctx.rotate(layer.rot + t * layer.speed * (li % 2 === 0 ? 1 : -1));
        ctx.globalAlpha = layer.alpha * alphaBoost;
        ctx.strokeStyle = '#fff';

        for (let ri = 0; ri < layer.rings; ri++) {
          const r = maxR * ((ri + 1) / layer.rings);
          const lineW = li === 3 ? 0.5 : 1 - li * 0.18;
          ctx.lineWidth = lineW;

          if (li === 1 && ri % 2 === 0) ctx.setLineDash([4, 6]);
          else if (li === 0) ctx.setLineDash([2, 12]);
          else ctx.setLineDash([]);

          ctx.beginPath();
          ctx.arc(0, 0, r, 0, Math.PI * 2);
          ctx.stroke();
        }

        // radial spokes on innermost layer
        if (li === 3) {
          for (let si = 0; si < 24; si++) {
            const angle = (si / 24) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(Math.cos(angle) * maxR, Math.sin(angle) * maxR);
            ctx.stroke();
          }
        }

        ctx.restore();
      });

      // center AC logo
      ctx.save();
      const logoAlpha = 0.7 + sp * 0.3;
      ctx.globalAlpha = logoAlpha;
      ctx.fillStyle = '#fff';
      ctx.font = `700 ${Math.max(28, W * 0.06)}px 'Space Mono', monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('AC', W / 2, H / 2 - sp * H * 0.05);
      ctx.globalAlpha = 0.3 * logoAlpha;
      ctx.font = `${Math.max(9, W * 0.018)}px 'Space Mono', monospace`;
      ctx.letterSpacing = '0.25em';
      ctx.fillText('ARCTIC CHILL', W / 2, H / 2 + Math.max(28, W * 0.06) * 0.7 - sp * H * 0.05);
      ctx.restore();

      // data readouts appear as layers separate
      if (sp > 0.3) {
        const readouts = ['TEMP: 18.4°C', 'SEER: 28.3', 'COP: 4.7', 'Hz: 62.1'];
        readouts.forEach((txt, i) => {
          const angle = (i / readouts.length) * Math.PI * 2 - Math.PI / 2;
          const r = Math.min(W, H) * 0.38;
          const rx = W / 2 + Math.cos(angle) * r;
          const ry = H / 2 + Math.sin(angle) * r;
          ctx.save();
          ctx.globalAlpha = Math.max(0, (sp - 0.3) / 0.7) * 0.7;
          ctx.fillStyle = '#fff';
          ctx.font = `${Math.max(8, W * 0.018)}px 'Space Mono', monospace`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(txt, rx, ry);
          ctx.restore();
        });
      }

      rafRef.current = requestAnimationFrame(draw);
    };
    rafRef.current = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(rafRef.current); ro.disconnect(); };
  }, [inView]);

  return (
    <div ref={wrapRef} className="lp-wrap">
      <div className="lp-sticky">
        <canvas ref={canvasRef} className="lp-canvas" />
        <div className="lp-labels">
          <div className="lp-label lp-label--tl">
            <span>LAYER 01</span>
            <span>OUTER SHELL</span>
          </div>
          <div className="lp-label lp-label--tr">
            <span>LAYER 04</span>
            <span>CORE ENGINE</span>
          </div>
          <div className="lp-label lp-label--bl">
            <span>∅ 2400mm</span>
          </div>
          <div className="lp-label lp-label--br">
            <span>REV. 2024.3</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── STAT COUNTER ───────────────────────────────── */
function StatCounter({ num, suffix, label, decimal }: typeof stats[0]) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref as React.RefObject<HTMLElement>, 0.5);
  const [current, setCurrent] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;
    const duration = 1600;
    const start = performance.now();
    const animate = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const ease = 1 - Math.pow(1 - p, 3);
      setCurrent(ease * num);
      if (p < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [inView, num]);

  const display = decimal
    ? current.toFixed(1)
    : current >= 1000
    ? Math.floor(current).toLocaleString()
    : Math.floor(current);

  return (
    <div ref={ref} className="stat-card">
      <div className="stat-card__num">
        {display}<span className="stat-card__suffix">{suffix}</span>
      </div>
      <div className="stat-card__label">{label}</div>
      <div className="stat-card__bar">
        <div className="stat-card__bar-fill" style={{ width: inView ? '100%' : '0%' }} />
      </div>
    </div>
  );
}

/* ──────────────────────── TEAM CARD ───────────────────────────────────── */
function TeamCard({ member, index }: { member: typeof team[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref as React.RefObject<HTMLElement>, 0.2);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setMousePos({ x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height });
  };
  const onMouseLeave = () => setMousePos({ x: 0.5, y: 0.5 });

  const rotX = (mousePos.y - 0.5) * -14;
  const rotY = (mousePos.x - 0.5) * 14;

  return (
    <div
      ref={ref}
      className={`tc ${inView ? 'tc--visible' : ''}`}
      style={{ transitionDelay: `${index * 0.12}s` }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      <div
        className="tc__inner"
        style={{ transform: `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg)` }}
      >
        {/* Holographic shimmer */}
        <div
          className="tc__holo"
          style={{
            background: `radial-gradient(ellipse at ${mousePos.x * 100}% ${mousePos.y * 100}%, rgba(255,255,255,0.08) 0%, transparent 70%)`,
          }}
        />
        <div className="tc__avatar">
          <svg viewBox="0 0 60 60" width="60" height="60">
            <circle cx="30" cy="30" r="29" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
            <circle cx="30" cy="30" r="22" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" strokeDasharray="4 4" />
            <text x="30" y="36" textAnchor="middle" fill="#fff" fontFamily="Space Mono, monospace" fontSize="14" fontWeight="700">
              {member.initials}
            </text>
          </svg>
        </div>
        <h3 className="tc__name">{member.name}</h3>
        <span className="tc__role">{member.role}</span>
        <p className="tc__bio">{member.bio}</p>
        <div className="tc__corner tc__corner--tl" />
        <div className="tc__corner tc__corner--br" />
      </div>
    </div>
  );
}

/* ─────────────────────── VALUES GRID ──────────────────────────────────── */
function ValueCard({ v, index }: { v: typeof values[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref as React.RefObject<HTMLElement>, 0.3);
  return (
    <div
      ref={ref}
      className={`vc ${inView ? 'vc--visible' : ''}`}
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <div className="vc__index">{String(index + 1).padStart(2, '0')}</div>
      <span className="vc__label">{v.label}</span>
      <p className="vc__text">{v.text}</p>
      <div className="vc__line" />
    </div>
  );
}

/* ──────────────────────── STORY SECTION ──────────────────────────────── */
function StorySection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref as React.RefObject<HTMLElement>, 0.1);

  return (
    <div ref={ref} className={`story ${inView ? 'story--visible' : ''}`}>
      <div className="story__text">
        <span className="label" style={{ display: 'block', marginBottom: 16 }}>OUR STORY</span>
        <h2 style={{ marginBottom: 24 }}>Fifteen years of<br/>getting it right.</h2>
        <p style={{ marginBottom: 20 }}>
          Arctic Chill started with a single premise: that AC installation
          in Pakistan was treated as a commodity, not a craft. Our founders
          — both trained refrigeration engineers — set out to change that.
        </p>
        <p style={{ marginBottom: 20 }}>
          Today we operate across Karachi, Lahore, and Islamabad with a
          fleet of sensor-equipped vans, a 24/7 remote monitoring centre,
          and a diagnostic lab that can model an entire building's thermal
          profile before a single bracket is drilled.
        </p>
        <p>
          We have never lost a client to a competitor. That is not a boast
          — it is a benchmark we hold ourselves accountable to, every day.
        </p>
      </div>

      {/* Animated mechanical diagram */}
      <div className="story__diagram">
        <StoryDiagram />
      </div>
    </div>
  );
}

function StoryDiagram() {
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

      const cx = W * 0.5, cy = H * 0.48;

      // Outer border
      ctx.save();
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.lineWidth = 1;
      ctx.strokeRect(W * 0.06, H * 0.06, W * 0.88, H * 0.88);
      ctx.restore();

      // Year timeline on left edge
      const years = ['2009', '2012', '2015', '2018', '2021', '2024'];
      years.forEach((yr, i) => {
        const y = H * 0.12 + (i / (years.length - 1)) * H * 0.76;
        ctx.save();
        ctx.globalAlpha = 0.18 + 0.1 * Math.sin(t * 0.5 + i);
        ctx.fillStyle = '#fff';
        ctx.font = `${Math.max(7, W * 0.022)}px 'Space Mono', monospace`;
        ctx.textAlign = 'left';
        ctx.fillText(yr, W * 0.09, y + 4);
        ctx.strokeStyle = 'rgba(255,255,255,0.1)';
        ctx.lineWidth = 0.5;
        ctx.beginPath(); ctx.moveTo(W * 0.16, y); ctx.lineTo(W * 0.94, y); ctx.stroke();
        ctx.restore();
      });

      // Rotating gears
      const gears = [
        { cx: cx - W * 0.18, cy: cy, r: Math.min(W, H) * 0.14, teeth: 12, speed: 0.22 },
        { cx: cx + W * 0.18, cy: cy, r: Math.min(W, H) * 0.14, teeth: 12, speed: -0.22 },
        { cx, cy: cy - H * 0.2,  r: Math.min(W, H) * 0.08, teeth: 8,  speed: 0.38 },
      ];

      gears.forEach(({ cx: gx, cy: gy, r, teeth, speed }) => {
        const angle = t * speed;
        ctx.save();
        ctx.translate(gx, gy);
        ctx.rotate(angle);
        ctx.strokeStyle = 'rgba(255,255,255,0.18)';
        ctx.lineWidth = 1;

        ctx.beginPath();
        for (let i = 0; i < teeth; i++) {
          const a0 = (i / teeth) * Math.PI * 2;
          const a1 = a0 + Math.PI / teeth * 0.6;
          const a2 = a0 + Math.PI / teeth;
          ctx.moveTo(Math.cos(a0) * r * 0.8, Math.sin(a0) * r * 0.8);
          ctx.lineTo(Math.cos(a0) * r, Math.sin(a0) * r);
          ctx.lineTo(Math.cos(a1) * r, Math.sin(a1) * r);
          ctx.lineTo(Math.cos(a2) * r * 0.8, Math.sin(a2) * r * 0.8);
        }
        ctx.closePath();
        ctx.stroke();

        // inner circle
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.35, 0, Math.PI * 2);
        ctx.stroke();

        ctx.restore();
      });

      // center stat
      ctx.save();
      ctx.globalAlpha = 0.6 + 0.2 * Math.sin(t * 0.7);
      ctx.fillStyle = '#fff';
      ctx.font = `700 ${Math.max(16, W * 0.05)}px 'Space Mono', monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('15', cx, cy - 8);
      ctx.globalAlpha = 0.25;
      ctx.font = `${Math.max(8, W * 0.022)}px 'Space Mono', monospace`;
      ctx.fillText('YEARS', cx, cy + Math.max(16, W * 0.05) * 0.7);
      ctx.restore();

      rafRef.current = requestAnimationFrame(draw);
    };
    rafRef.current = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(rafRef.current); ro.disconnect(); };
  }, []);

  return <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block' }} />;
}

/* ──────────────────────────── PAGE ────────────────────────────────────── */
export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="about-page">

        {/* ── HERO ──────────────────────────────────────────────────── */}
        <section className="ap-hero">
          <HeroCanvas />
          <div className="ap-hero__content container">
            <div className="ap-hero__tag">
              <span>EST. 2009</span>
              <span className="ap-hero__tag-sep">///</span>
              <span>KARACHI, PK</span>
            </div>
            <h1 className="ap-hero__h1">
              <span className="ap-hero__line ap-hero__line--1">WHO</span>
              <span className="ap-hero__line ap-hero__line--2">WE</span>
              <span className="ap-hero__line ap-hero__line--3 ap-hero__line--dim">ARE.</span>
            </h1>
            <p className="ap-hero__sub">
              Founded in 2009 in Karachi, Arctic Chill has grown from a two-man
              service team into the region's most technically advanced AC company.
              We combine aerospace-grade diagnostics with old-fashioned accountability.
            </p>
            <div className="ap-hero__scroll-hint">
              <div className="ap-hero__scroll-line" />
              <span>SCROLL</span>
            </div>
          </div>

          {/* corner readouts */}
          <div className="ap-hero__corner ap-hero__corner--tl">
            <span>ABOUT</span>
            <span>PAGE_01</span>
          </div>
          <div className="ap-hero__corner ap-hero__corner--tr">
            <span>AC_SYS_v3.2</span>
          </div>
          <div className="ap-hero__corner ap-hero__corner--bl">
            <span>24.87°N 67.06°E</span>
          </div>
        </section>

        {/* ── STORY ─────────────────────────────────────────────────── */}
        <section className="section">
          <div className="container">
            <StorySection />
          </div>
        </section>

        {/* ── LAYERED PARALLAX ──────────────────────────────────────── */}
        <section className="ap-parallax-section">
          <div className="ap-parallax-label">
            <span className="label">SCROLL TO DISASSEMBLE</span>
          </div>
          <LayeredParallax />
          <div className="ap-parallax-caption container">
            <span className="label">ENGINEERING LAYERS</span>
            <h2>Built in depth,<br/>not just on the surface.</h2>
            <p>Four concentric engineering disciplines converge in every Arctic Chill unit. Outer thermal shell, airflow geometry, compressor assembly, and the AI processing core — each tuned in isolation, lethal in combination.</p>
          </div>
        </section>

        {/* ── STATS ─────────────────────────────────────────────────── */}
        <section className="section">
          <div className="container">
            <div className="ap-stats-header">
              <span className="label">BY THE NUMBERS</span>
              <h2>Performance, measured.</h2>
            </div>
            <div className="ap-stats-grid">
              {stats.map((s) => <StatCounter key={s.label} {...s} />)}
            </div>
          </div>
        </section>

        <hr className="divider" />

        {/* ── VALUES ────────────────────────────────────────────────── */}
        <section className="section">
          <div className="container">
            <div className="section-header">
              <span className="label">WHAT DRIVES US</span>
              <h2>Core values, not<br/>talking points.</h2>
            </div>
            <div className="ap-values-grid">
              {values.map((v, i) => <ValueCard key={v.label} v={v} index={i} />)}
            </div>
          </div>
        </section>

        <hr className="divider" />

        {/* ── TEAM ──────────────────────────────────────────────────── */}
        <section className="section">
          <div className="container">
            <div className="section-header">
              <span className="label">THE TEAM</span>
              <h2>The engineers<br/>behind the system.</h2>
              <p>Every client has a named lead engineer responsible for their account — not a ticket number, a person.</p>
            </div>
            <div className="ap-team-grid">
              {team.map((m, i) => <TeamCard key={m.name} member={m} index={i} />)}
            </div>
          </div>
        </section>

        {/* ── CTA ───────────────────────────────────────────────────── */}
        <section className="ap-cta">
          <div className="ap-cta__bg" />
          <div className="container ap-cta__inner">
            <span className="label" style={{ color: '#555', display: 'block', marginBottom: 16 }}>WORK WITH US</span>
            <h2 className="ap-cta__h2">Let's build something<br/><em>cold</em> together.</h2>
            <p>Whether it's a single split unit or a 40-floor commercial deployment, we apply the same obsessive precision.</p>
            <Link href="/contact" className="btn-primary" style={{ marginTop: 40, display: 'inline-block' }}>
              Get in Touch →
            </Link>
          </div>
        </section>

      </main>
      <Footer />

      <style>{`
        /* ── Global page ─────────────────────────────────── */
        .about-page {
          overflow-x: hidden;
        }

        /* ── HERO ────────────────────────────────────────── */
        .ap-hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          overflow: hidden;
          padding-top: var(--header-h);
          background: #000;
        }

        .ap-hero__content {
          position: relative;
          z-index: 2;
          padding-top: 60px;
          padding-bottom: 60px;
        }

        .ap-hero__tag {
          display: flex;
          align-items: center;
          gap: 12px;
          font-family: var(--font-mono);
          font-size: 0.65rem;
          letter-spacing: 0.22em;
          color: rgba(255,255,255,0.35);
          margin-bottom: 40px;
        }
        .ap-hero__tag-sep { color: rgba(255,255,255,0.15); }

        .ap-hero__h1 {
          display: flex;
          flex-direction: column;
          font-family: var(--font-mono);
          font-weight: 700;
          line-height: 0.92;
          letter-spacing: -0.04em;
          font-size: clamp(5rem, 16vw, 13rem);
          margin-bottom: 40px;
        }

        .ap-hero__line { display: block; overflow: hidden; }
        .ap-hero__line--1 { animation: slideUp 0.8s 0.1s both; }
        .ap-hero__line--2 { animation: slideUp 0.8s 0.22s both; }
        .ap-hero__line--3 { animation: slideUp 0.8s 0.34s both; }
        .ap-hero__line--dim { color: rgba(255,255,255,0.22); }

        @keyframes slideUp {
          from { transform: translateY(110%); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }

        .ap-hero__sub {
          max-width: 46ch;
          font-size: clamp(0.9rem, 1.4vw, 1rem);
          color: rgba(170,170,170,0.7);
          line-height: 1.8;
          animation: fadeIn 1s 0.6s both;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .ap-hero__scroll-hint {
          position: absolute;
          bottom: 36px;
          right: clamp(20px, 5vw, 60px);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          font-family: var(--font-mono);
          font-size: 0.58rem;
          letter-spacing: 0.22em;
          color: rgba(255,255,255,0.2);
        }
        .ap-hero__scroll-line {
          width: 1px;
          height: 48px;
          background: linear-gradient(to bottom, rgba(255,255,255,0.3), transparent);
          animation: scrollPulse 2s ease-in-out infinite;
        }
        @keyframes scrollPulse {
          0%,100% { opacity:0.3; } 50% { opacity:1; }
        }

        /* Corner readouts */
        .ap-hero__corner {
          position: absolute;
          font-family: var(--font-mono);
          font-size: 0.58rem;
          letter-spacing: 0.16em;
          color: rgba(255,255,255,0.18);
          display: flex;
          flex-direction: column;
          gap: 4px;
          z-index: 2;
        }
        .ap-hero__corner--tl { top: calc(var(--header-h) + 20px); left: clamp(20px,5vw,60px); }
        .ap-hero__corner--tr { top: calc(var(--header-h) + 20px); right: clamp(20px,5vw,60px); text-align: right; }
        .ap-hero__corner--bl { bottom: 40px; left: clamp(20px,5vw,60px); }

        /* ── STORY ───────────────────────────────────────── */
        .story {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(40px, 6vw, 90px);
          align-items: center;
          opacity: 0;
          transform: translateY(32px);
          transition: opacity 0.8s, transform 0.8s;
        }
        .story--visible { opacity: 1; transform: translateY(0); }

        .story__text h2 { margin-bottom: 24px; }
        .story__text p  { color: rgba(170,170,170,0.75); max-width: 46ch; }

        .story__diagram {
          aspect-ratio: 1 / 1;
          border: 1px solid rgba(255,255,255,0.08);
          background: #060606;
          position: relative;
          overflow: hidden;
        }

        /* ── PARALLAX SECTION ────────────────────────────── */
        .ap-parallax-section {
          position: relative;
          padding-bottom: clamp(60px, 8vw, 120px);
        }

        .ap-parallax-label {
          text-align: center;
          padding: clamp(40px, 5vw, 70px) 0 20px;
          position: relative;
          z-index: 2;
        }

        .lp-wrap {
          height: 250vh;
          position: relative;
        }

        .lp-sticky {
          position: sticky;
          top: 0;
          height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          background: #000;
        }

        .lp-canvas {
          width: min(80vw, 80vh);
          height: min(80vw, 80vh);
          display: block;
        }

        .lp-labels {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }

        .lp-label {
          position: absolute;
          font-family: var(--font-mono);
          font-size: 0.58rem;
          letter-spacing: 0.18em;
          color: rgba(255,255,255,0.2);
          display: flex;
          flex-direction: column;
          gap: 3px;
        }
        .lp-label--tl { top: clamp(20px,4vw,48px); left: clamp(20px,4vw,48px); }
        .lp-label--tr { top: clamp(20px,4vw,48px); right: clamp(20px,4vw,48px); text-align: right; }
        .lp-label--bl { bottom: clamp(20px,4vw,48px); left: clamp(20px,4vw,48px); }
        .lp-label--br { bottom: clamp(20px,4vw,48px); right: clamp(20px,4vw,48px); text-align: right; }

        .ap-parallax-caption {
          text-align: center;
          padding-top: clamp(40px, 5vw, 80px);
          max-width: 52ch;
          margin: 0 auto;
        }
        .ap-parallax-caption .label { display: block; margin-bottom: 16px; }
        .ap-parallax-caption h2 { margin-bottom: 16px; }
        .ap-parallax-caption p { margin: 0 auto; }

        /* ── STATS ───────────────────────────────────────── */
        .ap-stats-header { margin-bottom: clamp(40px,5vw,60px); }
        .ap-stats-header h2 { margin-top: 12px; }

        .ap-stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2px;
        }

        .stat-card {
          background: #0a0a0a;
          border: 1px solid rgba(255,255,255,0.07);
          padding: clamp(28px, 4vw, 48px);
          position: relative;
          overflow: hidden;
          transition: border-color 0.4s;
        }
        .stat-card:hover { border-color: rgba(255,255,255,0.2); }

        .stat-card__num {
          font-family: var(--font-mono);
          font-size: clamp(2rem, 4vw, 3.2rem);
          font-weight: 700;
          line-height: 1;
          color: #fff;
          display: block;
          margin-bottom: 10px;
        }
        .stat-card__suffix {
          font-size: 0.55em;
          color: rgba(255,255,255,0.45);
          margin-left: 2px;
        }
        .stat-card__label {
          font-family: var(--font-mono);
          font-size: 0.62rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.35);
          display: block;
        }
        .stat-card__bar {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 2px;
          background: rgba(255,255,255,0.04);
          overflow: hidden;
        }
        .stat-card__bar-fill {
          height: 100%;
          background: #fff;
          transition: width 1.6s cubic-bezier(0.16,1,0.3,1);
        }

        /* ── VALUES ──────────────────────────────────────── */
        .ap-values-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2px;
        }

        .vc {
          background: #0a0a0a;
          border: 1px solid rgba(255,255,255,0.07);
          padding: clamp(28px, 4vw, 52px);
          position: relative;
          overflow: hidden;
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.6s, transform 0.6s, border-color 0.3s;
        }
        .vc--visible { opacity: 1; transform: translateY(0); }
        .vc:hover { border-color: rgba(255,255,255,0.18); }

        .vc__index {
          font-family: var(--font-mono);
          font-size: 0.6rem;
          letter-spacing: 0.18em;
          color: rgba(255,255,255,0.12);
          margin-bottom: 20px;
        }
        .vc__label {
          display: block;
          font-family: var(--font-mono);
          font-size: 0.72rem;
          letter-spacing: 0.22em;
          color: #fff;
          margin-bottom: 14px;
        }
        .vc__text {
          font-size: 0.92rem;
          line-height: 1.75;
          color: rgba(170,170,170,0.7);
          max-width: 38ch;
        }
        .vc__line {
          position: absolute;
          bottom: 0; left: 0;
          height: 1px;
          width: 0;
          background: rgba(255,255,255,0.2);
          transition: width 0.8s 0.3s ease;
        }
        .vc--visible .vc__line { width: 100%; }

        /* ── TEAM ────────────────────────────────────────── */
        .ap-team-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2px;
        }

        .tc {
          opacity: 0;
          transform: translateY(36px);
          transition: opacity 0.7s, transform 0.7s;
          cursor: default;
        }
        .tc--visible { opacity: 1; transform: translateY(0); }

        .tc__inner {
          background: #0a0a0a;
          border: 1px solid rgba(255,255,255,0.08);
          padding: clamp(28px, 4vw, 48px);
          position: relative;
          overflow: hidden;
          transition: border-color 0.3s, transform 0.1s ease;
          will-change: transform;
        }
        .tc--visible .tc__inner:hover { border-color: rgba(255,255,255,0.22); }

        .tc__holo {
          position: absolute;
          inset: 0;
          pointer-events: none;
          transition: background 0.1s ease;
        }

        .tc__avatar {
          margin-bottom: 24px;
        }

        .tc__name {
          font-family: var(--font-mono);
          font-size: clamp(1rem, 1.5vw, 1.15rem);
          font-weight: 700;
          margin-bottom: 6px;
          color: #fff;
        }
        .tc__role {
          display: block;
          font-family: var(--font-mono);
          font-size: 0.62rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.35);
          margin-bottom: 18px;
        }
        .tc__bio {
          font-size: 0.88rem;
          line-height: 1.75;
          color: rgba(170,170,170,0.65);
        }

        /* corner accents on team cards */
        .tc__corner {
          position: absolute;
          width: 12px;
          height: 12px;
          border-color: rgba(255,255,255,0.22);
          border-style: solid;
          opacity: 0;
          transition: opacity 0.4s;
        }
        .tc--visible .tc__corner { opacity: 1; }
        .tc__corner--tl { top: 12px; left: 12px; border-width: 1px 0 0 1px; }
        .tc__corner--br { bottom: 12px; right: 12px; border-width: 0 1px 1px 0; }

        /* ── CTA ─────────────────────────────────────────── */
        .ap-cta {
          position: relative;
          padding: clamp(80px, 10vw, 140px) 0;
          overflow: hidden;
          background: #fff;
        }
        .ap-cta__bg {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px);
          background-size: 48px 48px;
          pointer-events: none;
        }
        .ap-cta__inner {
          position: relative;
          z-index: 2;
        }
        .ap-cta__h2 {
          font-size: clamp(2rem, 5vw, 3.8rem);
          color: #000;
          margin-bottom: 20px;
          line-height: 1.1;
        }
        .ap-cta__h2 em {
          font-style: italic;
          color: rgba(0,0,0,0.4);
        }
        .ap-cta__inner p { color: #555; margin-bottom: 0; }
        .ap-cta__inner .btn-primary {
          background: #000;
          color: #fff;
          border-color: #000;
        }
        .ap-cta__inner .btn-primary:hover {
          background: transparent;
          color: #000;
        }

        /* ── Responsive ──────────────────────────────────── */
        @media (max-width: 900px) {
          .story { grid-template-columns: 1fr; }
          .story__diagram { aspect-ratio: 4/3; }
          .ap-stats-grid { grid-template-columns: repeat(2, 1fr); }
          .ap-team-grid { grid-template-columns: 1fr; }
        }

        @media (max-width: 600px) {
          .ap-hero__h1 { font-size: clamp(4rem, 20vw, 7rem); }
          .ap-values-grid { grid-template-columns: 1fr; }
          .ap-stats-grid { grid-template-columns: 1fr 1fr; }
        }
      `}</style>
    </>
  );
}