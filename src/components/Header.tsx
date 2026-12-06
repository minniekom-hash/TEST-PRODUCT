'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { cartCount } = useCart();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-400 ${
        scrolled ? 'bg-[var(--color-cream)]/95 backdrop-blur-[20px] shadow-[var(--shadow-soft)]' : 'bg-[var(--color-cream)]/85 backdrop-blur-[20px] border-b border-[rgba(107,79,61,0.08)]'
      }`}
      style={{ '--color-cream': 'var(--color-cream)' }}
    >
      <div className="container" style={{ height: '72px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link href="/" className="flex items-center gap-2.5" style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 800, fontSize: '1.5rem', color: 'var(--color-coconut)' }} aria-label="MUJA Products - หน้าหลัก">
          <span style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'linear-gradient(135deg, var(--color-gold) 0%, var(--color-coconut) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '1.2rem' }}>M</span>
          MUJA
        </Link>

        <nav className={`flex items-center gap-8 ${mobileMenuOpen ? 'open' : ''}`} style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '32px',
          position: mobileMenuOpen ? 'fixed' : 'static',
          top: mobileMenuOpen ? '72px' : 'auto',
          left: mobileMenuOpen ? '0' : 'auto',
          right: mobileMenuOpen ? '0' : 'auto',
          bottom: mobileMenuOpen ? '0' : 'auto',
          background: mobileMenuOpen ? 'var(--color-cream)' : 'transparent',
          flexDirection: mobileMenuOpen ? 'column' : 'row',
          padding: mobileMenuOpen ? '40px 24px' : '0',
          gap: mobileMenuOpen ? '24px' : '32px',
          transform: mobileMenuOpen ? 'translateX(0)' : 'translateX(100%)',
          transition: 'var(--transition-normal)',
          zIndex: mobileMenuOpen ? 99 : 'auto'
        }} role="navigation" aria-label="Main navigation">
          <ul className="flex gap-2 list-none" style={{ flexDirection: mobileMenuOpen ? 'column' : 'row', width: mobileMenuOpen ? '100%' : 'auto' }}>
            <li><Link href="#home" className="px-4 py-2 rounded-[var(--radius-md)] font-medium text-sm transition-colors hover:bg-[rgba(212,165,116,0.1)] hover:text-[var(--color-coconut)]" style={{ width: mobileMenuOpen ? '100%' : 'auto', textAlign: mobileMenuOpen ? 'center' : 'auto', padding: mobileMenuOpen ? '16px' : '8px 16px', fontSize: mobileMenuOpen ? '1.1rem' : '0.9rem' }}>หน้าหลัก</Link></li>
            <li><Link href="#products" className="px-4 py-2 rounded-[var(--radius-md)] font-medium text-sm transition-colors hover:bg-[rgba(212,165,116,0.1)] hover:text-[var(--color-coconut)]" style={{ width: mobileMenuOpen ? '100%' : 'auto', textAlign: mobileMenuOpen ? 'center' : 'auto', padding: mobileMenuOpen ? '16px' : '8px 16px', fontSize: mobileMenuOpen ? '1.1rem' : '0.9rem' }}>สินค้า</Link></li>
            <li><Link href="#story" className="px-4 py-2 rounded-[var(--radius-md)] font-medium text-sm transition-colors hover:bg-[rgba(212,165,116,0.1)] hover:text-[var(--color-coconut)]" style={{ width: mobileMenuOpen ? '100%' : 'auto', textAlign: mobileMenuOpen ? 'center' : 'auto', padding: mobileMenuOpen ? '16px' : '8px 16px', fontSize: mobileMenuOpen ? '1.1rem' : '0.9rem' }}>เรื่องราว</Link></li>
            <li><Link href="#testimonials" className="px-4 py-2 rounded-[var(--radius-md)] font-medium text-sm transition-colors hover:bg-[rgba(212,165,116,0.1)] hover:text-[var(--color-coconut)]" style={{ width: mobileMenuOpen ? '100%' : 'auto', textAlign: mobileMenuOpen ? 'center' : 'auto', padding: mobileMenuOpen ? '16px' : '8px 16px', fontSize: mobileMenuOpen ? '1.1rem' : '0.9rem' }}>รีวิว</Link></li>
            <li><Link href="#contact" className="px-4 py-2 rounded-[var(--radius-md)] font-medium text-sm transition-colors hover:bg-[rgba(212,165,116,0.1)] hover:text-[var(--color-coconut)]" style={{ width: mobileMenuOpen ? '100%' : 'auto', textAlign: mobileMenuOpen ? 'center' : 'auto', padding: mobileMenuOpen ? '16px' : '8px 16px', fontSize: mobileMenuOpen ? '1.1rem' : '0.9rem' }}>ติดต่อ</Link></li>
          </ul>
          <Link href="#products" className="btn btn-primary" style={{ display: 'inline-flex' }}>เลือกซื้อสินค้า</Link>
        </nav>

        <div className="flex items-center gap-4" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <Link href="/cart" className="relative" style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'var(--color-cream-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-coconut)', transition: 'var(--transition-fast)' }} aria-label={`ตะกร้าสินค้า - ${cartCount} รายการ`} onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--color-gold)'; e.currentTarget.style.color = 'white'; e.currentTarget.style.transform = 'scale(1.1) rotate(-5deg)'; }} onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--color-cream-dark)'; e.currentTarget.style.color = 'var(--color-coconut)'; e.currentTarget.style.transform = 'none'; }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-[var(--color-green)] text-white rounded-[9px] text-[0.7rem] font-bold flex items-center justify-center px-1 animate-pulse" style={{ animation: 'pulse 2s infinite' }}>{cartCount}</span>
            )}
          </Link>
          <button
            className="md:hidden"
            style={{ width: '44px', height: '44px', borderRadius: 'var(--radius-md)', background: 'var(--color-cream-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-coconut)' }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'ปิดเมนู' : 'เปิดเมนู'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}