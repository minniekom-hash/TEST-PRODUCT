'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/components/ToastContainer';
import { recommendedProducts, PROMO_CODES, FREE_SHIPPING_THRESHOLD, SHIPPING_COST } from '@/lib/data';

export default function CartPage() {
  const { cart, addToCart, removeFromCart, updateQuantity, clearCart, subtotal, total, shipping, discount, appliedPromo, applyPromo, removePromo } = useCart();
  const { showToast } = useToast();
  const [mounted, setMounted] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [promoError, setPromoError] = useState('');
  const cartItemsRef = useRef<HTMLDivElement>(null);
  const recommendedGridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    if (cartItemsRef.current) {
      cartItemsRef.current.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    }
    if (recommendedGridRef.current) {
      recommendedGridRef.current.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    }
    return () => observer.disconnect();
  }, []);

  const formatPrice = (price: number) => {
    return '฿' + price.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoCode.trim().toUpperCase();
    if (!code) {
      setPromoError('กรุณากรอกรหัสโปรโมชั่น');
      return;
    }
    if (appliedPromo) {
      setPromoError('ใช้รหัสโปรโมชั่นได้เพียง 1 รหัสต่อออเดอร์');
      return;
    }
    if (!PROMO_CODES[code]) {
      setPromoError('รหัสโปรโมชั่นไม่ถูกต้องหรือหมดอายุ');
      return;
    }

    applyPromo(code);
    setPromoError('');
    showToast(
      PROMO_CODES[code].type === 'free_shipping' ? 'ได้รับค่าจัดส่งฟรี!' : `ได้รับส่วนลด ${(PROMO_CODES[code].value * 100).toFixed(0)}%`,
      'success'
    );
  };

  const handleRemovePromo = () => {
    removePromo();
    setPromoCode('');
    showToast('ลบรหัสโปรโมชั่นแล้ว', 'info');
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    // Simulate checkout
    showToast('สั่งซื้อสำเร็จ! ขอบคุณที่ซื้อสินค้า MUJA', 'success');
    clearCart();
  };

  const createConfetti = (targetEl: HTMLElement | null) => {
    if (!targetEl) return;
    const rect = targetEl.getBoundingClientRect();
    const colors = ['#d4a574', '#6b4f3d', '#2d6a4f', '#e8c59a', '#40916c'];
    for (let i = 0; i < 12; i++) {
      const confetti = document.createElement('div');
      confetti.className = 'confetti';
      confetti.style.cssText = `
        position: fixed;
        left: ${rect.left + rect.width / 2}px;
        top: ${rect.top + rect.height / 2}px;
        width: 10px;
        height: 10px;
        border-radius: 2px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        pointer-events: none;
        z-index: 9999;
        animation: confettiFall ${1.5 + Math.random() * 1}s ease-out forwards;
        animation-delay: ${Math.random() * 0.3}s;
        transform: rotate(${Math.random() * 360}deg);
      `;
      document.body.appendChild(confetti);
      setTimeout(() => confetti.remove(), 3000);
    }
  };

  if (!mounted) {
    return (
      <div className="min-h-screen pt-[72px]">
        <div className="animate-pulse space-y-8 px-6 py-20 max-w-7xl mx-auto">
          <div className="h-8 bg-[var(--color-cream-dark)] rounded w-1/3" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-[var(--color-white)] rounded-[var(--radius-xl)] overflow-hidden space-y-4 p-6">
                <div className="aspect-square bg-[var(--color-cream-dark)]" />
                <div className="h-4 bg-[var(--color-cream-dark)] rounded w-3/4" />
                <div className="h-4 bg-[var(--color-cream-dark)] rounded w-1/2" />
                <div className="h-6 bg-[var(--color-cream-dark)] rounded w-1/4" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-[72px]">
      {/* Cart Hero */}
      <section className="cart-hero min-h-[60vh] flex items-center justify-center text-center relative z-10" aria-labelledby="cartHeroTitle" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', position: 'relative', zIndex: 10, paddingTop: '72px' }}>
        <div className="container">
          <div style={{ maxWidth: '600px' }}>
            <h1 className="cart-hero-title" id="cartHeroTitle" style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)', fontWeight: 800, color: 'var(--color-coconut)', marginBottom: '16px', animation: 'slideUp 0.8s cubic-bezier(0.4, 0, 0.2, 1) both' }}>
              ตะกร้าสินค้า <span className="highlight" style={{ background: 'linear-gradient(135deg, var(--color-gold) 0%, var(--color-green) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>ของคุณ</span>
            </h1>
            <p className="cart-hero-subtitle" style={{ fontSize: '1.2rem', color: 'var(--color-text-light)', animation: 'slideUp 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.2s both' }}>ตรวจสอบสินค้าที่เลือกไว้และดำเนินการสั่งซื้อ</p>
          </div>
        </div>
      </section>

      {/* Cart Content */}
      <section className="cart-section section relative z-10 pb-[120px]" aria-labelledby="cartTitle" style={{ position: 'relative', zIndex: 10, paddingBottom: '120px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '40px', alignItems: 'start' }}>
            {/* Cart Items */}
            <div ref={cartItemsRef} className="cart-items flex flex-col gap-4" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }} role="list" aria-label="รายการสินค้าในตะกร้า">
              {cart.length === 0 ? (
                <div className="cart-empty reveal text-center p-20 rounded-[var(--radius-lg)] border border-[rgba(107,79,61,0.06)]" style={{ textAlign: 'center', padding: '80px 40px', background: 'var(--color-white)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-soft)', border: '1px solid rgba(107, 79, 61, 0.06)' }}>
                  <div className="cart-empty-icon mx-auto mb-6 flex items-center justify-center" style={{ width: '100px', height: '100px', margin: '0 auto 24px', borderRadius: '50%', background: 'linear-gradient(135deg, rgba(212, 165, 116, 0.15) 0%, rgba(45, 106, 79, 0.15) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-coconut)', fontSize: '2.5rem', animation: 'float 3s ease-in-out infinite' }}>
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                  </div>
                  <h3 className="cart-empty-title" style={{ fontFamily: "'Nunito', sans-serif", fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-coconut)', marginBottom: '12px' }}>ตะกร้าว่างเปล่า</h3>
                  <p className="cart-empty-text mx-auto mb-8" style={{ color: 'var(--color-text-light)', marginBottom: '24px', maxWidth: '300px', marginLeft: 'auto', marginRight: 'auto' }}>ยังไม่มีสินค้าในตะกร้า มาเลือกซื้อสินค้าที่ชอบได้เลย</p>
                  <Link href="#products" className="btn btn-primary">ไปเลือกซื้อสินค้า</Link>
                </div>
              ) : (
                cart.map((item, index) => (
                  <article
                    key={item.id}
                    className="cart-item relative grid gap-5 p-6 rounded-[var(--radius-lg)] border border-[rgba(107,79,61,0.06)] transition-all"
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '100px 1fr auto',
                      gap: '20px',
                      padding: '24px',
                      background: 'var(--color-white)',
                      borderRadius: 'var(--radius-lg)',
                      boxShadow: 'var(--shadow-soft)',
                      border: '1px solid rgba(107, 79, 61, 0.06)',
                      transition: 'var(--transition-normal)',
                      animation: 'slideUp 0.5s cubic-bezier(0.4, 0, 0.2, 1) both',
                      opacity: 0
                    }}
                    data-id={item.id}
                    role="listitem"
                  >
                    <div className="cart-item-image-wrapper relative overflow-hidden flex-shrink-0" style={{ position: 'relative', width: '100px', height: '100px', borderRadius: 'var(--radius-md)', overflow: 'hidden', background: 'linear-gradient(135deg, var(--color-cream) 0%, var(--color-cream-dark) 100%)', flexShrink: 0 }}>
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="cart-item-image transition-all duration-700"
                        style={{ objectFit: 'cover', transition: 'var(--transition-slow)' }}
                        sizes="100px"
                      />
                    </div>
                    <div className="cart-item-details flex flex-col justify-center min-w-0" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', minWidth: 0 }}>
                      <h3 className="cart-item-name mb-1" style={{ fontFamily: "'Nunito', sans-serif", fontSize: '1.1rem', fontWeight: 700, color: 'var(--color-coconut)', marginBottom: '4px' }}>{item.name}</h3>
                      <span className="cart-item-category text-xs font-semibold uppercase tracking-wider text-[var(--color-green)] mb-2" style={{ fontSize: '0.8rem', color: 'var(--color-green)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>{item.category}</span>
                      <span className="cart-item-price" style={{ fontFamily: "'Nunito', sans-serif", fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-coconut)' }}>{formatPrice(item.price)}</span>
                    </div>
                    <div className="cart-item-quantity flex items-center gap-3" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <button
                        onClick={() => updateQuantity(item.id, item.qty - 1)}
                        disabled={item.qty <= 1}
                        className="qty-btn w-10 h-10 rounded-full bg-[var(--color-cream-dark)] flex items-center justify-center text-[var(--color-coconut)] text-xl transition-all"
                        style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--color-cream-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-coconut)', fontSize: '1.1rem', transition: 'var(--transition-fast)', opacity: item.qty <= 1 ? 0.4 : 1 }}
                        aria-label="ลดจำนวน"
                      >−</button>
                      <span className="qty-value min-w-[40px] text-center" style={{ fontFamily: "'Nunito', sans-serif", fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-coconut)', minWidth: '40px', textAlign: 'center' }}>{item.qty}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.qty + 1)}
                        className="qty-btn w-10 h-10 rounded-full bg-[var(--color-cream-dark)] flex items-center justify-center text-[var(--color-coconut)] text-xl transition-all"
                        style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--color-cream-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-coconut)', fontSize: '1.1rem', transition: 'var(--transition-fast)' }}
                        aria-label="เพิ่มจำนวน"
                      >+</button>
                    </div>
                    <div className="cart-item-total flex flex-col items-end gap-3 min-w-[140px]" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '12px', minWidth: '140px' }}>
                      <span className="cart-item-subtotal" style={{ fontFamily: "'Nunito', sans-serif", fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-coconut)', whiteSpace: 'nowrap' }}>{formatPrice(item.price * item.qty)}</span>
                      <button
                        onClick={() => {
                          removeFromCart(item.id);
                          createConfetti(document.querySelector(`[data-id="${item.id}"] .cart-item-remove`) as HTMLElement);
                        }}
                        className="cart-item-remove w-9 h-9 rounded-full bg-[rgba(229,62,62,0.1)] flex items-center justify-center text-[var(--color-danger)] transition-all"
                        style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(229, 62, 62, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-danger)', transition: 'var(--transition-fast)' }}
                        aria-label={`ลบ ${item.name}`}
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                      </button>
                    </div>
                  </article>
                ))
              )}
            </div>

            {/* Cart Summary */}
            <aside className="cart-summary sticky top-24 p-8 rounded-[var(--radius-lg)] border border-[rgba(107,79,61,0.06)]" style={{ position: 'sticky', top: '100px', background: 'var(--color-white)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-medium)', border: '1px solid rgba(107, 79, 61, 0.06)', padding: '32px', animation: 'slideUp 0.6s cubic-bezier(0.4, 0, 0.2, 1) 0.3s both' }} aria-labelledby="summaryTitle">
              <h2 className="summary-title mb-6 pb-4 border-b border-[rgba(107,79,61,0.1)]" id="summaryTitle" style={{ fontFamily: "'Nunito', sans-serif", fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-coconut)', marginBottom: '24px', paddingBottom: '16px', borderBottom: '1px solid rgba(107, 79, 61, 0.1)' }}>สรุปคำสั่งซื้อ</h2>
              <div className="summary-row flex justify-between items-center py-3" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', fontSize: '0.95rem' }}>
                <span className="summary-label" style={{ color: 'var(--color-text-light)' }}>สินค้า ({cart.length} รายการ)</span>
                <span className="summary-value font-semibold" style={{ fontWeight: 600, color: 'var(--color-text)' }}>
                  {formatPrice(subtotal)}
                  {discount > 0 && <span style={{ color: 'var(--color-green)', fontSize: '0.85rem', marginLeft: '8px' }}>(-{formatPrice(discount)})</span>}
                </span>
              </div>
              <div className="summary-divider" style={{ height: '1px', background: 'rgba(107, 79, 61, 0.1)', margin: '8px 0' }} />
              <div className="summary-row flex justify-between items-center py-3" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', fontSize: '0.95rem' }}>
                <span className="summary-label" style={{ color: 'var(--color-text-light)' }}>ค่าจัดส่ง</span>
                <span className="summary-value font-semibold summary-free" style={{ fontWeight: 600, color: 'var(--color-green)' }}>
                  {shipping === 0 ? (
                    <>
                      ฟรี
                      {subtotal < FREE_SHIPPING_THRESHOLD && appliedPromo && <span style={{ fontSize: '0.75rem', marginLeft: '4px' }}> (โปรโมชั่น)</span>}
                    </>
                  ) : (
                    formatPrice(shipping)
                  )}
                </span>
              </div>
              <div className="summary-divider" style={{ height: '1px', background: 'rgba(107, 79, 61, 0.1)', margin: '8px 0' }} />
              <div className="summary-row total flex justify-between items-center py-3 border-t-2 border-[rgba(212,165,116,0.3)] mt-2 pt-5" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', fontFamily: "'Nunito', sans-serif", fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-coconut)', paddingTop: '20px', marginTop: '8px', borderTop: '2px solid rgba(212, 165, 116, 0.3)' }}>
                <span className="summary-label" style={{ color: 'var(--color-text-light)' }}>รวมทั้งสิ้น</span>
                <span className="summary-value" style={{ fontWeight: 600, color: 'var(--color-coconut)' }}>{formatPrice(total)}</span>
              </div>
              <button
                onClick={handleCheckout}
                disabled={cart.length === 0}
                className="btn btn-primary checkout-btn w-full mt-6 py-4 text-base"
                style={{ width: '100%', marginTop: '24px', padding: '16px', fontSize: '1rem', opacity: cart.length === 0 ? 0.5 : 1 }}
              >
                สั่งซื้อเลย
              </button>
              <Link href="#products" className="continue-shopping block text-center mt-4 font-medium transition-colors hover:text-[var(--color-coconut)]" style={{ display: 'block', textAlign: 'center', marginTop: '16px', color: 'var(--color-text-light)', fontWeight: 500, transition: 'var(--transition-fast)' }}>← กลับไปเลือกซื้อต่อ</Link>

              {/* Promo Section */}
              <div className="promo-section mt-6 pt-6 border-t border-[rgba(107,79,61,0.1)]" style={{ marginTop: '24px', paddingTop: '24px', borderTop: '1px solid rgba(107, 79, 61, 0.1)' }}>
                <div className="promo-title mb-3" style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--color-coconut)', marginBottom: '12px' }}>มีรหัสโปรโมชั่น?</div>
                <form onSubmit={handleApplyPromo} style={{ display: 'flex', gap: '8px' }}>
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => { setPromoCode(e.target.value); setPromoError(''); }}
                    placeholder="กรอกรหัสโปรโมชั่น"
                    className="promo-input flex-1 px-4 py-3 rounded-[var(--radius-md)] border border-[rgba(107,79,61,0.2)] bg-[var(--color-cream)] text-[var(--color-text)]"
                    style={{
                      flex: 1,
                      padding: '12px 16px',
                      border: '1px solid rgba(107, 79, 61, 0.2)',
                      borderRadius: 'var(--radius-md)',
                      background: 'var(--color-cream)',
                      color: 'var(--color-text)',
                      fontSize: '0.9rem',
                      transition: 'var(--transition-fast)'
                    }}
                    aria-label="รหัสโปรโมชั่น"
                    disabled={!!appliedPromo}
                  />
                  <button
                    type="submit"
                    disabled={!!appliedPromo}
                    className="promo-btn px-5 py-3 rounded-[var(--radius-md)] font-semibold text-sm whitespace-nowrap transition-all"
                    style={{
                      padding: '12px 20px',
                      background: 'var(--color-coconut)',
                      color: 'white',
                      borderRadius: 'var(--radius-md)',
                      fontWeight: 600,
                      fontSize: '0.85rem',
                      transition: 'var(--transition-fast)',
                      whiteSpace: 'nowrap',
                      opacity: appliedPromo ? 0.5 : 1
                    }}
                  >
                    {appliedPromo ? 'ใช้แล้ว' : 'ใช้รหัส'}
                  </button>
                </form>
                {promoError && <p className="text-sm text-[var(--color-danger)] mt-2" style={{ fontSize: '0.85rem', color: 'var(--color-danger)', marginTop: '8px' }}>{promoError}</p>}
                {appliedPromo && (
                  <button
                    onClick={handleRemovePromo}
                    className="mt-2 text-sm text-[var(--color-gold)] hover:underline"
                    style={{ marginTop: '8px', fontSize: '0.85rem', color: 'var(--color-gold)' }}
                  >
                    ลบรหัสโปรโมชั่น
                  </button>
                )}
              </div>

              {/* Trust Badges */}
              <div className="trust-badges flex flex-wrap gap-3 mt-6 pt-6 border-t border-[rgba(107,79,61,0.1)]" style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '24px', paddingTop: '24px', borderTop: '1px solid rgba(107, 79, 61, 0.1)' }}>
                <div className="trust-badge flex items-center gap-2 px-3 py-2 rounded-[var(--radius-md)] text-sm" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 12px', background: 'var(--color-cream)', borderRadius: 'var(--radius-md)', fontSize: '0.75rem', color: 'var(--color-text-light)' }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--color-green)' }}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg><span>ชำระเงินปลอดภัย 100%</span></div>
                <div className="trust-badge flex items-center gap-2 px-3 py-2 rounded-[var(--radius-md)] text-sm" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 12px', background: 'var(--color-cream)', borderRadius: 'var(--radius-md)', fontSize: '0.75rem', color: 'var(--color-text-light)' }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--color-green)' }}><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg><span>จัดส่งฟรีออเดอร์ ฿500+</span></div>
                <div className="trust-badge flex items-center gap-2 px-3 py-2 rounded-[var(--radius-md)] text-sm" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 12px', background: 'var(--color-cream)', borderRadius: 'var(--radius-md)', fontSize: '0.75rem', color: 'var(--color-text-light)' }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--color-green)' }}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg><span>รับประกันคุณภาพ</span></div>
                <div className="trust-badge flex items-center gap-2 px-3 py-2 rounded-[var(--radius-md)] text-sm" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 12px', background: 'var(--color-cream)', borderRadius: 'var(--radius-md)', fontSize: '0.75rem', color: 'var(--color-text-light)' }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--color-green)' }}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg><span>คืนสินค้าได้ 30 วัน</span></div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Recommended Products */}
      <section className="recommended-section section relative z-10 pb-[100px]" aria-labelledby="recommendedTitle" style={{ position: 'relative', zIndex: 10, background: 'var(--color-cream-dark)', paddingBottom: '100px' }}>
        <div className="container">
          <div className="section-header reveal" style={{ textAlign: 'center', marginBottom: '60px' }}>
            <span className="section-tag">แนะนำเพิ่มเติม</span>
            <h2 className="section-title" id="recommendedTitle" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--color-coconut)', marginBottom: '12px' }}>สินค้าที่อาจชอบ</h2>
            <p className="section-subtitle" style={{ color: 'var(--color-text-light)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>เพิ่มเติมในตะกร้าเพื่อให้ครบชุด</p>
          </div>
          <div ref={recommendedGridRef} className="recommended-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
            {recommendedProducts.map((product, index) => (
              <article
                key={product.id}
                className="recommended-card relative overflow-hidden"
                style={{
                  position: 'relative',
                  background: 'var(--color-white)',
                  borderRadius: 'var(--radius-lg)',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-soft)',
                  border: '1px solid rgba(107, 79, 61, 0.06)',
                  transition: 'var(--transition-normal)',
                  animation: 'slideUp 0.5s cubic-bezier(0.4, 0, 0.2, 1) both',
                  opacity: 0
                }}
              >
                <div className="recommended-image-wrapper relative aspect-square overflow-hidden" style={{ position: 'relative', aspectRatio: '1', overflow: 'hidden' }}>
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="recommended-image transition-all duration-700"
                    style={{ objectFit: 'cover', transition: 'var(--transition-slow)' }}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                  <span className="recommended-badge absolute top-3 left-3 px-2.5 py-1 rounded-[var(--radius-xl)] text-xs font-bold uppercase" style={{ position: 'absolute', top: '12px', left: '12px', padding: '4px 10px', background: 'var(--color-green)', color: 'white', borderRadius: 'var(--radius-xl)', fontSize: '0.65rem', fontWeight: 700, textTransform: 'uppercase' }}>{product.badge}</span>
                </div>
                <div className="recommended-info p-4" style={{ padding: '16px' }}>
                  <h3 className="recommended-name mb-1" style={{ fontFamily: "'Nunito', sans-serif", fontSize: '1rem', fontWeight: 700, color: 'var(--color-coconut)', marginBottom: '4px' }}>{product.name}</h3>
                  <span className="recommended-price block mb-3" style={{ fontFamily: "'Nunito', sans-serif", fontSize: '1.1rem', fontWeight: 800, color: 'var(--color-coconut)', marginBottom: '12px' }}>{formatPrice(product.price)}</span>
                  <button
                    onClick={() => {
                      addToCart(product.id);
                      showToast(`เพิ่ม ${product.name} เข้าตะกร้าแล้ว`, 'success');
                    }}
                    className="recommended-add w-full py-2.5 bg-gradient-to-r from-[var(--color-gold)] to-[var(--color-coconut)] text-white rounded-[var(--radius-md)] font-semibold text-sm transition-all"
                    style={{ width: '100%', padding: '10px', background: 'linear-gradient(135deg, var(--color-gold) 0%, var(--color-coconut) 100%)', color: 'white', borderRadius: 'var(--radius-md)', fontWeight: 600, fontSize: '0.85rem', transition: 'var(--transition-fast)' }}
                    aria-label={`เพิ่ม ${product.name} เข้าตะกร้า`}
                  >
                    เพิ่มในตะกร้า
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}