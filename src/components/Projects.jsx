import { motion } from 'framer-motion';
import { useState } from 'react';
import { Eye, ShieldCheck, Settings2 } from 'lucide-react';
import skyImg from '../assets/sky.png';
import water7Img from '../assets/water7.png';
import wanoImg from '../assets/wano.jpg';

const projects = [
  {
    id: 1,
    island: 'Skypiea',
    arc: 'AI Vision Arc',
    name: 'Img2Txt Vision AI',
    description: 'A full-stack AI-powered image captioning system using Python + React. Upload any image and get rich, contextual descriptions powered by deep learning models.',
    longDesc: 'Built with FastAPI backend, React frontend, and a fine-tuned vision-language model. Features real-time caption generation, multi-image batch processing, and a clean dashboard UI.',
    tech: ['React', 'FastAPI', 'Python', 'PyTorch', 'TailwindCSS'],
    colors: ['#4ECDC4', '#45B7D1'],
    Icon: Eye,
    featured: true,
    link: 'https://github.com/anish-0908/Image-To-text-generator-Mini-project-',
    bg: 'linear-gradient(135deg, #1a4a5a, #0f2a3a)',
    bgImage: skyImg,
  },


  {
    id: 2,
    island: 'Water 7',
    arc: 'Civic Tech Arc',
    name: 'SNP-POCSO Reporting System',
    description: 'A sensitive, legally-compliant reporting interface for child safety, built with React and full i18n support.',
    longDesc: 'Secure multi-step form with anonymization, legal disclosures, and accessibility compliance. Used by NGO field workers.',
    tech: ['React', 'Node.js', 'MongoDB', 'JWT', 'i18n'],
    colors: ['#7B68EE', '#4B0082'],
    Icon: ShieldCheck,
    featured: false,
    link: 'https://github.com/rishi-341/SNP',
    bg: 'linear-gradient(135deg, #1a1040, #0d0824)',
    bgImage: water7Img,
  },

  {
    id: 3,
    island: 'Wano',
    arc: 'Backend Arc',
    name: 'OpenEnv Platform',
    description: 'Docker-containerized environment platform for AI simulation tasks with inference APIs and automated graders.',
    longDesc: 'Full OpenEnv specification compliance. Three distinct tasks with custom graders, inference.py scripts, and Hugging Face Spaces integration.',
    tech: ['Docker', 'FastAPI', 'YAML', 'CI/CD', 'HuggingFace'],
    colors: ['#FF4500', '#8B0000'],
    Icon: Settings2,
    featured: false,
    link: 'https://github.com/anish-0908/personal_finance_env',
    bg: 'linear-gradient(135deg, #2a1000, #1a0800)',
    bgImage: wanoImg,
  },
];

function IslandCard({ project, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className={`island-card ${project.featured ? 'featured-island' : ''}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.1, type: 'spring', stiffness: 100 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      style={{
        gridColumn: project.featured ? 'span 2' : 'span 1',
        borderRadius: 16,
        overflow: 'hidden',
        position: 'relative',
        cursor: 'none',
        border: `1px solid ${project.colors[0]}44`,
        boxShadow: hovered ? `0 16px 48px ${project.colors[0]}33` : '0 4px 16px rgba(0,0,0,0.3)',
        transition: 'box-shadow 0.3s ease, transform 0.3s ease',
        transform: hovered ? 'translateY(-4px)' : 'none',
        minHeight: project.featured ? 340 : 280,
      }}
    >
      {/* Card background */}
      <div style={{
        position: 'absolute', inset: 0,
        background: project.bgImage
          ? `linear-gradient(135deg, rgba(10,30,50,0.75) 0%, rgba(10,30,50,0.55) 100%), url(${project.bgImage}) center/cover no-repeat`
          : project.bg,
      }} />

      {/* Icon + content */}
      <div style={{ position: 'relative', zIndex: 1, padding: '28px 28px 80px' }}>
        {/* Badges */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
          {project.featured && (
            <span style={{
              background: 'linear-gradient(90deg, #FFD700, #FF8C00)',
              color: '#1C1C1C', fontFamily: 'Bangers', fontSize: '0.75rem',
              letterSpacing: 2, padding: '3px 12px', borderRadius: 999,
            }}>
              ⭐ GRAND LINE ARC
            </span>
          )}
          <span style={{
            background: `${project.colors[0]}22`,
            border: `1px solid ${project.colors[0]}55`,
            color: project.colors[0], fontFamily: 'Bangers', fontSize: '0.72rem',
            letterSpacing: 2, padding: '3px 10px', borderRadius: 999,
          }}>
            {project.arc}
          </span>
        </div>

        <div style={{ marginBottom: 8 }}>
          <project.Icon size={project.featured ? 52 : 40} color={project.colors[0]} strokeWidth={1.5} />
        </div>

        <div style={{ fontFamily: 'Caveat', fontSize: '0.85rem', color: `${project.colors[0]}cc`, letterSpacing: 2, marginBottom: 4 }}>
          🏝️ ISLAND: {project.island.toUpperCase()}
        </div>
        <h3 style={{ fontFamily: 'Bangers', fontSize: project.featured ? '2rem' : '1.5rem', color: '#FFF8E7', letterSpacing: 2, margin: '0 0 10px' }}>
          {project.name}
        </h3>
        <p style={{ fontFamily: 'Inter', fontSize: '0.9rem', color: '#FFF8E7aa', lineHeight: 1.6, maxWidth: 500 }}>
          {project.description}
        </p>

        {/* Tech pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 16 }}>
          {project.tech.map(t => (
            <span key={t} className="pill" style={{
              background: `${project.colors[0]}18`,
              border: `1px solid ${project.colors[0]}44`,
              color: project.colors[0],
            }}>
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Hover overlay */}
      <div className="overlay" style={{
        position: 'absolute', inset: 0, zIndex: 2,
        background: `linear-gradient(135deg, ${project.colors[0]}ee, ${project.colors[1]}ee)`,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        padding: 32, textAlign: 'center',
      }}>
        <div style={{ marginBottom: 16 }}>
          <project.Icon size={48} color="#FFF8E7" strokeWidth={1.5} />
        </div>
        <h3 style={{ fontFamily: 'Bangers', fontSize: '1.8rem', color: '#FFF8E7', letterSpacing: 2, margin: '0 0 12px' }}>
          {project.name}
        </h3>
        <p style={{ fontFamily: 'Inter', fontSize: '0.9rem', color: '#FFF8E7dd', lineHeight: 1.7, maxWidth: 420, marginBottom: 24 }}>
          {project.longDesc}
        </p>
        <motion.a
          href={project.link}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          style={{
            background: '#1C1C1C', color: '#FFF8E7',
            fontFamily: 'Bangers', fontSize: '1.1rem', letterSpacing: 2,
            padding: '12px 28px', borderRadius: 8, textDecoration: 'none',
            border: '2px solid rgba(255,248,231,0.3)',
          }}
        >
          Explore Island →
        </motion.a>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      style={{
        padding: '100px 24px',
        background: 'linear-gradient(180deg, #1a2744, #0f1829)',
        position: 'relative', overflow: 'hidden',
      }}
    >
      {/* Decorative compass */}
      <div style={{
        position: 'absolute', right: -40, top: '10%',
        fontSize: 280, opacity: 0.03, pointerEvents: 'none',
        fontFamily: 'Bangers',
      }}>🧭</div>

      <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 72 }}>
          <p style={{ fontFamily: 'Bangers', color: '#CC0000', letterSpacing: 4, fontSize: '1rem', marginBottom: 8 }}>
            🗺️ SEA CHART — LOG POSE RECORDS
          </p>
          <h2 style={{ fontFamily: 'Bangers', fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: '#FFF8E7', letterSpacing: 3, margin: 0 }}>
            Islands I've Conquered
          </h2>
          <p style={{ fontFamily: 'Inter', color: '#FFF8E788', fontSize: '1.05rem', marginTop: 12 }}>
            Each project was a new arc. Here's my log.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 24,
        }}>
          {projects.map((p, i) => <IslandCard key={p.id} project={p} index={i} />)}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #projects > div > div:last-child { grid-template-columns: 1fr !important; }
          #projects .featured-island { grid-column: span 1 !important; }
        }
      `}</style>
    </section>
  );
}
