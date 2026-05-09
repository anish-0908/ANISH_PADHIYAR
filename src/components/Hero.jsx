import { motion } from 'framer-motion';
import luffyImg from '../assets/luffy.png';



const JollyRogerWatermark = () => (
  <svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg"
    style={{ position: 'absolute', right: '5%', top: '50%', transform: 'translateY(-50%)', width: 320, opacity: 0.06, pointerEvents: 'none' }}>
    {/* Skull */}
    <ellipse cx="150" cy="115" rx="75" ry="70" fill="white" />
    <ellipse cx="150" cy="135" rx="52" ry="30" fill="white" />
    {/* Eye sockets */}
    <ellipse cx="120" cy="105" rx="22" ry="22" fill="#1a2744" />
    <ellipse cx="180" cy="105" rx="22" ry="22" fill="#1a2744" />
    {/* Nose */}
    <path d="M142 128 L150 140 L158 128 Z" fill="#1a2744" />
    {/* Teeth */}
    {[0, 1, 2, 3, 4].map(i => (
      <rect key={i} x={110 + i * 18} y="152" width="12" height="18" rx="2" fill="#1a2744" />
    ))}
    {/* Straw hat on skull */}
    <ellipse cx="150" cy="52" rx="90" ry="14" fill="#FFD700" opacity="0.9" />
    <ellipse cx="150" cy="40" rx="58" ry="26" fill="#FFD700" opacity="0.9" />
    <rect x="92" y="48" width="116" height="8" fill="#CC0000" opacity="0.9" />
    {/* Crossbones */}
    <line x1="40" y1="220" x2="260" y2="280" stroke="white" strokeWidth="20" strokeLinecap="round" />
    <line x1="260" y1="220" x2="40" y2="280" stroke="white" strokeWidth="20" strokeLinecap="round" />
    {/* Bone ends */}
    {[[40, 220], [260, 220], [40, 280], [260, 280]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="18" fill="white" />
    ))}
  </svg>
);

const ThousandSunny = () => (
  <motion.div
    animate={{ y: [0, -18, 0], rotate: [-2, 2, -2] }}
    transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
    style={{ position: 'absolute', bottom: 120, right: '8%', opacity: 0.35 }}
  >
    <svg viewBox="0 0 120 80" fill="none" width="120">
      {/* Hull */}
      <path d="M10 50 Q60 70 110 50 L105 65 Q60 80 15 65 Z" fill="#8B6914" />
      {/* Main mast */}
      <line x1="60" y1="15" x2="60" y2="52" stroke="#5C3D11" strokeWidth="4" />
      {/* Sail */}
      <path d="M62 18 Q85 30 80 50 L62 50 Z" fill="#FFF8E7" opacity="0.8" />
      {/* Sunny face on hull */}
      <circle cx="45" cy="56" r="10" fill="#FFD700" opacity="0.8" />
      <circle cx="42" cy="54" r="1.5" fill="#1a2744" />
      <circle cx="48" cy="54" r="1.5" fill="#1a2744" />
      <path d="M41 58 Q45 62 49 58" stroke="#1a2744" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Crow's nest */}
      <rect x="54" y="10" width="12" height="8" rx="1" fill="#5C3D11" />
      {/* Flag */}
      <path d="M60 8 L78 4 L70 10 L60 10 Z" fill="#CC0000" />
    </svg>
  </motion.div>
);

const OceanWave = () => (
  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 100, overflow: 'hidden' }}>
    <svg viewBox="0 0 1440 100" preserveAspectRatio="none" style={{ width: '100%', height: '100%' }}>
      <motion.path
        d="M0,50 C180,10 360,90 540,50 C720,10 900,90 1080,50 C1260,10 1380,70 1440,50 L1440,100 L0,100 Z"
        fill="rgba(26,39,68,0.8)"
        animate={{
          d: [
            "M0,50 C180,10 360,90 540,50 C720,10 900,90 1080,50 C1260,10 1380,70 1440,50 L1440,100 L0,100 Z",
            "M0,60 C180,90 360,20 540,60 C720,90 900,20 1080,60 C1260,90 1380,40 1440,60 L1440,100 L0,100 Z",
            "M0,50 C180,10 360,90 540,50 C720,10 900,90 1080,50 C1260,10 1380,70 1440,50 L1440,100 L0,100 Z",
          ]
        }}
        transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
      />
      <motion.path
        d="M0,70 C240,40 480,100 720,70 C960,40 1200,100 1440,70 L1440,100 L0,100 Z"
        fill="rgba(15,24,41,0.9)"
        animate={{
          d: [
            "M0,70 C240,40 480,100 720,70 C960,40 1200,100 1440,70 L1440,100 L0,100 Z",
            "M0,60 C240,90 480,30 720,60 C960,90 1200,30 1440,60 L1440,100 L0,100 Z",
            "M0,70 C240,40 480,100 720,70 C960,40 1200,100 1440,70 L1440,100 L0,100 Z",
          ]
        }}
        transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut', delay: 0.5 }}
      />
    </svg>
  </div>
);

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f1829 0%, #1a2744 50%, #0d1f3c 100%)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        paddingTop: 64,
      }}
    >
      {/* Stars background */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        {Array.from({ length: 60 }).map((_, i) => (
          <motion.div
            key={i}
            style={{
              position: 'absolute',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 70}%`,
              width: Math.random() * 3 + 1,
              height: Math.random() * 3 + 1,
              borderRadius: '50%',
              background: '#FFD700',
            }}
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{ repeat: Infinity, duration: Math.random() * 3 + 2, delay: Math.random() * 3 }}
          />
        ))}
      </div>

      <JollyRogerWatermark />
      <ThousandSunny />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '24px 24px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'center', position: 'relative', zIndex: 2, width: '100%' }}>
        {/* Left — Text */}
        <div>
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <p style={{ fontFamily: 'Bangers', fontSize: '1.1rem', color: '#FFD700', letterSpacing: 4, marginBottom: 8 }}>
              ⚓ WELCOME TO THE GRAND LINE ⚓
            </p>
            <h1 style={{ fontFamily: 'Bangers', fontSize: 'clamp(3rem, 7vw, 5.5rem)', lineHeight: 1.05, color: '#FFF8E7', margin: 0, letterSpacing: 2 }}>
              I'm{' '}
              <span className="shimmer-text">ANISH </span>
              <br />
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              style={{ fontFamily: 'Bangers', fontSize: 'clamp(1.4rem, 3vw, 2rem)', color: '#CC0000', letterSpacing: 2, margin: '12px 0 20px' }}
            >
              & I'm gonna be King of the Web! 🌐
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.7 }}
              style={{ fontFamily: 'Inter', fontSize: '1.1rem', color: '#FFF8E7cc', lineHeight: 1.7, maxWidth: 480, marginBottom: 36 }}
            >
              Like Luffy, I never give up. I build things with heart,
              grit, and a crew I trust. Every bug is a sea king. Every
              deadline is a new island to conquer.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.6 }}
              style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}
            >
              <motion.a
                href="#projects"
                onClick={e => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }); }}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
                style={{
                  background: '#CC0000',
                  color: '#FFF8E7',
                  fontFamily: 'Bangers',
                  fontSize: '1.25rem',
                  letterSpacing: 2,
                  padding: '14px 32px',
                  borderRadius: 8,
                  border: 'none',
                  cursor: 'none',
                  textDecoration: 'none',
                  boxShadow: '0 4px 20px rgba(204,0,0,0.45)',
                  display: 'inline-block',
                }}
              >
                Set Sail → See My Work
              </motion.a>
              <motion.a
                href="#about"
                onClick={e => { e.preventDefault(); document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' }); }}
                whileHover={{ scale: 1.06, background: 'rgba(255,215,0,0.1)' }}
                whileTap={{ scale: 0.96 }}
                style={{
                  background: 'transparent',
                  color: '#FFD700',
                  fontFamily: 'Bangers',
                  fontSize: '1.25rem',
                  letterSpacing: 2,
                  padding: '12px 28px',
                  borderRadius: 8,
                  border: '2px solid #FFD700',
                  cursor: 'none',
                  textDecoration: 'none',
                  display: 'inline-block',
                }}
              >
                Meet the Captain 🏴‍☠️
              </motion.a>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4 }}
              style={{ display: 'flex', gap: 32, marginTop: 48 }}
            >
              {[
                { val: '3+', label: 'Years at Sea' },
                { val: '10+', label: 'Islands Conquered' },
                { val: '∞', label: 'Bounty Growing' },
              ].map(s => (
                <div key={s.label}>
                  <div style={{ fontFamily: 'Bangers', fontSize: '2rem', color: '#FFD700', letterSpacing: 1 }}>{s.val}</div>
                  <div style={{ fontFamily: 'Inter', fontSize: '0.8rem', color: '#FFF8E766', letterSpacing: 1 }}>{s.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Right — Luffy Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.5, type: 'spring', stiffness: 100 }}
          style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative' }}
        >
          {/* Radial glow behind image */}
          <div style={{
            position: 'absolute', width: '110%', height: '110%', borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(204,0,0,0.25) 0%, transparent 70%)',
            pointerEvents: 'none', zIndex: 0,
          }} />
          <motion.img
            src={luffyImg}
            alt="Monkey D. Luffy"
            animate={{ y: [0, -14, 0] }}
            transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
            style={{
              width: '100%',
              maxWidth: 420,
              objectFit: 'contain',
              filter: 'drop-shadow(0 8px 40px rgba(204,0,0,0.55))',
              position: 'relative', zIndex: 1,
            }}
          />
        </motion.div>
      </div>

      <OceanWave />

      <style>{`
        @media (max-width: 768px) {
          #hero > div > div { grid-template-columns: 1fr !important; }
          #hero > div > div > div:last-child { display: none !important; }
        }
      `}</style>
    </section>
  );
}
