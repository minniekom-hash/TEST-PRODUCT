'use client';

import { useEffect, useRef } from 'react';
import { testimonials } from '@/lib/data';

export default function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    if (trackRef.current) {
      trackRef.current.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    }
    return () => observer.disconnect();
  }, []);

  return (
    <section className="testimonials section relative z-10" id="testimonials" aria-labelledby="testimonials-title" style={{ position: 'relative', zIndex: 10 }}>
      <div className="container">
        <div className="section-header reveal" style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span className="section-tag">Customer Love</span>
          <h2 className="section-title" id="testimonials-title" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--color-coconut)', marginBottom: '12px' }}>Loved Worldwide</h2>
          <p className="section-subtitle" style={{ color: 'var(--color-text-light)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>See what our customers have to say about their MUJA experience.</p>
        </div>
        <div ref={trackRef} className="testimonials-track flex gap-6 overflow-x-auto snap-x p-5 pb-10" style={{ display: 'flex', gap: '24px', overflowX: 'auto', scrollSnapType: 'x mandatory', padding: '20px 0 40px', scrollbarWidth: 'thin', scrollbarColor: 'var(--color-gold) transparent' }} role="list">
          {testimonials.map((testimonial, index) => (
            <article
              key={index}
              className="testimonial-card flex-shrink-0 snap-start"
              style={{
                flex: '0 0 340px',
                scrollSnapAlign: 'start',
                padding: '32px',
                background: 'var(--color-white)',
                borderRadius: 'var(--radius-xl)',
                boxShadow: 'var(--shadow-soft)',
                border: '1px solid rgba(107, 79, 61, 0.06)',
                transition: 'var(--transition-normal)'
              }}
              role="listitem"
            >
              <div className="testimonial-stars flex gap-1 mb-4" style={{ display: 'flex', gap: '4px', marginBottom: '16px', color: 'var(--color-gold)' }}>
                {Array.from({ length: testimonial.stars }).map((_, i) => (
                  <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                ))}
              </div>
              <p className="testimonial-text italic mb-5" style={{ color: 'var(--color-text)', fontSize: '1rem', lineHeight: 1.7, marginBottom: '20px', fontStyle: 'italic' }}>"{testimonial.text}"</p>
              <div className="testimonial-author flex items-center gap-3" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div className="author-avatar w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg" style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--color-gold) 0%, var(--color-coconut) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: '1.1rem' }}>{testimonial.author.charAt(0)}</div>
                <div>
                  <div className="author-name font-semibold text-[var(--color-coconut)]" style={{ fontWeight: 600, color: 'var(--color-coconut)' }}>{testimonial.author}</div>
                  <div className="author-location text-sm text-[var(--color-text-light)]" style={{ fontSize: '0.85rem', color: 'var(--color-text-light)' }}>{testimonial.location}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}