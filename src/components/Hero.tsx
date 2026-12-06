'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';

export default function Hero() {
  const heroImageRef = useRef<HTMLImageElement>(null);
  const heroOrbitRef = useRef<HTMLDivElement>(null);
  const heroImageWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      if (heroImageRef.current && scrolled < window.innerHeight) {
        heroImageRef.current.style.transform = `translateY(${scrolled * 0.3}px) rotate(${scrolled * 0.02}deg)`;
      }
      if (heroOrbitRef.current && scrolled < window.innerHeight) {
        heroOrbitRef.current.style.transform = `rotate(${scrolled * 0.1}deg)`;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      className="hero relative min-h-screen flex items-center z-10 pt-[72px] overflow-hidden"
      id="home"
      aria-labelledby="hero-title"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        zIndex: 10,
        paddingTop: '72px',
        overflow: 'hidden',
      }}
    >
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
          <div className="hero-text" style={{ maxWidth: '580px' }}>
            <div
              className="hero-badge inline-flex items-center gap-2"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 20px',
                background: 'linear-gradient(135deg, rgba(212, 165, 116, 0.2) 0%, rgba(107, 79, 61, 0.1) 100%)',
                border: '1px solid rgba(212, 165, 116, 0.3)',
                borderRadius: 'var(--radius-xl)',
                fontSize: '0.85rem',
                fontWeight: 500,
                color: 'var(--color-coconut)',
                marginBottom: '24px',
                animation: 'slideUp 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.2s both',
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ animation: 'spin 10s linear infinite' }}
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
              </svg>
              <span>Premium Coconut Snacks from Thailand</span>
            </div>
            <h1
              className="hero-title"
              id="hero-title"
              style={{
                fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
                fontWeight: 800,
                lineHeight: 1.1,
                color: 'var(--color-coconut)',
                marginBottom: '20px',
                animation: 'slideUp 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.3s both',
              }}
            >
              Relax, Refresh,{' '}
              <span
                className="highlight"
                style={{
                  background: 'linear-gradient(135deg, var(--color-gold) 0%, var(--color-green) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  position: 'relative',
                }}
              >
                Renew Life
              </span>
            </h1>
            <p
              className="hero-subtitle"
              style={{
                fontSize: '1.2rem',
                color: 'var(--color-text-light)',
                marginBottom: '32px',
                maxWidth: '480px',
                animation: 'slideUp 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.4s both',
              }}
            >
              Discover the authentic taste of Thailand with our handcrafted coconut snacks. Made from the finest coconuts, each bite delivers pure tropical bliss.
            </p>
            <div
              className="hero-buttons flex gap-4 flex-wrap"
              style={{
                display: 'flex',
                gap: '16px',
                flexWrap: 'wrap',
                animation: 'slideUp 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.5s both',
              }}
            >
              <Link href="#products" className="btn btn-primary">
                Explore Products
              </Link>
              <Link href="#story" className="btn btn-secondary">
                Our Story
              </Link>
            </div>
            <div
              className="hero-stats grid grid-cols-3 gap-4 mt-10"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '16px',
                marginTop: '40px',
                animation: 'slideUp 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.6s both',
              }}
            >
              <div
                className="stat text-center p-5 rounded-[var(--radius-lg)] border border-[rgba(107,79,61,0.06)] transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-medium)]"
                style={{
                  background: 'var(--color-white)',
                  boxShadow: 'var(--shadow-soft)',
                  textAlign: 'center',
                  padding: '20px',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid rgba(107, 79, 61, 0.06)',
                }}
              >
                <div
                  className="stat-number"
                  style={{
                    fontFamily: "'Nunito', sans-serif",
                    fontSize: '2rem',
                    fontWeight: 800,
                    color: 'var(--color-coconut)',
                    lineHeight: 1,
                  }}
                >
                  100%
                </div>
                <div
                  className="stat-label text-sm text-[var(--color-text-light)] font-medium mt-1"
                  style={{
                    fontSize: '0.8rem',
                    color: 'var(--color-text-light)',
                    marginTop: '4px',
                    fontWeight: 500,
                  }}
                >
                  Natural
                </div>
              </div>
              <div
                className="stat text-center p-5 rounded-[var(--radius-lg)] border border-[rgba(107,79,61,0.06)] transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-medium)]"
                style={{
                  background: 'var(--color-white)',
                  boxShadow: 'var(--shadow-soft)',
                  textAlign: 'center',
                  padding: '20px',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid rgba(107, 79, 61, 0.06)',
                }}
              >
                <div
                  className="stat-number"
                  style={{
                    fontFamily: "'Nunito', sans-serif",
                    fontSize: '2rem',
                    fontWeight: 800,
                    color: 'var(--color-coconut)',
                    lineHeight: 1,
                  }}
                >
                  50+
                </div>
                <div
                  className="stat-label text-sm text-[var(--color-text-light)] font-medium mt-1"
                  style={{
                    fontSize: '0.8rem',
                    color: 'var(--color-text-light)',
                    marginTop: '4px',
                    fontWeight: 500,
                  }}
                >
                  Countries
                </div>
              </div>
              <div
                className="stat text-center p-5 rounded-[var(--radius-lg)] border border-[rgba(107,79,61,0.06)] transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-medium)]"
                style={{
                  background: 'var(--color-white)',
                  boxShadow: 'var(--shadow-soft)',
                  textAlign: 'center',
                  padding: '20px',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid rgba(107, 79, 61, 0.06)',
                }}
              >
                <div
                  className="stat-number"
                  style={{
                    fontFamily: "'Nunito', sans-serif",
                    fontSize: '2rem',
                    fontWeight: 800,
                    color: 'var(--color-coconut)',
                    lineHeight: 1,
                  }}
                >
                  10K+
                </div>
                <div
                  className="stat-label text-sm text-[var(--color-text-light)] font-medium mt-1"
                  style={{
                    fontSize: '0.8rem',
                    color: 'var(--color-text-light)',
                    marginTop: '4px',
                    fontWeight: 500,
                  }}
                >
                  Happy Customers
                </div>
              </div>
            </div>
          </div>
          <div
            className="hero-visual relative flex justify-center items-center"
            style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
          >
            <div
              ref={heroImageWrapperRef}
              className="hero-image-wrapper relative"
              style={{
                position: 'relative',
                width: '420px',
                height: '420px',
                animation: 'heroFloat 6s ease-in-out infinite',
              }}
            >
              <div
                ref={heroOrbitRef}
                className="hero-orbit absolute inset-[-30px] border-2 border-dashed rounded-full"
                style={{
                  position: 'absolute',
                  inset: '-30px',
                  border: '2px dashed rgba(212, 165, 116, 0.3)',
                  borderRadius: '50%',
                  animation: 'orbit 30s linear infinite',
                }}
                aria-hidden="true"
              >
                <div
                  style={{
                    position: 'absolute',
                    top: '-10px',
                    left: '50%',
                    width: '20px',
                    height: '20px',
                    background: 'var(--color-gold)',
                    borderRadius: '50%',
                    boxShadow: '0 0 20px var(--color-gold), 0 0 40px var(--color-gold)',
                    transform: 'translateX(-50%)',
                  }}
                />
              </div>
              <img
                ref={heroImageRef}
                src="https://images.unsplash.com/photo-1541014741259-de529411b96a?w=500&h=500&fit=crop&crop=center"
                alt="Assorted MUJA coconut products - rolls, chips, cups and waffles"
                className="hero-image w-full h-full object-contain transition-all duration-700"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  filter: 'drop-shadow(0 30px 60px rgba(107, 79, 61, 0.2))',
                  transition: 'var(--transition-slow)',
                }}
                loading="eager"
              />
            </div>
          </div>
        </div>
        <div
          className="scroll-indicator absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[var(--color-text-light)] text-sm"
          style={{
            position: 'absolute',
            bottom: '40px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
            color: 'var(--color-text-light)',
            fontSize: '0.8rem',
            animation: 'fadeIn 1s 1.5s forwards, bounce 2s infinite 1.5s',
            opacity: 0,
          }}
          aria-hidden="true"
        >
          <span>Scroll to explore</span>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 5v14M19 12l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </section>
  );
}