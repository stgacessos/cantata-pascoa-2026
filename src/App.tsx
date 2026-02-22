import { useState, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { acts } from './data/roteiro';
import Hero from './components/Hero';
import ActNav from './components/ActNav';
import SceneList from './components/SceneList';
import CharactersPanel from './components/CharactersPanel';
import TechnicalSection from './components/TechnicalSection';
import './App.css';

function App() {
  const [started, setStarted] = useState(false);
  const [activeAct, setActiveAct] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);

  const handleStart = () => {
    setStarted(true);
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  };

  const handleActChange = (index: number) => {
    setActiveAct(index);
    contentRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div style={{ minHeight: '100vh' }}>
      <AnimatePresence mode="wait">
        {!started ? (
          <motion.div key="hero" exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.5 }}>
            <Hero onStart={handleStart} />
          </motion.div>
        ) : (
          <motion.div
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <ActNav acts={acts} activeAct={activeAct} onActChange={handleActChange} />

            <div ref={contentRef}>
              {/* Characters & info panel */}
              <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem 1.5rem 0' }}>
                <CharactersPanel />
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeAct}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <SceneList act={acts[activeAct]} />
                </motion.div>
              </AnimatePresence>

              {/* Technical section */}
              <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 1.5rem 4rem' }}>
                <TechnicalSection />

                {/* Footer */}
                <motion.footer
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  style={{
                    textAlign: 'center',
                    padding: '3rem 0 2rem',
                    borderTop: '1px solid var(--color-border)',
                    marginTop: '3rem',
                  }}
                >
                  <p
                    style={{
                      fontSize: '1rem',
                      fontFamily: 'var(--font-display)',
                      fontStyle: 'italic',
                      color: 'var(--color-gold)',
                      marginBottom: '0.5rem',
                    }}
                  >
                    "EM MEMÓRIA DE MIM"
                  </p>
                  <p
                    style={{
                      fontSize: '0.8rem',
                      color: 'var(--color-text-muted)',
                      marginBottom: '0.25rem',
                    }}
                  >
                    Cantata de Páscoa 2026 — Colégio Batista em Caruaru
                  </p>
                  <p
                    style={{
                      fontSize: '0.85rem',
                      fontFamily: 'var(--font-script)',
                      fontStyle: 'italic',
                      color: 'var(--color-text-secondary)',
                      marginTop: '1rem',
                    }}
                  >
                    "Fazei isto em memória de mim." — JESUS CRISTO (Lucas 22:19)
                  </p>
                </motion.footer>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
