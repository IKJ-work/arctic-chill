import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <div className="footer__brand">
            <h3 className="mono">ARCTIC CHILL</h3>
            <p>
              Precision air conditioning services powered by advanced diagnostics
              and smart engineering.
            </p>
          </div>

          <div className="footer__col">
            <h4>Navigation</h4>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4>Services</h4>
            <ul>
              <li><Link href="/services">AC Installation</Link></li>
              <li><Link href="/services">Smart Maintenance</Link></li>
              <li><Link href="/services">Emergency Repair</Link></li>
              <li><Link href="/services">Energy Audit</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} Arctic Chill. All rights reserved.</p>
          <p className="mono" style={{ fontSize: '0.72rem', letterSpacing: '0.1em' }}>
            IBRAHIM KHAN JAGWAL
          </p>
        </div>
      </div>
    </footer>
  );
}
