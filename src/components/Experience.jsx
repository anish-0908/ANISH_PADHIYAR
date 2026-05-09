import { motion } from 'framer-motion';

const entries = [
  {
    dates: 'Jan 2026 – Present',
    role: 'Full Stack Developer',
    company: 'Freelance & Open Source',
    desc: 'Sailing solo — building AI-powered apps, finance simulations, and reporting platforms.',
    arc: 'New World Era',
    arcColor: '#FFD700',
    icon: '⭐',
  },
  {
    dates: 'Jun 2025 – Dec 2026',
    role: 'React Developer',
    company: 'Digital Studio — India',
    desc: 'Led frontend development for SaaS dashboards and mentored 2 junior devs through their first arc.',
    arc: 'Marineford Arc',
    arcColor: '#CC0000',
    icon: '⚔️',
  },
  {
    dates: 'Aug 2024 – May 2025',
    role: 'Junior Web Developer',
    company: 'StartupIsland Co.',
    desc: 'My first real crew! Worked on e-commerce platforms, REST APIs, and learned the ropes of production deployments. Survived the East Blue unscathed.',
    arc: 'Alabasta Arc',
    arcColor: '#C9A800',
    icon: '🗺️',
  },
  {
    dates: '2013 – 2024',
    role: 'Computer Science Student',
    company: 'University of Technology',
    desc: 'Where the dream began. Built my first web server, discovered React, cried over algorithms, and wrote my first API at 5 AM like a true pirate.',
    arc: 'East Blue Era',
    arcColor: '#45B7D1',
    icon: '🌊',
  },
];

const CompassRose = ({ color = '#FFD700' }) => (
  <svg viewBox="0 0 40 40" fill="none" width="40" height="40">
    <circle cx="20" cy="20" r="18" stroke={color} strokeWidth="1.5" fill="rgba(255,215,0,0.05)" />
    <polygon points="20,4 23,18 20,16 17,18" fill={color} />
    <polygon points="20,36 23,22 20,24 17,22" fill={color} opacity="0.6" />
    <polygon points="4,20 18,17 16,20 18,23" fill={color} opacity="0.6" />
    <polygon points="36,20 22,17 24,20 22,23" fill={color} opacity="0.6" />
    <circle cx="20" cy="20" r="3" fill={color} />
    <text x="20" y="3" textAnchor="middle" fontSize="5" fill={color} fontWeight="bold">N</text>
  </svg>
);

export default function Experience() {
  return (
    <section
      id="experience"
      className="parchment"
      style={{ padding: '100px 24px', position: 'relative', overflow: 'hidden' }}
    >
      {/* Parchment lines */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 36px, rgba(139,105,20,0.08) 36px, rgba(139,105,20,0.08) 37px)`,
        pointerEvents: 'none'
      }} />

      {/* Decorative corner */}
      <div style={{
        position: 'absolute', top: 20, right: 20, opacity: 0.12,
        fontFamily: 'Bangers', fontSize: 200, color: '#8B6914', lineHeight: 1,
        pointerEvents: 'none',
      }}>⚓</div>

      <div style={{ maxWidth: 800, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 72 }}>
          <p style={{ fontFamily: 'Bangers', color: '#CC0000', letterSpacing: 4, fontSize: '1rem' }}>
            📖 CAPTAIN'S LOG — VOYAGE DIARY
          </p>
          <h2 style={{ fontFamily: 'Bangers', fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: '#1C1C1C', letterSpacing: 3, margin: 0 }}>
            The Journey Log
          </h2>
          <p style={{ fontFamily: 'Caveat', color: '#5C3D11', fontSize: '1.2rem', marginTop: 8 }}>
            Every great pirate keeps a record of their conquests...
          </p>
        </div>

        {/* Timeline */}
        <div style={{ position: 'relative', paddingLeft: 72 }}>
          {/* Dashed vertical line */}
          <div className="timeline-line" />

          {entries.map((entry, i) => (
            <motion.div
              key={i}
              className="reveal"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.15, type: 'spring', stiffness: 80 }}
              style={{ position: 'relative', marginBottom: i < entries.length - 1 ? 56 : 0 }}
            >
              {/* Compass bullet */}
              <div style={{
                position: 'absolute', left: -56, top: 0,
                width: 40, height: 40,
              }}>
                <CompassRose color={entry.arcColor} />
              </div>

              {/* Content card */}
              <div style={{
                background: 'rgba(255,255,255,0.6)',
                border: '1px solid rgba(139,105,20,0.3)',
                borderLeft: `4px solid ${entry.arcColor}`,
                borderRadius: '0 12px 12px 0',
                padding: '20px 24px',
                boxShadow: '2px 4px 12px rgba(0,0,0,0.08)',
                backdropFilter: 'blur(4px)',
              }}>
                {/* Date + Arc badge */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8, flexWrap: 'wrap' }}>
                  <span style={{
                    fontFamily: 'Caveat', fontSize: '1rem', color: '#8B6914',
                    fontStyle: 'italic', fontWeight: 600,
                  }}>
                    📅 {entry.dates}
                  </span>
                  <span style={{
                    background: `${entry.arcColor}22`,
                    border: `1px solid ${entry.arcColor}66`,
                    color: entry.arcColor,
                    fontFamily: 'Bangers', fontSize: '0.7rem', letterSpacing: 2,
                    padding: '2px 10px', borderRadius: 999,
                  }}>
                    {entry.icon} {entry.arc}
                  </span>
                </div>

                <h3 style={{ fontFamily: 'Bangers', fontSize: '1.4rem', color: '#1C1C1C', letterSpacing: 1, margin: '0 0 2px', lineHeight: 1.1 }}>
                  {entry.role}
                </h3>
                <p style={{ fontFamily: 'Inter', fontSize: '0.85rem', color: '#8B6914', fontWeight: 600, margin: '0 0 10px' }}>
                  🏢 {entry.company}
                </p>
                <p style={{ fontFamily: 'Inter', fontSize: '0.92rem', color: '#2C2C2C', lineHeight: 1.7, margin: 0 }}>
                  {entry.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
