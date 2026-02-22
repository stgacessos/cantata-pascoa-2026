import { motion } from 'framer-motion';
import type { Act } from '../data/roteiro';

const actColors: Record<number, string> = {
  1: '#8b5cf6',
  2: '#d4a853',
  3: '#dc2626',
  4: '#22c55e',
};

interface ActNavProps {
  acts: Act[];
  activeAct: number;
  onActChange: (actIndex: number) => void;
}

export default function ActNav({ acts, activeAct, onActChange }: ActNavProps) {
  return (
    <nav
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: 'rgba(10, 10, 15, 0.85)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid var(--color-border)',
        padding: '0',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'stretch',
          overflow: 'auto',
        }}
      >
        {acts.map((act, index) => {
          const isActive = activeAct === index;
          const color = actColors[act.number];
          return (
            <motion.button
              key={act.number}
              whileHover={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onActChange(index)}
              style={{
                flex: 1,
                padding: '1rem 1.5rem',
                background: 'transparent',
                border: 'none',
                borderBottom: isActive ? `3px solid ${color}` : '3px solid transparent',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.25rem',
                transition: 'border-color 0.3s',
                minWidth: '120px',
              }}
            >
              <span style={{ fontSize: '1.25rem' }}>{act.icon}</span>
              <span
                style={{
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: isActive ? color : 'var(--color-text-muted)',
                  transition: 'color 0.3s',
                  fontFamily: 'var(--font-body)',
                }}
              >
                {act.title}
              </span>
              <span
                style={{
                  fontSize: '0.8rem',
                  fontWeight: isActive ? 600 : 400,
                  color: isActive ? '#fff' : 'var(--color-text-secondary)',
                  transition: 'color 0.3s',
                  fontFamily: 'var(--font-display)',
                }}
              >
                {act.subtitle}
              </span>
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
}
