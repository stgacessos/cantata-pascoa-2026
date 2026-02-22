import { motion } from 'framer-motion';
import { Music, Disc3 } from 'lucide-react';
import type { Music as MusicType } from '../data/roteiro';

interface MusicCardProps {
  music: MusicType;
  actColor: string;
}

export default function MusicCard({ music }: MusicCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      style={{
        background: 'linear-gradient(135deg, rgba(212,168,83,0.08), rgba(212,168,83,0.02))',
        border: '1px solid rgba(212,168,83,0.2)',
        borderRadius: 'var(--radius-md)',
        padding: '1.25rem',
        display: 'flex',
        gap: '1rem',
        alignItems: 'flex-start',
      }}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        style={{
          width: '48px',
          height: '48px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, rgba(212,168,83,0.2), rgba(212,168,83,0.05))',
          border: '1px solid rgba(212,168,83,0.3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <Disc3 size={22} color="var(--color-gold)" />
      </motion.div>

      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
          <Music size={14} color="var(--color-gold)" />
          <span
            style={{
              fontSize: '0.7rem',
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              color: 'var(--color-gold)',
              fontWeight: 600,
            }}
          >
            Música {music.number}
          </span>
        </div>
        <h4
          style={{
            fontSize: '1.05rem',
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            color: 'var(--color-gold-light)',
            margin: '0 0 0.25rem',
          }}
        >
          "{music.title}"
        </h4>
        <p
          style={{
            fontSize: '0.85rem',
            color: 'var(--color-text-secondary)',
            margin: '0 0 0.75rem',
          }}
        >
          {music.artist}
        </p>
        {music.direction && (
          <p
            style={{
              fontSize: '0.82rem',
              fontStyle: 'italic',
              color: 'var(--color-text-muted)',
              lineHeight: 1.7,
              margin: 0,
              paddingTop: '0.75rem',
              borderTop: '1px solid rgba(212,168,83,0.1)',
            }}
          >
            {music.direction}
          </p>
        )}
      </div>
    </motion.div>
  );
}
