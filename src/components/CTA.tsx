'use client';

import Link from 'next/link';

export default function CTA() {
  return (
    <section className="cta section relative z-10" id="contact" aria-labelledby="cta-title" style={{ position: 'relative', zIndex: 10 }}>
      <div className="container">
        <div className="cta-card relative overflow-hidden rounded-[var(--radius-xl)] p-20 text-center text-white" style={{ position: 'relative', padding: '80px 60px', borderRadius: 'var(--radius-xl)', background: 'linear-gradient(135deg, var(--color-coconut) 0%, var(--color-coconut-dark) 100%)', color: 'var(--color-white)', textAlign: 'center', overflow: 'hidden' }}>
          <div style={{ content: '""', position: 'absolute', top: '-50%', right: '-50%', width: '100%', height: '100%', background: 'radial-gradient(circle, rgba(212, 165, 116, 0.2) 0%, transparent 70%)', animation: 'pulse 4s ease-in-out infinite' }} />
          <div style={{ content: '""', position: 'absolute', bottom: '-30%', left: '-30%', width: '80%', height: '80%', background: 'radial-gradient(circle, rgba(45, 106, 79, 0.3) 0%, transparent 70%)' }} />
          <div className="cta-content relative z-10 max-w-2xl mx-auto" style={{ position: 'relative', zIndex: 1, maxWidth: '600px', margin: '0 auto' }}>
            <h2 className="cta-title mb-4" id="cta-title" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, marginBottom: '16px' }}>Ready to Taste Paradise?</h2>
            <p className="cta-text mb-8 opacity-90" style={{ fontSize: '1.1rem', opacity: 0.9, marginBottom: '32px', maxWidth: '480px', marginLeft: 'auto', marginRight: 'auto' }}>Join thousands of satisfied customers experiencing the authentic taste of Thailand. Order now and get free shipping on your first order.</p>
            <div className="cta-buttons flex gap-4 justify-center flex-wrap" style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="#products" className="btn btn-primary" style={{ background: 'var(--color-gold)', color: 'var(--color-coconut)' }}>Shop Now</Link>
              <Link href="mailto:hello@mujaproducts.au" className="btn btn-secondary" style={{ borderColor: 'var(--color-gold)', color: 'var(--color-gold)' }}>Contact Us</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}