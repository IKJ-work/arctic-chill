'use client';

import { useState, useEffect, useRef } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

/* ─────────────────────── DATA ───────────────────────────────── */
const serviceOptions = [
  'Precision Installation',
  'Smart Maintenance Contract',
  'Emergency Repair',
  'Energy Audit',
  'Enterprise / Commercial',
  'Other',
];

const contactItems = [
  { label: 'VOICE', value: '+92 300 9662279', sub: null },
  { label: 'LinkedIn', value: 'IBRAHIM KHAN JAGWAL', sub: null },
  { label: 'EMERGENCY', value: '+92 300 9662279', sub: '24 / 7 / 365 ACTIVE' },
  { label: 'STATIONS', value: 'Karachi · Lahore · Islamabad', sub: null },
];

const hours = [
  ['Monday – Saturday', '08:00 – 20:00'],
  ['Sunday', '10:00 – 16:00'],
  ['Emergency line', '24 / 7'],
];

/* ─────────────────── BACKGROUND CANVAS ─────────────────────── */
function SignalCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // Signal wave data
    const wavePoints = Array.from({ length: 120 }, () => Math.random());

    const draw = () => {
      const ctx = canvas.getContext('2d')!;
      const W = canvas.width, H = canvas.height;
      const t = Date.now() / 1000;
      ctx.clearRect(0, 0, W, H);

      // Subtle grid
      ctx.strokeStyle = 'rgba(255,255,255,0.025)';
      ctx.lineWidth = 0.5;
      for (let x = 0; x <= W; x += 48) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
      }
      for (let y = 0; y <= H; y += 48) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }

      // Rolling signal wave (bottom right area)
      const waveX = W * 0.55;
      const waveY = H * 0.78;
      const waveW = W * 0.42;
      const waveH = H * 0.12;

      // shift wave data
      const offset = (t * 18) % 1;
      ctx.save();
      ctx.strokeStyle = 'rgba(255,255,255,0.12)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i < wavePoints.length; i++) {
        const fx = waveX + ((i / wavePoints.length) - offset % 1) * waveW;
        const noise = Math.sin(t * 3.2 + i * 0.35) * 0.3 + Math.sin(t * 1.1 + i * 0.7) * 0.2;
        const fy = waveY + (wavePoints[(i + Math.floor(t * 18)) % wavePoints.length] + noise) * waveH - waveH / 2;
        i === 0 ? ctx.moveTo(fx, fy) : ctx.lineTo(fx, fy);
      }
      ctx.stroke();
      ctx.restore();

      // Signal label
      ctx.save();
      ctx.fillStyle = 'rgba(255,255,255,0.1)';
      ctx.font = `${Math.max(7, W * 0.012)}px 'Space Mono', monospace`;
      ctx.textAlign = 'left';
      ctx.fillText('SIGNAL_MONITOR // LIVE', waveX, waveY - waveH / 2 - 10);
      ctx.restore();

      // Scan line
      const scan = ((t * 0.14) % 1) * H;
      const sg = ctx.createLinearGradient(0, scan - 80, 0, scan + 80);
      sg.addColorStop(0, 'transparent');
      sg.addColorStop(0.5, 'rgba(255,255,255,0.025)');
      sg.addColorStop(1, 'transparent');
      ctx.fillStyle = sg;
      ctx.fillRect(0, scan - 80, W, 160);

      // Corner coordinates
      ctx.fillStyle = 'rgba(255,255,255,0.1)';
      ctx.font = `${Math.max(7, W * 0.011)}px 'Space Mono', monospace`;
      ctx.textAlign = 'left';
      const timestamp = new Date().toISOString().split('T')[1].split('.')[0];
      ctx.fillText(`UTC ${timestamp}`, 20, H - 20);
      ctx.textAlign = 'right';
      ctx.fillText('24.87°N 67.06°E', W - 20, H - 20);

      rafRef.current = requestAnimationFrame(draw);
    };
    rafRef.current = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(rafRef.current); ro.disconnect(); };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0, opacity: 0.6 }}
    />
  );
}

/* ─────────────────── LIVE CLOCK ─────────────────────────────── */
function LiveClock() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="cp-clock">{time} PKT</span>;
}

/* ─────────────────── TRANSMISSION SUCCESS ───────────────────── */
function TransmissionScreen({ onReset }: { onReset: () => void }) {
  const [phase, setPhase] = useState(0);
  const lines = [
    '> INITIALISING SECURE CHANNEL...',
    '> ENCRYPTING PAYLOAD...',
    '> ROUTING TO DISPATCH CENTRE...',
    '> ENGINEER QUEUE UPDATED.',
    '> CONFIRMATION DISPATCHED TO DATALINK.',
    '',
    '// TRANSMISSION COMPLETE',
  ];

  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      i++;
      setPhase(i);
      if (i >= lines.length) clearInterval(id);
    }, 340);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="cp-tx">
      <div className="cp-tx__header">
        <span className="cp-tx__status">TX_OK</span>
        <div className="cp-tx__pulse" />
      </div>
      <div className="cp-tx__terminal">
        {lines.slice(0, phase).map((line, i) => (
          <div
            key={i}
            className={`cp-tx__line ${line.startsWith('//') ? 'cp-tx__line--success' : ''}`}
          >
            {line}
          </div>
        ))}
        {phase < lines.length && <span className="cp-cursor">█</span>}
      </div>
      {phase >= lines.length && (
        <div className="cp-tx__footer">
          <p>A senior engineer will respond within <strong>24 hours</strong>.</p>
          <button onClick={onReset} className="btn-secondary cp-tx__reset">
            ← NEW TRANSMISSION
          </button>
        </div>
      )}
    </div>
  );
}

/* ─────────────────── FIELD COMPONENT ───────────────────────── */
function Field({
  label, id, type = 'text', placeholder, value, onChange, autoComplete,
}: {
  label: string; id: string; type?: string; placeholder: string;
  value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; autoComplete?: string;
}) {
  const [focused, setFocused] = useState(false);
  const active = focused || value.length > 0;

  return (
    <div className={`cp-field ${active ? 'cp-field--active' : ''} ${focused ? 'cp-field--focused' : ''}`}>
      <label className="cp-field__label" htmlFor={id}>{label}</label>
      <div className="cp-field__wrap">
        <span className="cp-field__prefix">›</span>
        <input
          id={id}
          name={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="cp-field__input"
        />
        {focused && <span className="cp-cursor cp-field__cursor">█</span>}
      </div>
      <div className="cp-field__underline">
        <div className="cp-field__underline-fill" />
      </div>
    </div>
  );
}

/* ─────────────────── SELECT COMPONENT ───────────────────────── */
function SelectField({
  label, id, value, onChange,
}: {
  label: string; id: string; value: string; onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}) {
  const [focused, setFocused] = useState(false);
  const active = focused || value.length > 0;

  return (
    <div className={`cp-field ${active ? 'cp-field--active' : ''} ${focused ? 'cp-field--focused' : ''}`}>
      <label className="cp-field__label" htmlFor={id}>{label}</label>
      <div className="cp-field__wrap">
        <span className="cp-field__prefix">›</span>
        <select
          id={id}
          name={id}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="cp-field__input cp-field__select"
        >
          <option value="" disabled>Select a service...</option>
          {serviceOptions.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
        {focused && <span className="cp-cursor cp-field__cursor">█</span>}
      </div>
      <div className="cp-field__underline">
        <div className="cp-field__underline-fill" />
      </div>
    </div>
  );
}

/* ─────────────────── TEXTAREA COMPONENT ─────────────────────── */
function TextareaField({
  label, id, placeholder, value, onChange,
}: {
  label: string; id: string; placeholder: string; value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}) {
  const [focused, setFocused] = useState(false);
  const active = focused || value.length > 0;

  return (
    <div className={`cp-field cp-field--tall ${active ? 'cp-field--active' : ''} ${focused ? 'cp-field--focused' : ''}`}>
      <label className="cp-field__label" htmlFor={id}>{label}</label>
      <div className="cp-field__wrap cp-field__wrap--textarea">
        <span className="cp-field__prefix cp-field__prefix--top">›</span>
        <textarea
          id={id}
          name={id}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="cp-field__input cp-field__textarea"
        />
      </div>
      <div className="cp-field__underline">
        <div className="cp-field__underline-fill" />
      </div>
    </div>
  );
}

/* ─────────────────── PAGE ───────────────────────────────────── */
export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', city: '', service: '', message: '' });
  const [charCount, setCharCount] = useState(0);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (name === 'message') setCharCount(value.length);
  }

  function handleSubmit(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  const filled = Object.values(form).filter(Boolean).length;
  const total = Object.keys(form).length;
  const pct = Math.round((filled / total) * 100);

  return (
    <>
      <Header />
      <SignalCanvas />

      <main className="cp-main">

        {/* ── HERO ─────────────────────────────────────────── */}
        <section className="cp-hero">
          <div className="container cp-hero__inner">
            <div className="cp-hero__meta">
              <span className="label">CONTACT</span>
              <LiveClock />
            </div>
            <h1 className="cp-hero__h1">
              <span className="cp-hero__line">OPEN</span>
              <span className="cp-hero__line cp-hero__line--ghost">CHANNEL.</span>
            </h1>
            <div className="cp-hero__status">
              <div className="cp-status-dot" />
              <span>ALL SYSTEMS OPERATIONAL — ENGINEERS STANDING BY</span>
            </div>
          </div>
        </section>

        {/* ── BODY ─────────────────────────────────────────── */}
        <section className="cp-body">
          <div className="container cp-grid">

            {/* LEFT: info panel */}
            <div className="cp-info">

              {/* Contact channels */}
              <div className="cp-channels">
                {contactItems.map((item) => (
                  <div key={item.label} className="cp-channel">
                    <div className="cp-channel__label">{item.label}</div>
                    <div className="cp-channel__value">{item.value}</div>
                    {item.sub && <div className="cp-channel__sub">{item.sub}</div>}
                  </div>
                ))}
              </div>

              {/* Hours terminal */}
              <div className="cp-terminal-box">
                <div className="cp-terminal-box__header">
                  <div className="cp-terminal-box__dot" />
                  <div className="cp-terminal-box__dot" />
                  <div className="cp-terminal-box__dot" />
                  <span>OFFICE_HOURS.sh</span>
                </div>
                <div className="cp-terminal-box__body">
                  <div className="cp-terminal-line cp-terminal-line--cmd">$ cat hours.conf</div>
                  {hours.map(([day, time]) => (
                    <div key={day} className="cp-terminal-line">
                      <span className="cp-terminal-key">{day.padEnd(20, ' ')}</span>
                      <span className="cp-terminal-val">{time}</span>
                    </div>
                  ))}
                  <div className="cp-terminal-line cp-terminal-line--cmd">$ █</div>
                </div>
              </div>

              {/* Response guarantee */}
              <div className="cp-guarantee">
                <div className="cp-guarantee__num">24</div>
                <div className="cp-guarantee__text">
                  <strong>Hour response</strong><br />guaranteed or we escalate automatically
                </div>
              </div>
            </div>

            {/* RIGHT: form */}
            <div className="cp-form-col">
              <div className="cp-form-header">
                <span className="label">TRANSMISSION FORM</span>
                {/* Progress indicator */}
                <div className="cp-form-progress">
                  <div className="cp-form-progress__bar">
                    <div className="cp-form-progress__fill" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="cp-form-progress__label">{pct}% COMPLETE</span>
                </div>
              </div>

              {submitted ? (
                <TransmissionScreen onReset={() => setSubmitted(false)} />
              ) : (
                <div className="cp-form">
                  <div className="cp-form-row">
                    <Field
                      label="FULL NAME"
                      id="name"
                      placeholder="Ahmed Ali"
                      value={form.name}
                      onChange={handleChange}
                      autoComplete="name"
                    />
                    <Field
                      label="PHONE"
                      id="phone"
                      type="tel"
                      placeholder="+92 300 0000000"
                      value={form.phone}
                      onChange={handleChange}
                      autoComplete="tel"
                    />
                  </div>

                  <div className="cp-form-row">
                    <Field
                      label="EMAIL ADDRESS"
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={handleChange}
                      autoComplete="email"
                    />
                    <Field
                      label="CITY"
                      id="city"
                      placeholder="Karachi"
                      value={form.city}
                      onChange={handleChange}
                    />
                  </div>

                  <SelectField
                    label="SERVICE REQUIRED"
                    id="service"
                    value={form.service}
                    onChange={handleChange}
                  />

                  <TextareaField
                    label="TRANSMISSION DETAILS"
                    id="message"
                    placeholder="Describe your space, current setup, and what you need..."
                    value={form.message}
                    onChange={handleChange}
                  />
                  <div className="cp-char-count">{charCount} CHARS</div>

                  <div className="cp-form-submit">
                    <button
                      className="cp-submit-btn"
                      onClick={handleSubmit}
                      disabled={filled < 3}
                    >
                      <span className="cp-submit-btn__text">SEND TRANSMISSION</span>
                      <span className="cp-submit-btn__arrow">→</span>
                    </button>
                    <p className="cp-form-note">
                      ENCRYPTED · PRIVATE · NEVER SHARED
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

      </main>
      <Footer />

      <style>{`
        /* ── Base ─────────────────────────────────── */
        .cp-main {
          position: relative;
          z-index: 1;
          min-height: 100vh;
        }

        /* ── HERO ─────────────────────────────────── */
        .cp-hero {
          min-height: 52vh;
          display: flex;
          align-items: flex-end;
          padding-top: var(--header-h);
          border-bottom: 1px solid rgba(255,255,255,0.07);
          position: relative;
          overflow: hidden;
        }

        .cp-hero__inner {
          padding-bottom: clamp(40px,6vw,80px);
          width: 100%;
        }

        .cp-hero__meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 32px;
        }

        .cp-clock {
          font-family: var(--font-mono);
          font-size: 0.68rem;
          letter-spacing: 0.16em;
          color: rgba(255,255,255,0.3);
          font-variant-numeric: tabular-nums;
        }

        .cp-hero__h1 {
          display: flex;
          flex-direction: column;
          font-family: var(--font-mono);
          font-weight: 700;
          line-height: 0.88;
          letter-spacing: -0.04em;
          font-size: clamp(5rem, 14vw, 10.5rem);
          margin-bottom: 32px;
        }

        .cp-hero__line {
          display: block;
          animation: cpSlide 0.75s cubic-bezier(0.16,1,0.3,1) both;
        }
        .cp-hero__line:nth-child(1) { animation-delay: 0.05s; }
        .cp-hero__line:nth-child(2) { animation-delay: 0.18s; }
        .cp-hero__line--ghost { color: rgba(255,255,255,0.15); }

        @keyframes cpSlide {
          from { transform: translateY(105%); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }

        .cp-hero__status {
          display: flex;
          align-items: center;
          gap: 10px;
          font-family: var(--font-mono);
          font-size: 0.62rem;
          letter-spacing: 0.18em;
          color: rgba(255,255,255,0.3);
          animation: fadeUp 0.8s 0.4s both;
        }
        @keyframes fadeUp {
          from { opacity:0; transform:translateY(12px); }
          to   { opacity:1; transform:translateY(0); }
        }

        .cp-status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #fff;
          animation: pulse 2s ease-in-out infinite;
        }
        @keyframes pulse {
          0%,100% { opacity:0.3; transform:scale(1); }
          50%      { opacity:1;   transform:scale(1.4); }
        }

        /* ── BODY GRID ────────────────────────────── */
        .cp-body {
          padding: clamp(60px,8vw,100px) 0 clamp(80px,10vw,140px);
        }

        .cp-grid {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: clamp(32px,5vw,80px);
          align-items: start;
        }

        /* ── INFO PANEL ───────────────────────────── */
        .cp-info {
          display: flex;
          flex-direction: column;
          gap: 3px;
          animation: fadeUp 0.8s 0.3s both;
        }

        .cp-channels {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .cp-channel {
          border: 1px solid rgba(255,255,255,0.07);
          background: #080808;
          padding: clamp(16px,2.5vw,24px) clamp(18px,2.5vw,28px);
          position: relative;
          overflow: hidden;
          transition: border-color 0.3s, background 0.3s;
        }
        .cp-channel:hover {
          border-color: rgba(255,255,255,0.18);
          background: #0f0f0f;
        }
        .cp-channel::before {
          content: '';
          position: absolute;
          left: 0; top: 0; bottom: 0;
          width: 2px;
          background: rgba(255,255,255,0);
          transition: background 0.3s;
        }
        .cp-channel:hover::before { background: rgba(255,255,255,0.4); }

        .cp-channel__label {
          font-family: var(--font-mono);
          font-size: 0.55rem;
          letter-spacing: 0.22em;
          color: rgba(255,255,255,0.22);
          margin-bottom: 6px;
        }
        .cp-channel__value {
          font-family: var(--font-mono);
          font-size: clamp(0.8rem,1.2vw,0.95rem);
          color: rgba(255,255,255,0.82);
          letter-spacing: 0.04em;
        }
        .cp-channel__sub {
          font-family: var(--font-mono);
          font-size: 0.55rem;
          letter-spacing: 0.16em;
          color: rgba(255,255,255,0.35);
          margin-top: 4px;
        }

        /* ── TERMINAL BOX ─────────────────────────── */
        .cp-terminal-box {
          border: 1px solid rgba(255,255,255,0.1);
          background: #050505;
          overflow: hidden;
        }
        .cp-terminal-box__header {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 10px 16px;
          border-bottom: 1px solid rgba(255,255,255,0.07);
          background: #0a0a0a;
        }
        .cp-terminal-box__dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          background: rgba(255,255,255,0.12);
        }
        .cp-terminal-box__header span {
          font-family: var(--font-mono);
          font-size: 0.6rem;
          letter-spacing: 0.12em;
          color: rgba(255,255,255,0.28);
          margin-left: 6px;
        }
        .cp-terminal-box__body {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .cp-terminal-line {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          display: flex;
          gap: 12px;
          color: rgba(255,255,255,0.45);
        }
        .cp-terminal-line--cmd {
          color: rgba(255,255,255,0.22);
          font-size: 0.68rem;
        }
        .cp-terminal-key {
          color: rgba(255,255,255,0.28);
          white-space: pre;
          min-width: 140px;
        }
        .cp-terminal-val {
          color: rgba(255,255,255,0.75);
        }

        /* ── GUARANTEE ────────────────────────────── */
        .cp-guarantee {
          border: 1px solid rgba(255,255,255,0.07);
          background: #080808;
          padding: clamp(20px,3vw,32px);
          display: flex;
          align-items: center;
          gap: 20px;
        }
        .cp-guarantee__num {
          font-family: var(--font-mono);
          font-size: clamp(2.5rem,4vw,3.8rem);
          font-weight: 700;
          line-height: 1;
          color: rgba(255,255,255,0.85);
          flex-shrink: 0;
        }
        .cp-guarantee__text {
          font-size: 0.85rem;
          line-height: 1.6;
          color: rgba(170,170,170,0.6);
        }
        .cp-guarantee__text strong { color: rgba(255,255,255,0.75); }

        /* ── FORM COL ─────────────────────────────── */
        .cp-form-col {
          animation: fadeUp 0.8s 0.45s both;
        }

        .cp-form-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 32px;
          flex-wrap: wrap;
          gap: 12px;
        }

        .cp-form-progress {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .cp-form-progress__bar {
          width: 80px;
          height: 2px;
          background: rgba(255,255,255,0.08);
          overflow: hidden;
        }
        .cp-form-progress__fill {
          height: 100%;
          background: #fff;
          transition: width 0.4s cubic-bezier(0.16,1,0.3,1);
        }
        .cp-form-progress__label {
          font-family: var(--font-mono);
          font-size: 0.55rem;
          letter-spacing: 0.16em;
          color: rgba(255,255,255,0.28);
          font-variant-numeric: tabular-nums;
        }

        /* ── FORM ─────────────────────────────────── */
        .cp-form {
          display: flex;
          flex-direction: column;
          gap: 28px;
        }
        .cp-form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }

        /* ── FIELD ────────────────────────────────── */
        .cp-field {
          display: flex;
          flex-direction: column;
          gap: 8px;
          position: relative;
        }
        .cp-field__label {
          font-family: var(--font-mono);
          font-size: 0.58rem;
          letter-spacing: 0.22em;
          color: rgba(255,255,255,0.22);
          transition: color 0.25s;
        }
        .cp-field--focused .cp-field__label { color: rgba(255,255,255,0.65); }
        .cp-field--active:not(.cp-field--focused) .cp-field__label { color: rgba(255,255,255,0.35); }

        .cp-field__wrap {
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(255,255,255,0.025);
          border: 1px solid rgba(255,255,255,0.07);
          padding: 13px 14px;
          transition: background 0.25s, border-color 0.25s;
          position: relative;
        }
        .cp-field--focused .cp-field__wrap {
          background: rgba(255,255,255,0.04);
          border-color: rgba(255,255,255,0.28);
        }
        .cp-field--wrap--textarea {
          align-items: flex-start;
        }
        .cp-field__wrap--textarea { align-items: flex-start; }

        .cp-field__prefix {
          font-family: var(--font-mono);
          font-size: 0.85rem;
          color: rgba(255,255,255,0.15);
          flex-shrink: 0;
          transition: color 0.25s;
          user-select: none;
        }
        .cp-field--focused .cp-field__prefix { color: rgba(255,255,255,0.5); }
        .cp-field__prefix--top { margin-top: 2px; }

        .cp-field__input {
          flex: 1;
          background: transparent;
          border: none;
          outline: none;
          font-family: var(--font-mono);
          font-size: 0.82rem;
          letter-spacing: 0.04em;
          color: rgba(255,255,255,0.85);
          width: 100%;
        }
        .cp-field__input::placeholder {
          color: rgba(255,255,255,0.15);
        }
        .cp-field__select {
          cursor: pointer;
          -webkit-appearance: none;
        }
        .cp-field__select option { background: #111; color: #fff; }
        .cp-field__textarea {
          min-height: 120px;
          resize: vertical;
          line-height: 1.6;
        }
        .cp-field__cursor {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          color: rgba(255,255,255,0.7);
          animation: blink 1s step-end infinite;
          flex-shrink: 0;
        }
        @keyframes blink { 0%,100%{opacity:1;} 50%{opacity:0;} }

        /* Animated underline */
        .cp-field__underline {
          height: 1px;
          background: rgba(255,255,255,0.04);
          overflow: hidden;
        }
        .cp-field__underline-fill {
          height: 100%;
          background: rgba(255,255,255,0.5);
          width: 0;
          transition: width 0.4s cubic-bezier(0.16,1,0.3,1);
        }
        .cp-field--focused .cp-field__underline-fill { width: 100%; }

        /* char count */
        .cp-char-count {
          font-family: var(--font-mono);
          font-size: 0.55rem;
          letter-spacing: 0.16em;
          color: rgba(255,255,255,0.18);
          text-align: right;
          margin-top: -16px;
        }

        /* ── SUBMIT ───────────────────────────────── */
        .cp-form-submit { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; }

        .cp-submit-btn {
          display: flex;
          align-items: center;
          gap: 16px;
          background: #fff;
          color: #000;
          border: 1px solid #fff;
          padding: 16px 32px;
          font-family: var(--font-mono);
          font-size: 0.8rem;
          letter-spacing: 0.14em;
          cursor: pointer;
          transition: background 0.2s, color 0.2s, gap 0.3s;
          position: relative;
          overflow: hidden;
        }
        .cp-submit-btn:hover:not(:disabled) {
          background: transparent;
          color: #fff;
          gap: 24px;
        }
        .cp-submit-btn:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }
        .cp-submit-btn__arrow { font-size: 1rem; }

        /* scan effect on hover */
        .cp-submit-btn::after {
          content: '';
          position: absolute;
          top: 0; left: -100%;
          width: 100%; height: 100%;
          background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.08) 50%, transparent 100%);
          transition: left 0.5s;
        }
        .cp-submit-btn:hover::after { left: 100%; }

        .cp-form-note {
          font-family: var(--font-mono);
          font-size: 0.55rem;
          letter-spacing: 0.16em;
          color: rgba(255,255,255,0.18);
        }

        /* ── TRANSMISSION SCREEN ──────────────────── */
        .cp-tx {
          border: 1px solid rgba(255,255,255,0.2);
          background: #030303;
          padding: clamp(28px,4vw,48px);
          min-height: 360px;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .cp-tx__header {
          display: flex;
          align-items: center;
          gap: 14px;
        }
        .cp-tx__status {
          font-family: var(--font-mono);
          font-size: 0.65rem;
          letter-spacing: 0.22em;
          color: rgba(255,255,255,0.85);
          border: 1px solid rgba(255,255,255,0.3);
          padding: 4px 10px;
        }
        .cp-tx__pulse {
          width: 8px; height: 8px;
          border-radius: 50%;
          background: #fff;
          animation: pulse 1.5s ease-in-out infinite;
        }
        .cp-tx__terminal {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 10px;
          min-height: 220px;
        }
        .cp-tx__line {
          font-family: var(--font-mono);
          font-size: 0.78rem;
          letter-spacing: 0.06em;
          color: rgba(255,255,255,0.35);
          animation: lineIn 0.25s ease both;
        }
        @keyframes lineIn {
          from { opacity:0; transform:translateX(-6px); }
          to   { opacity:1; transform:translateX(0); }
        }
        .cp-tx__line--success {
          color: rgba(255,255,255,0.85);
          font-weight: 700;
          font-size: 0.9rem;
          margin-top: 8px;
        }
        .cp-tx__footer {
          display: flex;
          flex-direction: column;
          gap: 20px;
          animation: fadeUp 0.6s 0.2s both;
        }
        .cp-tx__footer p { font-size:0.9rem; color: rgba(170,170,170,0.7); }
        .cp-tx__footer strong { color: #fff; }
        .cp-tx__reset {
          align-self: flex-start;
          font-family: var(--font-mono);
          font-size: 0.72rem;
          letter-spacing: 0.12em;
        }

        /* Shared cursor blink */
        .cp-cursor {
          display: inline-block;
          animation: blink 1s step-end infinite;
          opacity: 0.7;
        }

        /* ── Responsive ───────────────────────────── */
        @media (max-width: 900px) {
          .cp-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 560px) {
          .cp-form-row { grid-template-columns: 1fr; }
          .cp-hero__h1 { font-size: clamp(3.5rem,18vw,6rem); }
        }
      `}</style>
    </>
  );
}