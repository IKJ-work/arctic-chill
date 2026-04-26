import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/components/HeroSection';
import ACScrollAnimation from '@/components/ACScrollAnimation';
import TextRevealSection from '@/components/TextRevealSection';
import Link from 'next/link';

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ACScrollAnimation />
        <TextRevealSection />

        {/* CTA Band */}
        <section className="cta-band">
          <div className="container">
            <span className="label" style={{ color: '#777', display: 'block', marginBottom: '16px' }}>
              READY TO UPGRADE?
            </span>
            <h2>Zero compromise. Maximum chill.</h2>
            <p>
              Book a free site survey and get a precision quote within 24 hours.
              Our engineers work around your schedule.
            </p>
            <Link href="/contact" className="btn-primary">
              Schedule a Survey
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
