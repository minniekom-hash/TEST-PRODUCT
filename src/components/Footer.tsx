import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="relative z-10" style={{ background: 'var(--color-coconut-dark)', color: 'var(--color-cream)', padding: '80px 0 40px' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '2fr repeat(3, 1fr)', gap: '40px', marginBottom: '60px' }}>
          <div>
            <Link href="/" className="flex items-center gap-2.5 mb-4" style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 800, fontSize: '1.5rem', color: 'var(--color-gold)' }} aria-label="MUJA Products - หน้าหลัก">
              <span style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'linear-gradient(135deg, var(--color-gold) 0%, var(--color-coconut) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '1.2rem' }}>M</span>
              MUJA
            </Link>
            <p style={{ color: 'rgba(253, 248, 243, 0.7)', fontSize: '0.95rem', lineHeight: 1.7, maxWidth: '300px', marginBottom: '24px' }}>
              Premium coconut snacks crafted with love from Thailand. Bringing you the authentic taste of tropical paradise since 2009.
            </p>
            <div className="flex gap-3" style={{ display: 'flex', gap: '12px' }}>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center transition-all hover:bg-[var(--color-gold)] hover:text-[var(--color-coconut)] hover:-translate-y-1 hover:rotate-3" aria-label="Instagram"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center transition-all hover:bg-[var(--color-gold)] hover:text-[var(--color-coconut)] hover:-translate-y-1 hover:rotate-3" aria-label="Facebook"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center transition-all hover:bg-[var(--color-gold)] hover:text-[var(--color-coconut)] hover:-translate-y-1 hover:rotate-3" aria-label="TikTok"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 4a4 4 0 0 1 2.52 7.32A4 4 0 0 0 16 16a4 4 0 0 0 3.26-5.92"></path><path d="M12 4a4 4 0 1 1 3.9 4.5"></path><path d="M8 16a4 4 0 1 0-3.66 4"></path></svg></a>
            </div>
          </div>
          <div>
            <h3 className="mb-5" style={{ fontFamily: "'Nunito', sans-serif", fontSize: '1.1rem', fontWeight: 700, color: 'var(--color-gold)' }}>Quick Links</h3>
            <ul className="flex flex-col gap-3 list-none" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <li><Link href="#home" className="text-white/70 transition-colors hover:text-[var(--color-gold)] relative pl-0 hover:pl-4" style={{ position: 'relative', fontSize: '0.95rem' }} onMouseEnter={(e) => e.currentTarget.style.paddingLeft = '16px'} onMouseLeave={(e) => e.currentTarget.style.paddingLeft = '0'}>หน้าหลัก</Link></li>
              <li><Link href="#products" className="text-white/70 transition-colors hover:text-[var(--color-gold)] relative pl-0 hover:pl-4" style={{ position: 'relative', fontSize: '0.95rem' }} onMouseEnter={(e) => e.currentTarget.style.paddingLeft = '16px'} onMouseLeave={(e) => e.currentTarget.style.paddingLeft = '0'}>สินค้า</Link></li>
              <li><Link href="#story" className="text-white/70 transition-colors hover:text-[var(--color-gold)] relative pl-0 hover:pl-4" style={{ position: 'relative', fontSize: '0.95rem' }} onMouseEnter={(e) => e.currentTarget.style.paddingLeft = '16px'} onMouseLeave={(e) => e.currentTarget.style.paddingLeft = '0'}>เรื่องราว</Link></li>
              <li><Link href="#testimonials" className="text-white/70 transition-colors hover:text-[var(--color-gold)] relative pl-0 hover:pl-4" style={{ position: 'relative', fontSize: '0.95rem' }} onMouseEnter={(e) => e.currentTarget.style.paddingLeft = '16px'} onMouseLeave={(e) => e.currentTarget.style.paddingLeft = '0'}>รีวิว</Link></li>
              <li><Link href="#contact" className="text-white/70 transition-colors hover:text-[var(--color-gold)] relative pl-0 hover:pl-4" style={{ position: 'relative', fontSize: '0.95rem' }} onMouseEnter={(e) => e.currentTarget.style.paddingLeft = '16px'} onMouseLeave={(e) => e.currentTarget.style.paddingLeft = '0'}>ติดต่อ</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-5" style={{ fontFamily: "'Nunito', sans-serif", fontSize: '1.1rem', fontWeight: 700, color: 'var(--color-gold)' }}>สินค้า</h3>
            <ul className="flex flex-col gap-3 list-none" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <li><Link href="#" className="text-white/70 transition-colors hover:text-[var(--color-gold)] relative pl-0 hover:pl-4" style={{ position: 'relative', fontSize: '0.95rem' }} onMouseEnter={(e) => e.currentTarget.style.paddingLeft = '16px'} onMouseLeave={(e) => e.currentTarget.style.paddingLeft = '0'}>Crispy Coconut Rolls</Link></li>
              <li><Link href="#" className="text-white/70 transition-colors hover:text-[var(--color-gold)] relative pl-0 hover:pl-4" style={{ position: 'relative', fontSize: '0.95rem' }} onMouseEnter={(e) => e.currentTarget.style.paddingLeft = '16px'} onMouseLeave={(e) => e.currentTarget.style.paddingLeft = '0'}>Coconut Chips Set</Link></li>
              <li><Link href="#" className="text-white/70 transition-colors hover:text-[var(--color-gold)] relative pl-0 hover:pl-4" style={{ position: 'relative', fontSize: '0.95rem' }} onMouseEnter={(e) => e.currentTarget.style.paddingLeft = '16px'} onMouseLeave={(e) => e.currentTarget.style.paddingLeft = '0'}>Kunna Coconut Cups</Link></li>
              <li><Link href="#" className="text-white/70 transition-colors hover:text-[var(--color-gold)] relative pl-0 hover:pl-4" style={{ position: 'relative', fontSize: '0.95rem' }} onMouseEnter={(e) => e.currentTarget.style.paddingLeft = '16px'} onMouseLeave={(e) => e.currentTarget.style.paddingLeft = '0'}>Kunna Coconut Waffles</Link></li>
              <li><Link href="#" className="text-white/70 transition-colors hover:text-[var(--color-gold)] relative pl-0 hover:pl-4" style={{ position: 'relative', fontSize: '0.95rem' }} onMouseEnter={(e) => e.currentTarget.style.paddingLeft = '16px'} onMouseLeave={(e) => e.currentTarget.style.paddingLeft = '0'}>Gift Sets</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-5" style={{ fontFamily: "'Nunito', sans-serif", fontSize: '1.1rem', fontWeight: 700, color: 'var(--color-gold)' }}>Support</h3>
            <ul className="flex flex-col gap-3 list-none" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <li><Link href="#" className="text-white/70 transition-colors hover:text-[var(--color-gold)] relative pl-0 hover:pl-4" style={{ position: 'relative', fontSize: '0.95rem' }} onMouseEnter={(e) => e.currentTarget.style.paddingLeft = '16px'} onMouseLeave={(e) => e.currentTarget.style.paddingLeft = '0'}>ข้อมูลจัดส่ง</Link></li>
              <li><Link href="#" className="text-white/70 transition-colors hover:text-[var(--color-gold)] relative pl-0 hover:pl-4" style={{ position: 'relative', fontSize: '0.95rem' }} onMouseEnter={(e) => e.currentTarget.style.paddingLeft = '16px'} onMouseLeave={(e) => e.currentTarget.style.paddingLeft = '0'}>คืนสินค้า/เงินคืน</Link></li>
              <li><Link href="#" className="text-white/70 transition-colors hover:text-[var(--color-gold)] relative pl-0 hover:pl-4" style={{ position: 'relative', fontSize: '0.95rem' }} onMouseEnter={(e) => e.currentTarget.style.paddingLeft = '16px'} onMouseLeave={(e) => e.currentTarget.style.paddingLeft = '0'}>คำถามที่พบบ่อย</Link></li>
              <li><Link href="#" className="text-white/70 transition-colors hover:text-[var(--color-gold)] relative pl-0 hover:pl-4" style={{ position: 'relative', fontSize: '0.95rem' }} onMouseEnter={(e) => e.currentTarget.style.paddingLeft = '16px'} onMouseLeave={(e) => e.currentTarget.style.paddingLeft = '0'}>ติดตามออเดอร์</Link></li>
              <li><Link href="#" className="text-white/70 transition-colors hover:text-[var(--color-gold)] relative pl-0 hover:pl-4" style={{ position: 'relative', fontSize: '0.95rem' }} onMouseEnter={(e) => e.currentTarget.style.paddingLeft = '16px'} onMouseLeave={(e) => e.currentTarget.style.paddingLeft = '0'}>ขายส่ง</Link></li>
            </ul>
          </div>
        </div>
        <div style={{ paddingTop: '40px', borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <p style={{ color: 'rgba(253, 248, 243, 0.5)', fontSize: '0.85rem' }}>&copy; 2025 MUJA Products. สงวนลิขสิทธิ์.</p>
          <div className="flex gap-6" style={{ display: 'flex', gap: '24px' }}>
            <Link href="#" className="text-white/50 hover:text-[var(--color-gold)] transition-colors text-sm" style={{ fontSize: '0.85rem' }}>นโยบายความเป็นส่วนตัว</Link>
            <Link href="#" className="text-white/50 hover:text-[var(--color-gold)] transition-colors text-sm" style={{ fontSize: '0.85rem' }}>เงื่อนไขการใช้งาน</Link>
            <Link href="#" className="text-white/50 hover:text-[var(--color-gold)] transition-colors text-sm" style={{ fontSize: '0.85rem' }}>นโยบายคุกกี้</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}