'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';

export default function Story() {
  const storyImageRef = useRef<HTMLDivElement>(null);
  const storyImageWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    if (storyImageWrapperRef.current) {
      storyImageWrapperRef.current.querySelectorAll('.reveal-left, .reveal-right').forEach(el => observer.observe(el));
    }
    return () => observer.disconnect();
  }, []);

  return (
    <section className="story section relative z-10" id="story" aria-labelledby="story-title" style={{ position: 'relative', zIndex: 10, background: 'var(--color-cream-dark)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
          <div ref={storyImageWrapperRef} className="story-visual relative" style={{ position: 'relative' }}>
            <div ref={storyImageWrapperRef} className="story-image-wrapper relative overflow-hidden" style={{ position: 'relative', borderRadius: 'var(--radius-xl)', overflow: 'hidden', aspectRatio: '4/3', boxShadow: 'var(--shadow-strong)' }}>
              <Image
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&h=450&fit=crop"
                alt="Thai coconut plantation"
                fill
                className="story-image transition-all duration-700"
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'var(--transition-slow)' }}
                sizes="(max-width: 900px) 100vw, 50vw"
              />
            </div>
            <div className="story-experience absolute -bottom-5 -right-5 p-8 bg-white rounded-[var(--radius-xl)] shadow-[var(--shadow-strong)] text-center" style={{ position: 'absolute', bottom: '-20px', right: '-20px', padding: '32px', background: 'var(--color-white)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-strong)', textAlign: 'center', animation: 'float 4s ease-in-out infinite' }}>
              <div className="exp-number" style={{ fontFamily: "'Nunito', sans-serif", fontSize: '3rem', fontWeight: 800, color: 'var(--color-coconut)', lineHeight: 1 }}>15+</div>
              <div className="exp-label text-sm text-[var(--color-text-light)] font-medium mt-1" style={{ color: 'var(--color-text-light)', fontSize: '0.9rem', fontWeight: 500, marginTop: '4px' }}>Years of Excellence</div>
            </div>
          </div>
          <div className="story-text-content" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h2 className="section-title" id="story-title" style={{ fontSize: 'clamp(2rem, 4vw, 2.5rem)', color: 'var(--color-coconut)', marginBottom: '20px' }}>Our Story</h2>
            <p className="story-text" style={{ color: 'var(--color-text-light)', fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '20px' }}>Founded in the heart of Thailand's coconut country, MUJA Products began with a simple mission: share the incredible taste and health benefits of fresh Thai coconuts with the world.</p>
            <p className="story-text" style={{ color: 'var(--color-text-light)', fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '20px' }}>For over 15 years, we've worked directly with local farmers, ensuring fair trade practices and sustainable farming. Every product carries the essence of Thai tradition, crafted with techniques passed down through generations.</p>
            <div className="story-values flex flex-col gap-4 mt-8" style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '32px' }}>
              <div className="value-item flex items-start gap-4 p-4 rounded-[var(--radius-md)] transition-all" style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', padding: '16px', background: 'var(--color-white)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-soft)', transition: 'var(--transition-fast)' }}>
                <div className="feature-icon flex-shrink-0" style={{ width: '44px', height: '44px', borderRadius: 'var(--radius-md)', background: 'linear-gradient(135deg, var(--color-gold) 0%, var(--color-green) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '1.2rem' }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg></div>
                <div className="value-text"><strong className="block text-[var(--color-coconut)] mb-1">Premium Quality</strong><span className="text-sm text-[var(--color-text-light)]">Hand-selected coconuts from sustainable farms</span></div>
              </div>
              <div className="value-item flex items-start gap-4 p-4 rounded-[var(--radius-md)] transition-all" style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', padding: '16px', background: 'var(--color-white)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-soft)', transition: 'var(--transition-fast)' }}>
                <div className="feature-icon flex-shrink-0" style={{ width: '44px', height: '44px', borderRadius: 'var(--radius-md)', background: 'linear-gradient(135deg, var(--color-gold) 0%, var(--color-green) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '1.2rem' }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" y1="9" x2="9.01" y2="9"></line><line x1="15" y1="9" x2="15.01" y2="9"></line></svg></div>
                <div className="value-text"><strong className="block text-[var(--color-coconut)] mb-1">Authentic Taste</strong><span className="text-sm text-[var(--color-text-light)]">Traditional recipes, no artificial additives</span></div>
              </div>
              <div className="value-item flex items-start gap-4 p-4 rounded-[var(--radius-md)] transition-all" style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', padding: '16px', background: 'var(--color-white)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-soft)', transition: 'var(--transition-fast)' }}>
                <div className="feature-icon flex-shrink-0" style={{ width: '44px', height: '44px', borderRadius: 'var(--radius-md)', background: 'linear-gradient(135deg, var(--color-gold) 0%, var(--color-green) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '1.2rem' }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 18a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z"></path><path d="M3 12h18"></path><path d="M12 6v6l4 2"></path></svg></div>
                <div className="value-text"><strong className="block text-[var(--color-coconut)] mb-1">Fresh Delivery</strong><span className="text-sm text-[var(--color-text-light)]">Shipped worldwide with care</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}