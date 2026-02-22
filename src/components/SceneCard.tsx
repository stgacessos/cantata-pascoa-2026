import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Clapperboard, Music, Eye } from 'lucide-react';
import type { Scene } from '../data/roteiro';
import DialogueBubble from './DialogueBubble';
import MusicCard from './MusicCard';

const actColors: Record<number, string> = {
  1: '#8b5cf6',
  2: '#d4a853',
  3: '#dc2626',
  4: '#22c55e',
};

interface SceneCardProps {
  scene: Scene;
  sceneIndex: number;
  actNumber: number;
}

export default function SceneCard({ scene, sceneIndex, actNumber }: SceneCardProps) {
  const [isOpen, setIsOpen] = useState(sceneIndex === 0);
  const color = actColors[actNumber];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: sceneIndex * 0.05 }}
      style={{
        background: 'var(--color-bg-card)',
        borderRadius: 'var(--radius-lg)',
        border: `1px solid ${isOpen ? color + '30' : 'var(--color-border)'}`,
        overflow: 'hidden',
        transition: 'border-color 0.3s',
      }}
    >
      {/* Header */}
      <motion.button
        whileHover={{ backgroundColor: 'rgba(255,255,255,0.02)' }}
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          padding: '1.25rem 1.5rem',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
        }}
      >
        <div
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            background: `${color}18`,
            border: `1.5px solid ${color}40`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <Clapperboard size={16} color={color} />
        </div>

        <div style={{ flex: 1 }}>
          <h3
            style={{
              fontSize: '1rem',
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
              color: '#fff',
              margin: 0,
            }}
          >
            {scene.title}
          </h3>
          {scene.music && (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontSize: '0.75rem',
                color: 'var(--color-gold)',
                marginTop: '0.25rem',
              }}
            >
              <Music size={12} />
              {scene.music.title} — {scene.music.artist}
            </span>
          )}
        </div>

        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <ChevronDown size={18} color="var(--color-text-muted)" />
        </motion.div>
      </motion.button>

      {/* Content */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <div
              style={{
                padding: '0 1.5rem 1.5rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
              }}
            >
              {/* Stage direction */}
              {scene.direction && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                  style={{
                    display: 'flex',
                    gap: '0.75rem',
                    padding: '1rem',
                    background: 'rgba(139, 92, 246, 0.05)',
                    borderRadius: 'var(--radius-md)',
                    borderLeft: `3px solid ${color}40`,
                  }}
                >
                  <Eye size={16} color={color} style={{ flexShrink: 0, marginTop: '2px' }} />
                  <p
                    style={{
                      fontSize: '0.85rem',
                      fontStyle: 'italic',
                      color: 'var(--color-text-secondary)',
                      lineHeight: 1.7,
                      margin: 0,
                    }}
                  >
                    {scene.direction}
                  </p>
                </motion.div>
              )}

              {/* Dialogues */}
              {scene.dialogues.map((dialogue, dIndex) => (
                <DialogueBubble
                  key={dIndex}
                  dialogue={dialogue}
                  index={dIndex}
                  actColor={color}
                />
              ))}

              {/* Narrator direction */}
              {scene.narratorDirection && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3, delay: 0.2 }}
                  style={{
                    display: 'flex',
                    gap: '0.75rem',
                    padding: '1rem',
                    background: 'rgba(139, 92, 246, 0.05)',
                    borderRadius: 'var(--radius-md)',
                    borderLeft: `3px solid ${color}40`,
                  }}
                >
                  <Eye size={16} color={color} style={{ flexShrink: 0, marginTop: '2px' }} />
                  <p
                    style={{
                      fontSize: '0.85rem',
                      fontStyle: 'italic',
                      color: 'var(--color-text-secondary)',
                      lineHeight: 1.7,
                      margin: 0,
                    }}
                  >
                    {scene.narratorDirection}
                  </p>
                </motion.div>
              )}

              {/* Music */}
              {scene.music && <MusicCard music={scene.music} actColor={color} />}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
