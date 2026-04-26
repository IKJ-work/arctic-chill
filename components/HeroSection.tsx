import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="hero__bg-grid" />

      <div className="container" style={{ position: 'relative', width: '100%' }}>
        <div className="hero__content">
          <div className="hero__tag">Est. 2009 · Karachi, PK</div>
          <h1 className="hero__title glitch" data-text="PRECISION COOL.">
            <span>PRECISION</span>
            <span className="accent-line">COOL.</span>
          </h1>
          <p className="hero__subtitle">
            Arctic Chill deploys military-grade diagnostic systems and AI-assisted
            calibration to deliver flawless air conditioning — every install, every time.
          </p>
          <div className="hero__actions">
            <Link href="/services" className="btn-primary">
              Explore Services
            </Link>
            <Link href="/contact" className="btn-secondary">
              Get a Free Quote
            </Link>
          </div>
        </div>

        <div className="hero__stats">
          <div className="hero__stat-item">
            <span className="hero__stat-num mono">15+</span>
            <span className="hero__stat-label">Years Active</span>
          </div>
          <div className="hero__stat-item">
            <span className="hero__stat-num mono">4,200+</span>
            <span className="hero__stat-label">Units Installed</span>
          </div>
          <div className="hero__stat-item">
            <span className="hero__stat-num mono">99.1%</span>
            <span className="hero__stat-label">Uptime Rate</span>
          </div>
        </div>
      </div>

      <div className="hero__scroll-hint">
        <div className="hero__scroll-line" />
        <span>SCROLL</span>
      </div>
    </section>
  );
}
