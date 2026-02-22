import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Crown, BookOpen, HandHelping, ChevronDown } from 'lucide-react';
import { characters } from '../data/roteiro';

const categoryInfo = {
  principal: { label: 'Principais', icon: Crown, color: '#d4a853' },
  discipulo: { label: 'Discípulos', icon: BookOpen, color: '#8b5cf6' },
  apoio: { label: 'Apoio', icon: HandHelping, color: '#3b82f6' },
} as const;

export default function CharactersPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'principal' | 'discipulo' | 'apoio'>('principal');

  const filtered = characters.filter((c) => c.category === activeCategory);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        background: 'var(--color-bg-card)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--color-border)',
        overflow: 'hidden',
        marginBottom: '2rem',
      }}
    >
      <motion.button
        whileHover={{ backgroundColor: 'rgba(255,255,255,0.02)' }}
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          padding: '1.25rem 1.5rem',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
        }}
      >
        <Users size={20} color="var(--color-accent)" />
        <span
          style={{
            fontSize: '1rem',
            fontWeight: 600,
            color: '#fff',
            fontFamily: 'var(--font-display)',
            flex: 1,
          }}
        >
          Personagens ({characters.length})
        </span>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
          <ChevronDown size={18} color="var(--color-text-muted)" />
        </motion.div>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{ padding: '0 1.5rem 1.5rem' }}>
              {/* Category tabs */}
              <div
                style={{
                  display: 'flex',
                  gap: '0.5rem',
                  marginBottom: '1rem',
                  flexWrap: 'wrap',
                }}
              >
                {(Object.keys(categoryInfo) as Array<keyof typeof categoryInfo>).map((cat) => {
                  const info = categoryInfo[cat];
                  const isActive = activeCategory === cat;
                  const Icon = info.icon;
                  const count = characters.filter((c) => c.category === cat).length;
                  return (
                    <motion.button
                      key={cat}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setActiveCategory(cat)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        padding: '0.5rem 1rem',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        color: isActive ? '#fff' : 'var(--color-text-secondary)',
                        background: isActive ? `${info.color}20` : 'var(--color-bg-elevated)',
                        border: `1px solid ${isActive ? `${info.color}40` : 'var(--color-border)'}`,
                        borderRadius: 'var(--radius-xl)',
                        cursor: 'pointer',
                        fontFamily: 'var(--font-body)',
                      }}
                    >
                      <Icon size={14} color={isActive ? info.color : 'var(--color-text-muted)'} />
                      {info.label} ({count})
                    </motion.button>
                  );
                })}
              </div>

              {/* Characters grid */}
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                  gap: '0.5rem',
                }}
              >
                {filtered.map((char, i) => (
                  <motion.div
                    key={char.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25, delay: i * 0.03 }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      padding: '0.75rem',
                      background: 'var(--color-bg-elevated)',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--color-border)',
                    }}
                  >
                    <div
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        background: `${categoryInfo[activeCategory].color}12`,
                        border: `1.5px solid ${categoryInfo[activeCategory].color}30`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.65rem',
                        fontWeight: 700,
                        color: categoryInfo[activeCategory].color,
                        flexShrink: 0,
                      }}
                    >
                      {char.name.charAt(0)}
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <p
                        style={{
                          fontSize: '0.8rem',
                          fontWeight: 600,
                          color: '#fff',
                          margin: 0,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {char.name}
                      </p>
                      <p
                        style={{
                          fontSize: '0.72rem',
                          color: 'var(--color-text-muted)',
                          margin: 0,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {char.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
