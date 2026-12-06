'use client';

import { useState, useEffect } from 'react';

export default function ViewportToggle() {
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');

  useEffect(() => {
    const saved = localStorage.getItem('viewport') as 'desktop' | 'mobile' | null;
    if (saved) {
      setViewport(saved);
      document.documentElement.classList.add(`viewport-${saved}`);
    } else {
      document.documentElement.classList.add('viewport-desktop');
    }
  }, []);

  const handleChange = (newViewport: 'desktop' | 'mobile') => {
    setViewport(newViewport);
    localStorage.setItem('viewport', newViewport);
    document.documentElement.classList.remove('viewport-desktop', 'viewport-mobile');
    document.documentElement.classList.add(`viewport-${newViewport}`);
  };

  return (
    <div className="viewport-toggle" role="group" aria-label="Viewport selector">
      <button
        className={`viewport-btn ${viewport === 'desktop' ? 'active' : ''}`}
        onClick={() => handleChange('desktop')}
        aria-pressed={viewport === 'desktop'}
        title="Desktop view"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
        Desktop
      </button>
      <button
        className={`viewport-btn ${viewport === 'mobile' ? 'active' : ''}`}
        onClick={() => handleChange('mobile')}
        aria-pressed={viewport === 'mobile'}
        title="Mobile view"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>
        Mobile
      </button>
    </div>
  );
}