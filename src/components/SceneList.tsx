import { motion } from 'framer-motion';
import type { Act } from '../data/roteiro';
import SceneCard from './SceneCard';

interface SceneListProps {
  act: Act;
}

const actColors: Record<number, string> = {
  1: '#8b5cf6',
  2: '#d4a853',
  3: '#dc2626',
  4: '#22c55e',
};

export default function SceneList({ act }: SceneListProps) {
  const color = actColors[act.number];

  return (
    <motion.div
      key={act.number}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      style={{
        maxWidth: '900px',
        margin: '0 auto',
        padding: '2rem 1.5rem 4rem',
      }}
    >
      {/* Act header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          textAlign: 'center',
          marginBottom: '2.5rem',
          position: 'relative',
        }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
          style={{
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            background: `${color}12`,
            border: `2px solid ${color}30`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1rem',
            fontSize: '1.5rem',
          }}
        >
          {act.icon}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.2em' }}
          animate={{ opacity: 1, letterSpacing: '0.4em' }}
          transition={{ duration: 0.8, delay: 0.3 }}
          style={{
            fontSize: '0.7rem',
            textTransform: 'uppercase',
            color: color,
            fontWeight: 700,
            marginBottom: '0.5rem',
          }}
        >
          {act.title}
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          style={{
            fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            color: '#fff',
            marginBottom: '0.5rem',
          }}
        >
          {act.subtitle}
        </motion.h2>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          style={{
            width: '60px',
            height: '2px',
            background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
            margin: '0 auto',
          }}
        />
      </motion.div>

      {/* Scenes */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {act.scenes.map((scene, index) => (
          <SceneCard
            key={scene.id}
            scene={scene}
            sceneIndex={index}
            actNumber={act.number}
          />
        ))}
      </div>
    </motion.div>
  );
}
