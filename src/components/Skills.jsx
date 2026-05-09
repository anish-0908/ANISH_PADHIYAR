import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import gumgumImg from '../assets/gumgum.png';
import darkdarkImg from '../assets/darkdark.png';
import glintglintImg from '../assets/glintglint.png';
import dynadynaImg from '../assets/dynadyna.png';
import flowerflowerImg from '../assets/flowerflower.png';
import hakiImg from '../assets/haki.png';

const fruits = [
  {
    icon: '🍊',
    name: 'Gum-Gum Frontend Mastery',
    type: 'Paramecia',
    power: 'Rubber Body — Stretches across any framework',
    skills: ['React', 'Next.js', 'TypeScript', 'CSS/Tailwind', 'Vite'],
    level: 92,
    color: '#FF6B35',
    glow: 'rgba(255,107,53,0.4)',
    bgImage: gumgumImg,
  },
  {
    icon: '🌑',
    name: 'Dark-Dark Backend Arts',
    type: 'Logia',
    power: 'Darkness — Absorbs any server-side challenge',
    skills: ['Blockchain', 'Node.js', 'python', 'AI/ML Bsics', 'FastAPI', 'REST APIs', 'Firebase'],
    level: 88,
    color: '#6C3FB5',
    glow: 'rgba(108,63,181,0.4)',
    bgImage: darkdarkImg,
  },
  {
    icon: '🌸',
    name: 'Flower-Flower Design Bloom',
    type: 'Paramecia',
    power: 'Blooms beautiful UX from any surface',
    skills: ['Figma', 'UI/UX', 'Prototyping', 'System Design'],
    level: 80,
    color: '#FF69B4',
    glow: 'rgba(255,105,180,0.4)',
    bgImage: flowerflowerImg,
  },
  {
    icon: '✨',
    name: 'Glint-Glint Cloud Control',
    type: 'Logia',
    power: 'Light Speed — Deploys anywhere instantly',
    skills: ['AWS', 'Docker', 'CI/CD', 'Linux'],
    level: 75,
    color: '#00CED1',
    glow: 'rgba(0,206,209,0.4)',
    bgImage: glintglintImg,
  },
  {
    icon: '💎',
    name: 'Dyna-Dyna Data Mastery',
    type: 'Paramecia',
    power: 'Explosive knowledge of data architecture',
    skills: ['PostgreSQL', 'MongoDB', 'Firebase', 'SQL'],
    level: 85,
    color: '#FFD700',
    glow: 'rgba(255,215,0,0.4)',
    bgImage: dynadynaImg,
  },
  {
    icon: '⚡',
    name: 'Haki of the Codesmith',
    type: 'Haki',
    power: "Conqueror's Will — Leads projects with vision",
    skills: ['Git', 'Agile/Scrum', 'Code Review', 'Mentoring', 'Architecture'],
    level: 82,
    color: '#CC0000',
    glow: 'rgba(204,0,0,0.4)',
    bgImage: hakiImg,
  },
];

function HPBar({ level, color }) {
  const ref = useRef(null);
  useEffect(() => {
    if (ref.current) {
      ref.current.style.setProperty('--target-width', `${level}%`);
    }
  }, [level]);

  return (
    <div style={{ marginTop: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
        <span style={{ fontFamily: 'Inter', fontSize: '0.7rem', color: '#FFD700aa', letterSpacing: 1 }}>POWER LEVEL</span>
        <span style={{ fontFamily: 'Bangers', fontSize: '0.9rem', color: color, letterSpacing: 1 }}>{level}/100</span>
      </div>
      <div className="hp-bar-track">
        <div
          ref={ref}
          className="hp-bar-fill"
          style={{ background: `linear-gradient(90deg, ${color}88, ${color})`, boxShadow: `0 0 8px ${color}88` }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      style={{
        padding: '100px 24px',
        background: 'linear-gradient(180deg, #0f1829 0%, #1a2744 100%)',
        position: 'relative', overflow: 'hidden',
      }}
    >
      {/* Background grid lines */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `linear-gradient(rgba(255,215,0,0.03) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(255,215,0,0.03) 1px, transparent 1px)`,
        backgroundSize: '60px 60px',
        pointerEvents: 'none'
      }} />

      <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 72 }}>
          <p style={{ fontFamily: 'Bangers', color: '#FFD700', letterSpacing: 4, fontSize: '1rem', marginBottom: 8 }}>
            ⚔️ DEVIL FRUIT ENCYCLOPEDIA — GRAND LINE EDITION
          </p>
          <h2 style={{ fontFamily: 'Bangers', fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: '#FFF8E7', letterSpacing: 3, margin: 0 }}>
            My Devil Fruit Powers
          </h2>
          <p style={{ fontFamily: 'Inter', color: '#FFF8E788', fontSize: '1.05rem', marginTop: 12 }}>
            Abilities I've awakened on the Grand Line
          </p>
        </div>

        {/* Cards grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 28,
        }}>
          {fruits.map((fruit, i) => (
            <motion.div
              key={fruit.name}
              className="fruit-card reveal"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.1, type: 'spring', stiffness: 120 }}
              style={{
                background: fruit.bgImage
                  ? `linear-gradient(135deg, rgba(15,24,41,0.82) 0%, rgba(255,107,53,0.18) 100%), url(${fruit.bgImage}) center/cover no-repeat`
                  : 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)',
                border: `1px solid ${fruit.color}44`,
                borderRadius: 16,
                padding: '28px 24px',
                position: 'relative',
                overflow: 'hidden',
                backdropFilter: 'blur(8px)',
              }}
            >
              {/* Glow top */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: 3,
                background: `linear-gradient(90deg, transparent, ${fruit.color}, transparent)`,
              }} />

              {/* Fruit icon */}
              <div style={{ fontSize: 52, marginBottom: 12, filter: `drop-shadow(0 0 12px ${fruit.glow})` }}>
                {fruit.icon}
              </div>

              {/* Type badge */}
              <span style={{
                background: `${fruit.color}22`,
                border: `1px solid ${fruit.color}66`,
                color: fruit.color,
                fontFamily: 'Bangers', fontSize: '0.7rem', letterSpacing: 2,
                padding: '2px 8px', borderRadius: 999, marginBottom: 8, display: 'inline-block',
              }}>
                {fruit.type}
              </span>

              <h3 style={{ fontFamily: 'Bangers', fontSize: '1.25rem', color: '#FFF8E7', letterSpacing: 1, margin: '8px 0 6px', lineHeight: 1.2 }}>
                {fruit.name}
              </h3>

              <p style={{ fontFamily: 'Inter', fontSize: '0.8rem', color: '#FFF8E766', fontStyle: 'italic', marginBottom: 14, lineHeight: 1.5 }}>
                "{fruit.power}"
              </p>

              {/* Skills pills */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 4 }}>
                {fruit.skills.map(s => (
                  <span key={s} className="pill" style={{
                    background: `${fruit.color}18`,
                    border: `1px solid ${fruit.color}44`,
                    color: '#FFF8E7cc',
                  }}>
                    {s}
                  </span>
                ))}
              </div>

              <HPBar level={fruit.level} color={fruit.color} />
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #skills > div > div:last-child { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 600px) {
          #skills > div > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
