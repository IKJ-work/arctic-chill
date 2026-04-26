'use client';

import { useEffect, useRef, useState } from 'react';

const STEPS = [
  { id: 'casing',    label: 'OUTER CASING' },
  { id: 'compressor', label: 'COMPRESSOR' },
  { id: 'coils',     label: 'COILS' },
  { id: 'fan',       label: 'TURBINE FAN' },
  { id: 'pcb',       label: 'SMART PCB' },
  { id: 'sensors',   label: 'AI SENSORS' },
  { id: 'final',     label: 'EFFICIENCY A+' },
];

/* ── Canvas drawing helpers ─────────────────────────────────── */
function drawAC(ctx: CanvasRenderingContext2D, progress: number, W: number, H: number) {
  ctx.clearRect(0, 0, W, H);
  const cx = W / 2;
  const cy = H / 2;
  const scale = Math.min(W, H) * 0.0038;

  // Progress splits: 7 phases, each ~1/7 wide
  const ph = (i: number) => Math.max(0, Math.min(1, (progress - i / 7) * 7));

  ctx.save();
  ctx.strokeStyle = '#fff';
  ctx.fillStyle = '#fff';
  ctx.lineWidth = 1.5;

  /* ── PHASE 0 — Outer Casing ───────────────────────────────── */
  const casingAlpha = 1 - ph(0);
  if (casingAlpha > 0) {
    ctx.save();
    ctx.globalAlpha = casingAlpha;
    // Main body rectangle
    ctx.strokeRect(cx - 100 * scale, cy - 68 * scale, 200 * scale, 136 * scale);
    // Vents on the right side
    for (let i = 0; i < 6; i++) {
      const vy = cy - 40 * scale + i * 14 * scale;
      ctx.beginPath();
      ctx.moveTo(cx + 65 * scale, vy);
      ctx.lineTo(cx + 90 * scale, vy);
      ctx.stroke();
    }
    // Top ridge
    ctx.strokeRect(cx - 90 * scale, cy - 75 * scale, 180 * scale, 8 * scale);
    // Bottom ridge
    ctx.strokeRect(cx - 90 * scale, cy + 67 * scale, 180 * scale, 8 * scale);
    // Brand panel
    ctx.strokeRect(cx - 80 * scale, cy - 58 * scale, 60 * scale, 20 * scale);
    ctx.font = `${7 * scale}px 'Space Mono', monospace`;
    ctx.fillStyle = `rgba(255,255,255,${casingAlpha})`;
    ctx.textAlign = 'center';
    ctx.fillText('ARCTIC', cx - 50 * scale, cy - 45 * scale);
    // Corner bolts
    const boltPos = [
      [cx - 95 * scale, cy - 63 * scale],
      [cx + 95 * scale, cy - 63 * scale],
      [cx - 95 * scale, cy + 63 * scale],
      [cx + 95 * scale, cy + 63 * scale],
    ];
    boltPos.forEach(([bx, by]) => {
      ctx.beginPath();
      ctx.arc(bx, by, 3 * scale, 0, Math.PI * 2);
      ctx.stroke();
    });

    if (progress < 1 / 7) {
      drawLabel(ctx, 'OUTER CASING', cx + 115 * scale, cy - 50 * scale, casingAlpha);
    }
    ctx.restore();
  }

  /* ── PHASE 1 — Compressor ─────────────────────────────────── */
  const compP = ph(1);
  const compX = cx + compP * 160 * scale;
  const compS = 1 - compP * 0.5;
  const compAlpha = 1 - compP * 0.4;
  ctx.save();
  ctx.globalAlpha = compAlpha;
  ctx.translate(compX, cy + 10 * scale);
  ctx.scale(compS, compS);
  // Compressor: cylinder shape
  ctx.beginPath();
  ctx.ellipse(0, -30 * scale, 30 * scale, 10 * scale, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeRect(-30 * scale, -30 * scale, 60 * scale, 60 * scale);
  ctx.beginPath();
  ctx.ellipse(0, 30 * scale, 30 * scale, 10 * scale, 0, 0, Math.PI * 2);
  ctx.stroke();
  // Pipes
  ctx.beginPath();
  ctx.moveTo(30 * scale, -10 * scale);
  ctx.lineTo(48 * scale, -10 * scale);
  ctx.lineTo(48 * scale, -30 * scale);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(30 * scale, 10 * scale);
  ctx.lineTo(48 * scale, 10 * scale);
  ctx.lineTo(48 * scale, 30 * scale);
  ctx.stroke();
  // Label
  ctx.font = `${6 * scale}px 'Space Mono', monospace`;
  ctx.fillStyle = '#aaa';
  ctx.textAlign = 'center';
  ctx.fillText('COMP', 0, 0);
  if (compP > 0.1 && compP < 0.95) {
    drawLabel(ctx, 'COMPRESSOR', 64 * scale, 0, Math.min(compP * 3, 1));
  }
  ctx.restore();

  /* ── PHASE 2 — Condenser Coils ────────────────────────────── */
  const coilP = ph(2);
  ctx.save();
  ctx.globalAlpha = 1 - coilP * 0.5;
  // Draw coil spirals
  const coilCount = 5;
  for (let i = 0; i < coilCount; i++) {
    const angle = (i / coilCount) * Math.PI * 2 + coilP * Math.PI * 3;
    const r = (40 + coilP * 120) * scale;
    const coilCx = cx + Math.cos(angle) * r * 0.9;
    const coilCy = cy + Math.sin(angle) * r * 0.5;
    ctx.save();
    ctx.translate(coilCx, coilCy);
    ctx.rotate(angle + coilP * Math.PI);
    // U-shaped coil
    for (let j = 0; j < 3; j++) {
      ctx.beginPath();
      ctx.moveTo((-15 + j * 5) * scale, -12 * scale);
      ctx.lineTo((-15 + j * 5) * scale, 12 * scale);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(0, 12 * scale, 10 * scale, 0, Math.PI);
    ctx.stroke();
    ctx.restore();
  }
  if (coilP > 0.1 && coilP < 0.9) {
    drawLabel(ctx, 'CONDENSER COILS', cx - 30 * scale, cy - 100 * scale, Math.min(coilP * 4, 1));
  }
  ctx.restore();

  /* ── PHASE 3 — Fan blades ─────────────────────────────────── */
  const fanP = ph(3);
  const fanRotSpeed = fanP * Math.PI * 8;
  const fanLift = fanP * -80 * scale;
  ctx.save();
  ctx.globalAlpha = 1 - fanP * 0.7;
  ctx.translate(cx - 30 * scale, cy + fanLift);
  ctx.rotate(fanRotSpeed);
  const bladeCount = 5;
  for (let i = 0; i < bladeCount; i++) {
    const a = (i / bladeCount) * Math.PI * 2;
    ctx.save();
    ctx.rotate(a);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(
      4 * scale, -8 * scale,
      20 * scale, -10 * scale,
      22 * scale, -4 * scale
    );
    ctx.bezierCurveTo(
      24 * scale, 2 * scale,
      8 * scale, 4 * scale,
      0, 0
    );
    ctx.stroke();
    ctx.restore();
  }
  // Center hub
  ctx.beginPath();
  ctx.arc(0, 0, 6 * scale, 0, Math.PI * 2);
  ctx.stroke();
  if (fanP > 0.15 && fanP < 0.9) {
    drawLabel(ctx, 'TURBINE FAN', 50 * scale, 0, Math.min(fanP * 3, 1));
  }
  ctx.restore();

  /* ── PHASE 4 — Control board / PCB ───────────────────────── */
  const pcbP = ph(4);
  const pcbX = cx - pcbP * 150 * scale;
  ctx.save();
  ctx.globalAlpha = 1 - pcbP * 0.5;
  ctx.translate(pcbX, cy - 20 * scale);
  // PCB outline
  ctx.strokeRect(-38 * scale, -22 * scale, 76 * scale, 44 * scale);
  // Traces
  ctx.setLineDash([3 * scale, 3 * scale]);
  ctx.beginPath();
  ctx.moveTo(-30 * scale, -10 * scale);
  ctx.lineTo(-10 * scale, -10 * scale);
  ctx.lineTo(-10 * scale, 5 * scale);
  ctx.lineTo(10 * scale, 5 * scale);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(10 * scale, -15 * scale);
  ctx.lineTo(30 * scale, -15 * scale);
  ctx.lineTo(30 * scale, 10 * scale);
  ctx.stroke();
  ctx.setLineDash([]);
  // Chips
  ctx.strokeRect(-28 * scale, -18 * scale, 14 * scale, 10 * scale);
  ctx.strokeRect(5 * scale, -18 * scale, 18 * scale, 12 * scale);
  ctx.strokeRect(-8 * scale, 4 * scale, 12 * scale, 10 * scale);
  // Capacitors
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(-25 * scale + i * 20 * scale, 14 * scale, 4 * scale, 0, Math.PI * 2);
    ctx.stroke();
  }
  if (pcbP > 0.15 && pcbP < 0.9) {
    drawLabel(ctx, 'SMART PCB', -80 * scale, 0, Math.min(pcbP * 3, 1));
  }
  ctx.restore();

  /* ── PHASE 5 — Smart sensors ──────────────────────────────── */
  const senP = ph(5);
  const sensorPoints = [
    { ax: -1.4, ay: -1.2 },
    { ax: 1.5,  ay: -0.8 },
    { ax: -0.6, ay: 1.5 },
    { ax: 1.2,  ay: 1.3 },
    { ax: 0,    ay: -1.8 },
    { ax: -1.8, ay: 0.3 },
    { ax: 1.8,  ay: 0.1 },
    { ax: 0.5,  ay: 1.9 },
  ];
  ctx.save();
  sensorPoints.forEach(({ ax, ay }, idx) => {
    const baseR = 30 * scale;
    const explodeR = senP * 100 * scale;
    const sx = cx + ax * (baseR + explodeR);
    const sy = cy + ay * (baseR + explodeR);
    const glowAlpha = 0.6 + 0.4 * Math.sin(Date.now() / 400 + idx);
    ctx.globalAlpha = (1 - senP * 0.6) * glowAlpha;

    // Outer ring
    ctx.beginPath();
    ctx.arc(sx, sy, 7 * scale, 0, Math.PI * 2);
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1 * scale;
    ctx.stroke();
    // Inner dot
    ctx.beginPath();
    ctx.arc(sx, sy, 2.5 * scale, 0, Math.PI * 2);
    ctx.fillStyle = '#fff';
    ctx.fill();
    // Glow ring
    const grad = ctx.createRadialGradient(sx, sy, 2 * scale, sx, sy, 14 * scale);
    grad.addColorStop(0, `rgba(255,255,255,${glowAlpha * 0.4})`);
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.beginPath();
    ctx.arc(sx, sy, 14 * scale, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();
    // Line back to center
    if (senP < 0.8) {
      ctx.globalAlpha = (1 - senP) * 0.3;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(sx, sy);
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 0.5;
      ctx.stroke();
    }
  });
  if (senP > 0.1 && senP < 0.9) {
    ctx.globalAlpha = Math.min(senP * 3, 1);
    drawLabel(ctx, 'AI SENSORS', cx + 120 * scale, cy + 80 * scale, 1);
  }
  ctx.restore();

  /* ── PHASE 6 — Final efficiency label ─────────────────────── */
  const finalP = ph(6);
  if (finalP > 0) {
    ctx.save();
    ctx.globalAlpha = finalP;
    // Central A+ badge
    const badgeSize = 60 * scale;
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2 * scale;
    ctx.strokeRect(cx - badgeSize, cy - badgeSize, badgeSize * 2, badgeSize * 2);
    // Glow effect
    const gGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, badgeSize * 2);
    gGrad.addColorStop(0, `rgba(255,255,255,${finalP * 0.15})`);
    gGrad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = gGrad;
    ctx.fillRect(cx - badgeSize * 2, cy - badgeSize * 2, badgeSize * 4, badgeSize * 4);
    // A+ text
    ctx.fillStyle = '#fff';
    ctx.font = `bold ${28 * scale}px 'Space Mono', monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('A+', cx, cy - 6 * scale);
    ctx.font = `${6 * scale}px 'Space Mono', monospace`;
    ctx.fillStyle = '#aaa';
    ctx.fillText('ENERGY EFFICIENCY', cx, cy + 22 * scale);
    ctx.fillText('RATING CERTIFIED', cx, cy + 32 * scale);
    // Corner decorations
    const corners = [
      [cx - badgeSize + 8 * scale, cy - badgeSize + 8 * scale],
      [cx + badgeSize - 8 * scale, cy - badgeSize + 8 * scale],
      [cx - badgeSize + 8 * scale, cy + badgeSize - 8 * scale],
      [cx + badgeSize - 8 * scale, cy + badgeSize - 8 * scale],
    ];
    corners.forEach(([px, py]) => {
      ctx.beginPath();
      ctx.arc(px, py, 3 * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#fff';
      ctx.fill();
    });
    // Scanning line animation
    const scanY = cy - badgeSize + ((Date.now() / 20) % (badgeSize * 2));
    ctx.fillStyle = `rgba(255,255,255,${finalP * 0.08})`;
    ctx.fillRect(cx - badgeSize, scanY, badgeSize * 2, 3 * scale);
    ctx.restore();
  }

  ctx.restore();
}

function drawLabel(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  alpha: number
) {
  ctx.save();
  ctx.globalAlpha = alpha * 0.9;
  ctx.font = "10px 'Space Mono', monospace";
  ctx.fillStyle = '#aaa';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  // Line
  ctx.beginPath();
  ctx.moveTo(x - 20, y);
  ctx.lineTo(x - 4, y);
  ctx.strokeStyle = '#444';
  ctx.lineWidth = 0.8;
  ctx.stroke();
  ctx.fillText(text, x, y);
  ctx.restore();
}

/* ── Component ──────────────────────────────────────────────── */
export default function ACScrollAnimation() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(0);
  const rafRef = useRef<number>(0);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    let gsap: typeof import('gsap').gsap;
    let ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger;
    let lenis: InstanceType<typeof import('lenis').default>;
    let cleanedUp = false;

    async function init() {
      const gsapMod = await import('gsap');
      const stMod = await import('gsap/ScrollTrigger');
      const LenisClass = (await import('lenis')).default;

      gsap = gsapMod.gsap;
      ScrollTrigger = stMod.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      if (cleanedUp) return;

      // Lenis smooth scroll
      lenis = new LenisClass({
        duration: 1.3,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
      lenis.on('scroll', ScrollTrigger.update);

      const raf = (time: number) => {
        lenis.raf(time * 1000);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);

      gsap.ticker.lagSmoothing(0);

      // Canvas resize
      const canvas = canvasRef.current!;
      const resizeCanvas = () => {
        const wrap = canvas.parentElement!;
        canvas.width = wrap.clientWidth;
        canvas.height = wrap.clientHeight;
      };
      resizeCanvas();
      const ro = new ResizeObserver(resizeCanvas);
      ro.observe(canvas.parentElement!);

      // Animate loop
      const animate = () => {
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        drawAC(ctx, progressRef.current, canvas.width, canvas.height);
        rafRef.current = requestAnimationFrame(animate);
      };
      animate();

      // GSAP ScrollTrigger scrub
      const trigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.2,
        onUpdate: (self) => {
          progressRef.current = self.progress;
          const step = Math.min(Math.floor(self.progress * STEPS.length), STEPS.length - 1);
          setActiveStep(step);
        },
      });

      // Cleanup closure
      (init as any)._cleanup = () => {
        trigger.kill();
        ro.disconnect();
        cancelAnimationFrame(rafRef.current);
        lenis.destroy();
      };
    }

    init();

    return () => {
      cleanedUp = true;
      if ((init as any)._cleanup) (init as any)._cleanup();
    };
  }, []);

  return (
    <div ref={sectionRef} className="ac-animation-section">
      <div className="ac-animation__scroll-track">
        <div className="ac-animation__sticky">
          {/* Step indicator */}
          <div className="ac-animation__progress">
            {STEPS.map((step, i) => (
              <div
                key={step.id}
                className={`ac-animation__progress-step ${i === activeStep ? 'active' : ''}`}
              >
                <div className="ac-animation__progress-dot" />
                {step.label}
              </div>
            ))}
          </div>

          {/* Canvas */}
          <div className="ac-animation__canvas-wrap">
            <canvas ref={canvasRef} className="ac-animation__canvas" />
          </div>

          {/* Section label */}
          <div
            style={{
              position: 'absolute',
              top: '40px',
              left: '50%',
              transform: 'translateX(-50%)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.65rem',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: 'var(--gray-mid)',
            }}
          >
            SCROLL TO DISASSEMBLE
          </div>
        </div>
      </div>
    </div>
  );
}
