import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: '', email: '', message: '' });
  };

  const socials = [
    { icon: '🗺️', role: 'Navigator', label: 'GitHub', href: 'https://github.com/anish-0908' },
    { icon: '⚓', role: 'Shipwright', label: 'LinkedIn', href: 'https://www.linkedin.com/in/anish-padhiyar-516a36343?utm_source=share_via&utm_content=profile&utm_medium=member_android' },
    { icon: '🔭', role: 'Lookout', label: 'Instagram', href: 'https://www.instagram.com/only_anna_5?igsh=MWc1eGJxbXhnOGFtZg==' },
    { icon: '📧', role: 'Den Den Mushi', label: 'Email', href: 'mailto:anishpadhiyar3@gmail.com' },
  ];

  return (
    <section
      id="contact"
      style={{
        padding: '100px 24px',
        background: 'linear-gradient(180deg, #0f1829 0%, #1a2744 100%)',
        position: 'relative', overflow: 'hidden',
      }}
    >
      {/* Ocean bubbles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            left: `${5 + i * 8}%`,
            bottom: 0,
            width: 8 + (i % 4) * 6,
            height: 8 + (i % 4) * 6,
            borderRadius: '50%',
            border: '1px solid rgba(255,215,0,0.2)',
            background: 'rgba(255,215,0,0.04)',
            pointerEvents: 'none',
          }}
          animate={{ y: [0, -(200 + i * 30)], opacity: [0.4, 0] }}
          transition={{ repeat: Infinity, duration: 4 + i * 0.5, delay: i * 0.4, ease: 'easeIn' }}
        />
      ))}

      <div style={{ maxWidth: 900, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 64 }}>
          <p style={{ fontFamily: 'Bangers', color: '#FFD700', letterSpacing: 4, fontSize: '1rem' }}>
            💌 RECRUITMENT OFFICE — STRAW HAT CREW
          </p>
          <h2 style={{ fontFamily: 'Bangers', fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: '#FFF8E7', letterSpacing: 3, margin: 0 }}>
            Want to Join My Crew?
          </h2>
          <p style={{ fontFamily: 'Inter', color: '#FFF8E788', fontSize: '1.05rem', marginTop: 12, maxWidth: 500, margin: '12px auto 0' }}>
            Every Pirate King needs a <em>nakama</em>. Let's build something great together — drop a message in the bottle below.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'start' }}>
          {/* Resume Download — Wanted Poster Style */}
          <motion.div
            className="reveal"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bottle-form" style={{ padding: '48px 32px 40px', textAlign: 'center' }}>
              {/* Title */}
              <p style={{ fontFamily: 'Bangers', color: '#CC0000', letterSpacing: 4, fontSize: '0.85rem', marginBottom: 4 }}>
                📜 MARINE HEADQUARTERS — OFFICIAL DOCUMENT
              </p>
              <h3 style={{ fontFamily: 'Bangers', fontSize: '1.8rem', color: '#FFD700', letterSpacing: 2, margin: '0 0 28px' }}>
                Pirate's Log — Resume
              </h3>

              {/* Fake Wanted Poster mini-card */}
              <motion.div
                whileHover={{ rotate: [-1, 1, -0.5, 0], transition: { duration: 0.4 } }}
                style={{
                  display: 'inline-block',
                  background: 'linear-gradient(160deg, #2a1f0a 0%, #1a1205 100%)',
                  border: '2px solid #8B6914',
                  borderRadius: 8,
                  padding: '20px 28px',
                  marginBottom: 32,
                  boxShadow: '0 8px 32px rgba(0,0,0,0.6), inset 0 0 40px rgba(139,105,20,0.08)',
                  position: 'relative',
                  minWidth: 220,
                }}
              >
                {/* Corner ornaments */}
                {['top:8px;left:8px', 'top:8px;right:8px', 'bottom:8px;left:8px', 'bottom:8px;right:8px'].map((pos, i) => (
                  <div key={i} style={{
                    position: 'absolute',
                    ...Object.fromEntries(pos.split(';').map(p => p.split(':'))),
                    width: 10, height: 10,
                    border: '2px solid #8B6914',
                    borderRadius: 1,
                  }} />
                ))}

                <div style={{ fontFamily: 'Bangers', fontSize: '1rem', color: '#8B6914', letterSpacing: 6, marginBottom: 6 }}>RESUME</div>
                <div style={{ fontFamily: 'Bangers', fontSize: '2.2rem', color: '#FFF8E7', letterSpacing: 2, lineHeight: 1 }}>ANISH</div>
                <div style={{ fontFamily: 'Bangers', fontSize: '2.2rem', color: '#FFF8E7', letterSpacing: 2, lineHeight: 1, marginBottom: 8 }}>KUMAR</div>
                <div style={{ background: '#CC0000', fontFamily: 'Bangers', fontSize: '0.7rem', color: '#FFF8E7', letterSpacing: 3, padding: '3px 0', marginBottom: 10 }}>
                  FULL STACK DEVELOPER
                </div>
                <div style={{ fontFamily: 'Inter', fontSize: '0.68rem', color: '#8B6914', letterSpacing: 1 }}>
                  ── GRAND LINE EDITION ──
                </div>
                <div style={{ fontFamily: 'Bangers', fontSize: '1.1rem', color: '#FFD700', letterSpacing: 1, marginTop: 8 }}>
                  ₿5,000,000 WORTH
                </div>

                {/* Diagonal stamp */}
                <div style={{
                  position: 'absolute', top: 16, right: -4,
                  background: 'rgba(204,0,0,0.85)',
                  color: '#FFF8E7', fontFamily: 'Bangers', fontSize: '0.6rem',
                  letterSpacing: 2, padding: '2px 10px',
                  transform: 'rotate(12deg)',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.4)',
                }}>CERTIFIED</div>
              </motion.div>

              {/* Stats row */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: 28, marginBottom: 32 }}>
                {[
                  { label: 'YEARS', value: '3+' },
                  { label: 'PROJECTS', value: '10+' },
                  { label: 'ARCS', value: '∞' },
                ].map(stat => (
                  <div key={stat.label} style={{ textAlign: 'center' }}>
                    <div style={{ fontFamily: 'Bangers', fontSize: '1.6rem', color: '#FFD700', letterSpacing: 1 }}>{stat.value}</div>
                    <div style={{ fontFamily: 'Inter', fontSize: '0.6rem', color: '#FFF8E755', letterSpacing: 2 }}>{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Download button */}
              <motion.a
                href="/ANISH_RESUME.pdf"
                download="Anish_Kumar_Resume.pdf"
                whileHover={{ scale: 1.05, boxShadow: '0 8px 28px rgba(255,215,0,0.35)' }}
                whileTap={{ scale: 0.95 }}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 10,
                  background: 'linear-gradient(135deg, #CC0000, #8B0000)',
                  color: '#FFF8E7', fontFamily: 'Bangers', fontSize: '1.2rem',
                  letterSpacing: 2, padding: '14px 36px', borderRadius: 8,
                  border: '1px solid rgba(255,215,0,0.3)',
                  textDecoration: 'none', cursor: 'none',
                  boxShadow: '0 4px 16px rgba(204,0,0,0.4)',
                  width: '100%', justifyContent: 'center',
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Download My Bounty Sheet
              </motion.a>

              <p style={{ fontFamily: 'Inter', fontSize: '0.72rem', color: '#FFF8E744', marginTop: 14, letterSpacing: 0.5 }}>
                PDF · Updated 2025 · Grand Line Certified ✓
              </p>
            </div>
          </motion.div>


          {/* Right side — crew roles + info */}
          <motion.div
            className="reveal"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 style={{ fontFamily: 'Bangers', fontSize: '1.6rem', color: '#FFD700', letterSpacing: 2, marginBottom: 24 }}>
              🏴‍☠️ Find Me on the High Seas
            </h3>
            <p style={{ fontFamily: 'Inter', color: '#FFF8E7aa', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: 32 }}>
              Whether you need a navigator for your next web voyage, a shipwright for your codebase, or just want to talk tech over a sea king BBQ — I'm your crew.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {socials.map(s => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ x: 8, backgroundColor: 'rgba(255,215,0,0.08)' }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 16,
                    padding: '14px 20px', borderRadius: 10,
                    border: '1px solid rgba(255,215,0,0.2)',
                    background: 'rgba(255,255,255,0.02)',
                    textDecoration: 'none',
                    transition: 'background 0.2s',
                    cursor: 'none',
                  }}
                >
                  <span style={{ fontSize: 28 }}>{s.icon}</span>
                  <div>
                    <div style={{ fontFamily: 'Bangers', fontSize: '1rem', color: '#FFD700', letterSpacing: 1 }}>
                      {s.label}
                    </div>
                    <div style={{ fontFamily: 'Inter', fontSize: '0.78rem', color: '#FFF8E755', letterSpacing: 1 }}>
                      Role: {s.role}
                    </div>
                  </div>
                  <span style={{ marginLeft: 'auto', color: '#FFD70066', fontSize: '1.2rem' }}>→</span>
                </motion.a>
              ))}
            </div>

            {/* Availability badge */}
            <div style={{
              marginTop: 32, padding: '16px 20px',
              background: 'rgba(0,200,100,0.08)',
              border: '1px solid rgba(0,200,100,0.25)',
              borderRadius: 10, display: 'flex', alignItems: 'center', gap: 12,
            }}>
              <motion.div
                style={{ width: 10, height: 10, borderRadius: '50%', background: '#00C864' }}
                animate={{ scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
              />
              <div>
                <div style={{ fontFamily: 'Bangers', color: '#00C864', fontSize: '0.9rem', letterSpacing: 1 }}>
                  OPEN TO NEW ARCS
                </div>
                <div style={{ fontFamily: 'Inter', color: '#FFF8E766', fontSize: '0.78rem' }}>
                  Available for freelance & full-time opportunities
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #contact > div > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
