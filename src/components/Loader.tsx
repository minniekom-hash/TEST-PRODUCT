'use client';

import { useEffect, useState } from 'react';

export default function Loader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHidden(true);
      setTimeout(() => {}, 500);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`loader fixed inset-0 z-[9999] flex items-center justify-center transition-opacity duration-500 ${hidden ? 'hidden' : ''}`} style={{ background: 'var(--color-cream)', opacity: hidden ? 0 : 1, visibility: hidden ? 'hidden' : 'visible' }} aria-hidden="true">
      <div className="loader-spinner" style={{ width: '60px', height: '60px', border: '4px solid rgba(212, 165, 116, 0.2)', borderTopColor: 'var(--color-gold)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
    </div>
  );
}