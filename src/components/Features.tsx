'use client';

import { useEffect, useRef } from 'react';
import { features } from '@/lib/data';

export default function Features() {
  const featuresGridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    if (featuresGridRef.current) {
      featuresGridRef.current.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    }
    return () => observer.disconnect();
  }, []);

  return (
    <section className="features section relative z-10" id="features" aria-labelledby="features-title" style={{ position: 'relative', zIndex: 10 }}>
      <div className="container">
        <div className="section-header reveal" style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span className="section-tag">Why Choose MUJA</span>
          <h2 className="section-title" id="features-title" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--color-coconut)', marginBottom: '12px' }}>Quality in Every Bite</h2>
          <p className="section-subtitle" style={{ color: 'var(--color-text-light)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>We go above and beyond to bring you the finest coconut experience.</p>
        </div>
        <div ref={featuresGridRef} className="features-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
          {features.map((feature, index) => (
            <div
              key={index}
              className="feature-card relative overflow-hidden"
              style={{
                textAlign: 'center',
                padding: '40px 32px',
                background: 'var(--color-white)',
                borderRadius: 'var(--radius-xl)',
                boxShadow: 'var(--shadow-soft)',
                border: '1px solid rgba(107, 79, 61, 0.06)',
                transition: 'var(--transition-normal)',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <div style={{ content: '""', position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'linear-gradient(90deg, var(--color-gold) 0%, var(--color-green) 100%)', transform: 'scaleX(0)', transformOrigin: 'left', transition: 'var(--transition-normal)' }} />
              <div className="feature-icon mx-auto mb-5 flex items-center justify-center" style={{ width: '72px', height: '72px', margin: '0 auto 20px', borderRadius: 'var(--radius-lg)', background: 'linear-gradient(135deg, rgba(212, 165, 116, 0.15) 0%, rgba(45, 106, 79, 0.15) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-coconut)', fontSize: '1.8rem', transition: 'var(--transition-normal)' }} dangerouslySetInnerHTML={{ __html: feature.icon }} />
              <h3 className="feature-title mb-3" style={{ fontFamily: "'Nunito', sans-serif", fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-coconut)', marginBottom: '12px' }}>{feature.title}</h3>
              <p className="feature-text" style={{ color: 'var(--color-text-light)', fontSize: '0.95rem', lineHeight: 1.7 }}>{feature.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}