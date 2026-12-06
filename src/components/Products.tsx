'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { products } from '@/lib/data';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/components/ToastContainer';
import Link from 'next/link';

export default function Products() {
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const [mounted, setMounted] = useState(false);
  const productsGridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    if (productsGridRef.current) {
      productsGridRef.current.querySelectorAll('.reveal-scale').forEach(el => observer.observe(el));
    }
    return () => observer.disconnect();
  }, []);

  const handleAddToCart = (productId: number, e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    addToCart(productId);
    const product = products.find(p => p.id === productId);
    if (product) {
      showToast(`เพิ่ม ${product.name} เข้าตะกร้าแล้ว`, 'success');
    }
    // Animate button
    const btn = e.currentTarget as HTMLButtonElement;
    btn.style.transform = 'scale(0.8)';
    btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';
    setTimeout(() => {
      btn.style.transform = '';
      btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>';
    }, 800);
  };

  const handleQuickView = (productId: number, e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    // Scroll to cart page or open modal
    window.location.href = `/cart`;
  };

  if (!mounted) {
    return (
      <section className="products section relative z-10" id="products" aria-labelledby="products-title" style={{ position: 'relative', zIndex: 10, background: 'var(--color-cream-dark)' }}>
        <div className="container">
          <div className="section-header reveal" style={{ textAlign: 'center', marginBottom: '60px' }}>
            <span className="section-tag">Our Collection</span>
            <h2 className="section-title" id="products-title" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--color-coconut)', marginBottom: '12px' }}>Handcrafted Coconut Delights</h2>
            <p className="section-subtitle" style={{ color: 'var(--color-text-light)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>Each product is made with love using premium Thai coconuts, traditional recipes, and modern quality standards.</p>
          </div>
          <div className="products-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {products.map(() => (
              <div key="skeleton" className="animate-pulse" style={{ background: 'var(--color-white)', borderRadius: 'var(--radius-xl)', overflow: 'hidden', boxShadow: 'var(--shadow-soft)', border: '1px solid rgba(107, 79, 61, 0.06)' }}>
                <div style={{ aspectRatio: '1', background: 'linear-gradient(135deg, var(--color-cream) 0%, var(--color-cream-dark) 100%)' }} />
                <div style={{ padding: '24px' }}>
                  <div style={{ height: '12px', background: 'var(--color-cream-dark)', borderRadius: '4px', marginBottom: '12px', width: '60%' }} />
                  <div style={{ height: '24px', background: 'var(--color-cream-dark)', borderRadius: '4px', marginBottom: '12px', width: '80%' }} />
                  <div style={{ height: '16px', background: 'var(--color-cream-dark)', borderRadius: '4px', marginBottom: '16px', width: '100%' }} />
                  <div style={{ height: '24px', background: 'var(--color-cream-dark)', borderRadius: '4px', width: '40%' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="products section relative z-10" id="products" aria-labelledby="products-title" style={{ position: 'relative', zIndex: 10, background: 'var(--color-cream-dark)' }}>
      <div className="container">
        <div className="section-header reveal" style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span className="section-tag">Our Collection</span>
          <h2 className="section-title" id="products-title" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--color-coconut)', marginBottom: '12px' }}>Handcrafted Coconut Delights</h2>
          <p className="section-subtitle" style={{ color: 'var(--color-text-light)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>Each product is made with love using premium Thai coconuts, traditional recipes, and modern quality standards.</p>
        </div>
        <div ref={productsGridRef} className="products-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
          {products.map((product, index) => (
            <article
              key={product.id}
              className="product-card relative overflow-hidden cursor-pointer"
              style={{
                background: 'var(--color-white)',
                borderRadius: 'var(--radius-xl)',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-soft)',
                border: '1px solid rgba(107, 79, 61, 0.06)',
                transition: 'var(--transition-normal)',
                cursor: 'pointer'
              }}
              onClick={() => handleQuickView(product.id, { stopPropagation: () => {}, preventDefault: () => {} } as any)}
            >
              <div className="product-image-wrapper relative" style={{ position: 'relative', aspectRatio: '1', overflow: 'hidden', background: 'linear-gradient(135deg, var(--color-cream) 0%, var(--color-cream-dark) 100%)' }}>
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="product-image transition-all duration-700"
                  style={{ objectFit: 'cover', transition: 'var(--transition-slow)' }}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <span className="product-badge absolute top-4 left-4 px-3 py-1 rounded-[var(--radius-xl)] text-xs font-bold uppercase tracking-wide" style={{ position: 'absolute', top: '16px', left: '16px', padding: '6px 12px', background: 'var(--color-green)', color: 'white', borderRadius: 'var(--radius-xl)', fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', zIndex: 2, animation: 'badgePop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) both' }}>{product.badge}</span>
                <button className="product-wishlist absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-[10px] flex items-center justify-center text-[var(--color-text-light)] transition-all opacity-0 translate-y-2 scale-90" style={{ position: 'absolute', top: '16px', right: '16px', width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255, 255, 255, 0.9)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-light)', opacity: 0, transform: 'translateY(10px) scale(0.8)', transition: 'var(--transition-normal)', zIndex: 2 }} aria-label="Add to wishlist">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                </button>
                <div className="product-overlay absolute inset-0 bg-gradient-to-t from-[rgba(107,79,61,0.8)] to-transparent opacity-0 transition-all" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 50%, rgba(107, 79, 61, 0.8) 100%)', opacity: 0, transition: 'var(--transition-normal)', zIndex: 1 }} />
                <button className="product-quick-view absolute left-1/2 -translate-x-1/2 px-7 py-3 bg-[var(--color-gold)] text-white rounded-[var(--radius-xl)] font-semibold text-sm whitespace-nowrap opacity-0 transition-all" style={{ position: 'absolute', bottom: '-50px', left: '50%', transform: 'translateX(-50%)', padding: '12px 28px', background: 'var(--color-gold)', color: 'white', borderRadius: 'var(--radius-xl)', fontWeight: 600, fontSize: '0.9rem', whiteSpace: 'nowrap', opacity: 0, transition: 'var(--transition-normal)', zIndex: 2 }}>Quick View</button>
              </div>
              <div className="product-info p-6" style={{ padding: '24px' }}>
                <span className="product-category text-xs font-semibold uppercase tracking-wider text-[var(--color-green)] mb-2 block" style={{ fontSize: '0.75rem', color: 'var(--color-green)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px' }}>{product.category}</span>
                <h3 className="product-name mb-2" style={{ fontFamily: "'Nunito', sans-serif", fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-coconut)', marginBottom: '8px' }}>{product.name}</h3>
                <p className="product-description text-sm text-[var(--color-text-light)] mb-4 line-clamp-2" style={{ fontSize: '0.85rem', color: 'var(--color-text-light)', marginBottom: '16px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{product.description}</p>
                <div className="product-footer flex items-center justify-between" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span className="product-price" style={{ fontFamily: "'Nunito', sans-serif", fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-coconut)' }}>
                    ฿{product.price.toFixed(2)}
                    {product.originalPrice && <span className="text-base font-normal text-[var(--color-text-light)] line-through ml-2" style={{ fontSize: '0.9rem', fontWeight: 400, color: 'var(--color-text-light)', textDecoration: 'line-through', marginLeft: '8px' }}>฿{product.originalPrice.toFixed(2)}</span>}
                  </span>
                  <button
                    onClick={(e) => handleAddToCart(product.id, e)}
                    className="product-add w-11 h-11 rounded-full bg-gradient-to-br from-[var(--color-gold)] to-[var(--color-coconut)] text-white flex items-center justify-center transition-all scale-90 opacity-80"
                    style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--color-gold) 0%, var(--color-coconut) 100%)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'var(--transition-fast)', transform: 'scale(0.9)', opacity: 0.8 }}
                    aria-label={`Add ${product.name} to cart`}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}