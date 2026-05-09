import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const links = [
  { label: 'Foosha Village', href: '#hero' },
  { label: 'Wanted Poster', href: '#about' },
  { label: 'Devil Fruits', href: '#skills' },
  { label: 'Grand Line', href: '#projects' },
  { label: 'Journey Log', href: '#experience' },
  { label: 'Join the Crew', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive]     = useState('#hero');
  const [open, setOpen]         = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href) => {
    setActive(href);
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav
      id="navbar"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0,
        zIndex: 1000,
        background: scrolled
          ? 'rgba(15,24,41,0.96)'
          : 'rgba(15,24,41,0.6)',
        backdropFilter: 'blur(12px)',
        borderBottom: scrolled ? '1px solid rgba(255,215,0,0.25)' : '1px solid transparent',
        transition: 'all 0.3s ease',
        padding: '0 24px',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
        {/* Logo */}
        <button
          onClick={() => handleNav('#hero')}
          style={{ background: 'none', border: 'none', cursor: 'none', display: 'flex', alignItems: 'center', gap: 10 }}
        >
          <span style={{ fontSize: 28 }}>🏴‍☠️</span>
          <span style={{ fontFamily: 'Bangers', fontSize: '1.5rem', color: '#FFD700', letterSpacing: 2 }}>
            ANISH <span style={{ color: '#CC0000' }}>K.</span>
          </span>
        </button>

        {/* Desktop Links */}
        <div className="hidden-mobile" style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
          {links.map(l => (
            <button
              key={l.href}
              onClick={() => handleNav(l.href)}
              className={`nav-link ${active === l.href ? 'active' : ''}`}
              style={{ background: 'none', border: 'none', cursor: 'none', padding: '4px 0' }}
            >
              {l.label}
            </button>
          ))}
        </div>

        {/* Mobile Hamburger */}
        <button
          className="mobile-menu-btn"
          onClick={() => setOpen(!open)}
          style={{
            display: 'none', background: 'none', border: 'none',
            cursor: 'none', flexDirection: 'column', gap: 5, padding: 8
          }}
          aria-label="Toggle menu"
        >
          {[0,1,2].map(i => (
            <span key={i} style={{
              display: 'block', width: 24, height: 2,
              background: '#FFD700',
              transition: 'all 0.3s',
              transform: open
                ? (i === 0 ? 'translateY(7px) rotate(45deg)' : i === 2 ? 'translateY(-7px) rotate(-45deg)' : 'scaleX(0)')
                : 'none'
            }} />
          ))}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          style={{
            background: 'rgba(15,24,41,0.98)',
            borderTop: '1px solid rgba(255,215,0,0.2)',
            padding: '16px 24px',
            display: 'flex', flexDirection: 'column', gap: 16
          }}
        >
          {links.map(l => (
            <button
              key={l.href}
              onClick={() => handleNav(l.href)}
              className="nav-link"
              style={{ background: 'none', border: 'none', cursor: 'none', textAlign: 'left', fontSize: '1.2rem' }}
            >
              {l.label}
            </button>
          ))}
        </motion.div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </motion.nav>
  );
}
