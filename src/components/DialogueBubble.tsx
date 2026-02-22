import { motion } from 'framer-motion';
import type { Dialogue } from '../data/roteiro';

const characterColors: Record<string, string> = {
  JESUS: '#d4a853',
  NARRADOR: '#8b5cf6',
  'NARRADOR (OFF)': '#8b5cf6',
  PEDRO: '#3b82f6',
  JOÃO: '#60a5fa',
  TOMÉ: '#f97316',
  'JUDAS ISCARIOTES': '#dc2626',
  JUDAS: '#dc2626',
  'MARIA MADALENA': '#ec4899',
  ANJO: '#fbbf24',
  APRESENTADOR: '#a78bfa',
  VENDEDORA: '#f472b6',
  'VENDEDORA / NARRADOR': '#c084fc',
  MENINA: '#fb923c',
  'PROFESSOR 1': '#6ee7b7',
  'PROFESSORA 2': '#6ee7b7',
  'PROFESSOR 3': '#6ee7b7',
  'PROFESSORA 4': '#6ee7b7',
  'ALUNO 1': '#93c5fd',
  TIAGO: '#38bdf8',
  ANDRÉ: '#4ade80',
  FILIPE: '#a3e635',
  BARTOLOMEU: '#fbbf24',
  MATEUS: '#fb923c',
  'TIAGO (filho de Alfeu)': '#38bdf8',
  'SIMÃO ZELOTE': '#ef4444',
  TADEU: '#c084fc',
  DISCÍPULOS: '#60a5fa',
  CENTURIÃO: '#f59e0b',
  MARIA: '#f9a8d4',
  MARTA: '#86efac',
  'MULHER JOVEM': '#fda4af',
  'DONO DA CASA': '#a3a3a3',
  'MULHERES DE JERUSALÉM': '#f9a8d4',
  'ANÁS E CAIFÁS': '#9ca3af',
  PILATOS: '#9ca3af',
  HERODES: '#9ca3af',
  MULTIDÃO: '#9ca3af',
  PASTOR: '#a78bfa',
  TODOS: '#d4a853',
};

function getCharacterColor(name: string): string {
  return characterColors[name] || '#8b5cf6';
}

function getInitials(name: string): string {
  if (name === 'NARRADOR (OFF)') return 'N';
  if (name === 'VENDEDORA / NARRADOR') return 'V';
  if (name.includes('(')) {
    const main = name.split('(')[0].trim();
    return main.charAt(0);
  }
  const parts = name.split(' ');
  if (parts.length === 1) return parts[0].charAt(0);
  return parts[0].charAt(0) + (parts[1]?.charAt(0) || '');
}

interface DialogueBubbleProps {
  dialogue: Dialogue;
  index: number;
  actColor: string;
}

export default function DialogueBubble({ dialogue, index }: DialogueBubbleProps) {
  const color = getCharacterColor(dialogue.character);
  const isJesus = dialogue.character === 'JESUS';
  const isNarrator = dialogue.character.includes('NARRADOR');

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.03 }}
      style={{
        display: 'flex',
        gap: '0.75rem',
        alignItems: 'flex-start',
      }}
    >
      {/* Avatar */}
      <div
        style={{
          width: '38px',
          height: '38px',
          borderRadius: '50%',
          background: `${color}15`,
          border: `2px solid ${color}50`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '0.7rem',
          fontWeight: 700,
          color: color,
          flexShrink: 0,
          fontFamily: 'var(--font-body)',
          boxShadow: isJesus ? `0 0 12px ${color}30` : 'none',
        }}
      >
        {getInitials(dialogue.character)}
      </div>

      {/* Content */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: '0.5rem',
            marginBottom: '0.35rem',
            flexWrap: 'wrap',
          }}
        >
          <span
            style={{
              fontSize: '0.8rem',
              fontWeight: 700,
              color: color,
              fontFamily: 'var(--font-body)',
              letterSpacing: '0.03em',
            }}
          >
            {dialogue.character}
          </span>
          {dialogue.direction && (
            <span
              style={{
                fontSize: '0.72rem',
                fontStyle: 'italic',
                color: 'var(--color-text-muted)',
              }}
            >
              ({dialogue.direction})
            </span>
          )}
        </div>

        {dialogue.text && (
          <div
            style={{
              padding: '0.85rem 1rem',
              background: isJesus
                ? 'linear-gradient(135deg, rgba(212,168,83,0.08), rgba(212,168,83,0.03))'
                : isNarrator
                ? 'rgba(139, 92, 246, 0.05)'
                : 'var(--color-bg-elevated)',
              borderRadius: '4px 12px 12px 12px',
              border: `1px solid ${isJesus ? 'rgba(212,168,83,0.15)' : 'var(--color-border)'}`,
              boxShadow: isJesus ? '0 0 20px rgba(212,168,83,0.05)' : 'none',
            }}
          >
            <p
              style={{
                fontSize: '0.9rem',
                lineHeight: 1.8,
                color: isJesus ? 'var(--color-gold-light)' : 'var(--color-text)',
                fontFamily: isJesus ? 'var(--font-script)' : isNarrator ? 'var(--font-script)' : 'var(--font-body)',
                fontWeight: isJesus ? 400 : 400,
                whiteSpace: 'pre-line',
                margin: 0,
              }}
            >
              {dialogue.text}
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
