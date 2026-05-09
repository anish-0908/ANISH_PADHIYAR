import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [clicking, setClicking] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const move = (e) => setCursor({ x: e.clientX, y: e.clientY });
    const down = () => setClicking(true);
    const up   = () => setClicking(false);
    window.addEventListener('mousemove', move);
    window.addEventListener('mousedown', down);
    window.addEventListener('mouseup', up);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mousedown', down);
      window.removeEventListener('mouseup', up);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Reveal on scroll
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); }
      }),
      { threshold: 0.12 }
    );
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, [loading]);

  return (
    <>
      {/* Page Loader */}
      <AnimatePresence>
        {loading && (
          <motion.div
            className="page-loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="anchor-spin">⚓</div>
            <p style={{ fontFamily: 'Bangers', fontSize: '2rem', color: '#FFD700', letterSpacing: 3, marginTop: 16 }}>
              Setting Sail...
            </p>
            <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
              {[0,1,2].map(i => (
                <motion.div
                  key={i}
                  style={{ width: 10, height: 10, borderRadius: '50%', background: '#CC0000' }}
                  animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                  transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.2 }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Custom Cursor */}
      <div
        className={`custom-cursor ${clicking ? 'clicking' : ''}`}
        style={{ left: cursor.x, top: cursor.y }}
      >🎩</div>

      {/* Scroll Progress Bar */}
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
        title={`Bounty: ${Math.round(scrollProgress)}%`}
      />

      {!loading && (
        <>
          <Navbar />
          <main>
            <Hero />
            <div className="rope-divider" />
            <About />
            <div className="rope-divider" />
            <Skills />
            <div className="rope-divider" />
            <Projects />
            <div className="rope-divider" />
            <Experience />
            <div className="rope-divider" />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </>
  );
}
