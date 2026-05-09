import { motion } from 'framer-motion';

const CompassRoseLarge = () => (
  <svg viewBox="0 0 120 120" fill="none" width="120" height="120" style={{ opacity: 0.6 }}>
    <circle cx="60" cy="60" r="55" stroke="#FFD700" strokeWidth="1" fill="none"/>
    <circle cx="60" cy="60" r="40" stroke="#FFD700" strokeWidth="0.5" fill="none" strokeDasharray="4 4"/>
    <circle cx="60" cy="60" r="6" fill="#FFD700"/>
    {/* N S E W */}
    <polygon points="60,8 65,50 60,45 55,50" fill="#FFD700"/>
    <polygon points="60,112 65,70 60,75 55,70" fill="#FFD700" opacity="0.6"/>
    <polygon points="8,60 50,55 45,60 50,65" fill="#FFD700" opacity="0.6"/>
    <polygon points="112,60 70,55 75,60 70,65" fill="#FFD700" opacity="0.6"/>
    {/* Diagonals */}
    {[45,135,225,315].map((deg, i) => (
      <polygon
        key={i}
        points="60,20 63,52 60,50 57,52"
        fill="#C9A800"
        opacity="0.5"
        transform={`rotate(${deg}, 60, 60)`}
      />
    ))}
    {/* Labels */}
    <text x="60" y="6" textAnchor="middle" fontSize="10" fill="#FFD700" fontWeight="bold" fontFamily="Bangers">N</text>
    <text x="60" y="118" textAnchor="middle" fontSize="10" fill="#FFD700aa" fontFamily="Bangers">S</text>
    <text x="6" y="64" textAnchor="middle" fontSize="10" fill="#FFD700aa" fontFamily="Bangers">W</text>
    <text x="114" y="64" textAnchor="middle" fontSize="10" fill="#FFD700aa" fontFamily="Bangers">E</text>
  </svg>
);

const StrawHatJollyRoger = () => (
  <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" width="120" height="120">
    {/* Hat brim */}
    <ellipse cx="100" cy="88" rx="72" ry="13" fill="#FFD700"/>
    {/* Hat crown */}
    <ellipse cx="100" cy="68" rx="50" ry="26" fill="#FFD700"/>
    {/* Hat band */}
    <rect x="50" y="84" width="100" height="8" fill="#CC0000"/>
    {/* Skull face */}
    <ellipse cx="100" cy="120" rx="36" ry="30" fill="#FFF8E7"/>
    <ellipse cx="100" cy="130" rx="26" ry="14" fill="#FFF8E7"/>
    <ellipse cx="84" cy="114" rx="11" ry="11" fill="#1a2744"/>
    <ellipse cx="116" cy="114" rx="11" ry="11" fill="#1a2744"/>
    <path d="M88 132 L94 140 L100 132 L106 140 L112 132" stroke="#1a2744" strokeWidth="2" fill="none"/>
    {/* Crossbones */}
    <line x1="28" y1="155" x2="172" y2="185" stroke="#FFF8E7" strokeWidth="12" strokeLinecap="round"/>
    <line x1="172" y1="155" x2="28" y2="185" stroke="#FFF8E7" strokeWidth="12" strokeLinecap="round"/>
    {[[28,155],[172,155],[28,185],[172,185]].map(([x,y],i) => (
      <circle key={i} cx={x} cy={y} r="10" fill="#FFF8E7"/>
    ))}
  </svg>
);

const FooterWave = () => (
  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 60, overflow: 'hidden' }}>
    <svg viewBox="0 0 1440 60" preserveAspectRatio="none" style={{ width: '100%', height: '100%' }}>
      <motion.path
        d="M0,30 C360,5 720,55 1080,30 C1260,18 1380,40 1440,30 L1440,60 L0,60 Z"
        fill="rgba(255,215,0,0.06)"
        animate={{ d: [
          "M0,30 C360,5 720,55 1080,30 C1260,18 1380,40 1440,30 L1440,60 L0,60 Z",
          "M0,40 C360,60 720,10 1080,40 C1260,55 1380,20 1440,40 L1440,60 L0,60 Z",
          "M0,30 C360,5 720,55 1080,30 C1260,18 1380,40 1440,30 L1440,60 L0,60 Z",
        ]}}
        transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
      />
    </svg>
  </div>
);

export default function Footer() {
  return (
    <footer style={{
      background: 'linear-gradient(180deg, #1a2744, #0a1020)',
      position: 'relative', overflow: 'hidden',
      padding: '80px 24px 40px',
    }}>
      {/* Star field */}
      {Array.from({ length: 30 }).map((_, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 80}%`,
            width: Math.random() * 2 + 1,
            height: Math.random() * 2 + 1,
            borderRadius: '50%',
            background: '#FFD700',
            pointerEvents: 'none',
          }}
          animate={{ opacity: [0.1, 0.8, 0.1] }}
          transition={{ repeat: Infinity, duration: Math.random() * 4 + 2, delay: Math.random() * 4 }}
        />
      ))}

      <div style={{ maxWidth: 1000, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Top row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 60, flexWrap: 'wrap', gap: 40 }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <StrawHatJollyRoger />
              <div>
                <div style={{ fontFamily: 'Bangers', fontSize: '2rem', color: '#FFD700', letterSpacing: 3, lineHeight: 1 }}>
                  ANISH KUMAR
                </div>
                <div style={{ fontFamily: 'Bangers', fontSize: '0.9rem', color: '#CC0000', letterSpacing: 2 }}>
                  PIRATE KING OF THE WEB
                </div>
              </div>
            </div>
            <p style={{ fontFamily: 'Caveat', fontSize: '1.2rem', color: '#FFF8E7aa', fontStyle: 'italic', maxWidth: 300, lineHeight: 1.5 }}>
              "The sea is vast. The adventure never ends."
            </p>
          </div>

          {/* Nav links */}
          <div>
            <div style={{ fontFamily: 'Bangers', color: '#FFD700', fontSize: '0.9rem', letterSpacing: 3, marginBottom: 16 }}>
              CHART COURSE
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                ['#hero', 'Foosha Village'],
                ['#about', 'Wanted Poster'],
                ['#skills', 'Devil Fruits'],
                ['#projects', 'Grand Line'],
                ['#contact', 'Join the Crew'],
              ].map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  onClick={e => { e.preventDefault(); document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' }); }}
                  style={{ fontFamily: 'Inter', fontSize: '0.9rem', color: '#FFF8E7aa', textDecoration: 'none', cursor: 'none', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.target.style.color = '#FFD700'}
                  onMouseLeave={e => e.target.style.color = '#FFF8E7aa'}
                >
                  → {label}
                </a>
              ))}
            </div>
          </div>

          {/* Compass */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ fontFamily: 'Bangers', color: '#FFD700', fontSize: '0.9rem', letterSpacing: 3, marginBottom: 12 }}>
              LOG POSE
            </div>
            <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}>
              <CompassRoseLarge />
            </motion.div>
          </div>
        </div>

        {/* Divider */}
        <div className="rope-divider" style={{ marginBottom: 28 }} />

        {/* Bottom row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <p style={{ fontFamily: 'Inter', fontSize: '0.82rem', color: '#FFF8E744', margin: 0 }}>
            © 2026 Anish Kumar — Pirate Portfolio, all rights reserved to the Grand Line.
          </p>
          <p style={{ fontFamily: 'Caveat', fontSize: '1rem', color: '#FFD70066', margin: 0 }}>
            ⚡ Built with React, Framer Motion & pure pirate spirit
          </p>
        </div>
      </div>

      <FooterWave />
    </footer>
  );
}
