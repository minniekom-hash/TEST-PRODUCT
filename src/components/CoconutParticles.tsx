'use client';

import { useEffect, useRef } from 'react';

export default function CoconutParticles() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const particleCount = 20;
    const particles: HTMLDivElement[] = [];

    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.cssText = `
        position: absolute;
        width: ${6 + Math.random() * 8}px;
        height: ${6 + Math.random() * 8}px;
        background: var(--color-gold);
        border-radius: 50% 50% 50% 0;
        opacity: 0;
        transform: rotate(45deg);
        left: ${Math.random() * 100}%;
        animation: particleFloat ${12 + Math.random() * 8}s infinite ease-in-out;
        animation-delay: ${Math.random() * 15}s;
      `;
      container.appendChild(particle);
      particles.push(particle);
    }

    return () => {
      particles.forEach(p => p.remove());
    };
  }, []);

  return (
    <div ref={containerRef} className="coconut-particles fixed inset-0 pointer-events-none z-1 overflow-hidden" aria-hidden="true" style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 1, overflow: 'hidden' }} />
  );
}