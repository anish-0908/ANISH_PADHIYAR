import { motion } from 'framer-motion';
import anishImg from '../assets/ANISH.jpeg';

const AvatarPhoto = () => (
  <div style={{
    width: '100%', aspectRatio: '3/4',
    position: 'relative', overflow: 'hidden',
    borderRadius: 4,
  }}>
    {/* Actual photo */}
    <img
      src={anishImg}
      alt="Anish Kumar"
      style={{
        width: '100%', height: '100%',
        objectFit: 'cover',
        objectPosition: 'top center',
        display: 'block',
        filter: 'sepia(20%) contrast(1.05) brightness(0.95)',
      }}
    />
    {/* Aged vignette overlay */}
    <div style={{
      position: 'absolute', inset: 0,
      background: 'radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.45) 100%)',
      pointerEvents: 'none',
    }} />
    {/* Subtle sepia tint */}
    <div style={{
      position: 'absolute', inset: 0,
      background: 'rgba(139,105,20,0.08)',
      pointerEvents: 'none',
    }} />
  </div>
);

export default function About() {
  return (
    <section id="about" className="parchment" style={{ padding: '100px 24px', position: 'relative', overflow: 'hidden' }}>
      {/* Background texture */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 30px, rgba(139,105,20,0.05) 30px, rgba(139,105,20,0.05) 31px)`,
        pointerEvents: 'none'
      }} />

      <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Section header */}
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 64 }}>
          <p style={{ fontFamily: 'Bangers', color: '#CC0000', letterSpacing: 4, fontSize: '1rem' }}>
            📜 BOUNTY OFFICE — MARINE HEADQUARTERS
          </p>
          <h2 style={{ fontFamily: 'Bangers', fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: '#1C1C1C', letterSpacing: 3, margin: 0 }}>
            The Wanted Poster
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: 64, alignItems: 'start' }}>
          {/* Wanted Poster Card */}
          <motion.div
            className="reveal"
            whileHover={{ rotate: [0, -1, 1, 0], transition: { duration: 0.4 } }}
            style={{ width: 280 }}
          >
            <div className="wanted-poster" style={{ borderRadius: 4, padding: '20px 16px 24px', textAlign: 'center' }}>
              {/* WANTED header */}
              <div style={{
                fontFamily: 'Bangers', fontSize: '2.8rem', letterSpacing: 8,
                color: '#1C1C1C', lineHeight: 1, marginBottom: 4,
                textShadow: '2px 2px 0 rgba(0,0,0,0.15)'
              }}>
                WANTED
              </div>
              <div style={{
                fontFamily: 'Inter', fontSize: '0.65rem', letterSpacing: 4,
                color: '#8B6914', marginBottom: 12, fontWeight: 700
              }}>
                ── DEAD OR ALIVE ──
              </div>

              {/* Photo */}
              <div style={{
                border: '3px solid #8B6914',
                borderRadius: 4, overflow: 'hidden', marginBottom: 12,
                boxShadow: 'inset 0 0 20px rgba(0,0,0,0.3)',
              }}>
                <AvatarPhoto />
              </div>

              {/* Tagline */}
              <div style={{
                background: '#CC0000', color: '#FFF8E7',
                fontFamily: 'Bangers', fontSize: '1.1rem', letterSpacing: 3,
                padding: '6px 0', marginBottom: 12,
              }}>
                HIRED OR FREELANCE
              </div>

              {/* Name */}
              <div style={{ fontFamily: 'Bangers', fontSize: '1.6rem', color: '#1C1C1C', letterSpacing: 3, lineHeight: 1 }}>
                ANISH KUMAR
              </div>
              <div style={{ fontFamily: 'Inter', fontSize: '0.72rem', color: '#5C3D11', fontWeight: 600, marginBottom: 12, letterSpacing: 1 }}>
                FULL STACK DEVELOPER
              </div>

              {/* Bounty */}
              <div style={{
                borderTop: '2px solid #8B6914', paddingTop: 12,
                fontFamily: 'Inter', fontSize: '0.65rem', color: '#8B6914', fontWeight: 700, letterSpacing: 2
              }}>
                BOUNTY
              </div>
              <div style={{ fontFamily: 'Bangers', fontSize: '2rem', color: '#CC0000', letterSpacing: 2, lineHeight: 1.2 }}>
                ₿5,000,000
              </div>

              {/* Stamp */}
              <div style={{
                position: 'absolute', top: 16, right: 16,
                border: '3px solid rgba(204,0,0,0.5)', borderRadius: 4,
                padding: '2px 6px',
                fontFamily: 'Bangers', fontSize: '0.65rem', color: 'rgba(204,0,0,0.5)',
                transform: 'rotate(12deg)', letterSpacing: 1
              }}>
                GRAND LINE
              </div>
            </div>
          </motion.div>

          {/* Bio side */}
          <div className="reveal" style={{ paddingTop: 8 }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24,
              padding: '12px 20px',
              background: 'rgba(139,105,20,0.12)',
              borderLeft: '4px solid #CC0000',
              borderRadius: '0 8px 8px 0',
            }}>
              <span style={{ fontSize: 28 }}>📍</span>
              <div>
                <div style={{ fontFamily: 'Bangers', fontSize: '1rem', color: '#CC0000', letterSpacing: 2 }}>CURRENT LOCATION</div>
                <div style={{ fontFamily: 'Inter', fontSize: '0.9rem', color: '#1C1C1C', fontWeight: 600 }}>India • Gujarat • Sailing the Digital Grand Line</div>
              </div>
            </div>

            <blockquote style={{
              fontFamily: 'Caveat', fontSize: '1.5rem', color: '#5C3D11',
              borderLeft: '4px solid #FFD700', paddingLeft: 20, marginBottom: 28,
              lineHeight: 1.5, fontStyle: 'italic',
            }}>
              "I don't need to be the smartest in the room. I just need the right crew and a clear destination."
            </blockquote>

            <p style={{ fontFamily: 'Inter', fontSize: '1.05rem', color: '#2C2C2C', lineHeight: 1.85, marginBottom: 24 }}>
              I'm a passionate <strong>Full Stack Developer</strong> and creative problem-solver who loves building
              things that matter. With 3+ years sailing the tech seas — from frontend shores to backend depths —
              I've shipped production apps, led dev crews, and faced every sea king the industry throws at me.
            </p>
            <p style={{ fontFamily: 'Inter', fontSize: '1.05rem', color: '#2C2C2C', lineHeight: 1.85, marginBottom: 32 }}>
              My dream? Build digital experiences so good they become legend. Like the Straw Hats — I move fast,
              laugh loud, and never abandon a nakama mid-arc. Let's conquer the Grand Line together.
            </p>

            {/* Trait badges */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              {[
                { icon: '⚡', label: 'Fast Learner' },
                { icon: '🎯', label: 'Detail-Oriented' },
                { icon: '🤝', label: 'Team Player' },
                { icon: '🔥', label: 'Problem Solver' },
                { icon: '🌊', label: 'Adaptable' },
                { icon: '🏴‍☠️', label: 'Never Gives Up' },
              ].map(t => (
                <div key={t.label} style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  padding: '8px 16px', borderRadius: 999,
                  background: 'rgba(26,39,68,0.12)',
                  border: '1px solid rgba(139,105,20,0.35)',
                  fontFamily: 'Inter', fontSize: '0.85rem', color: '#1C1C1C', fontWeight: 600,
                }}>
                  <span>{t.icon}</span> {t.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #about > div > div:last-child { grid-template-columns: 1fr !important; }
          #about > div > div:last-child > div:first-child { width: 100% !important; max-width: 300px; margin: 0 auto; }
        }
      `}</style>
    </section>
  );
}
