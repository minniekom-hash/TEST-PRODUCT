export default function FloatingShapes() {
  return (
    <div className="floating-shapes fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true" style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }}>
      <div className="shape shape-1" style={{ position: 'absolute', width: '400px', height: '400px', borderRadius: '50%', filter: 'blur(60px)', opacity: 0.4, background: 'radial-gradient(circle, var(--color-gold) 0%, transparent 70%)', top: '-100px', right: '-100px', animation: 'float 20s infinite ease-in-out', animationDelay: '0s' }} />
      <div className="shape shape-2" style={{ position: 'absolute', width: '300px', height: '300px', borderRadius: '50%', filter: 'blur(60px)', opacity: 0.4, background: 'radial-gradient(circle, var(--color-green) 0%, transparent 70%)', bottom: '20%', left: '-50px', animation: 'float 20s infinite ease-in-out', animationDelay: '-7s' }} />
      <div className="shape shape-3" style={{ position: 'absolute', width: '200px', height: '200px', borderRadius: '50%', filter: 'blur(60px)', opacity: 0.4, background: 'radial-gradient(circle, var(--color-coconut) 0%, transparent 70%)', top: '40%', right: '10%', animation: 'float 20s infinite ease-in-out', animationDelay: '-14s' }} />
    </div>
  );
}