import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  Music,
  Palette,
  Shirt,
  Lightbulb,
  Cross,
  BookOpen,
  LayoutList,
  Wrench,
} from 'lucide-react';
import { technicalInfo } from '../data/roteiro';

type TabKey = 'repertorio' | 'cenografia' | 'figurino' | 'iluminacao' | 'cruzes' | 'versiculos' | 'estrutura';

const tabs: { key: TabKey; label: string; icon: typeof Music }[] = [
  { key: 'repertorio', label: 'Repertório', icon: Music },
  { key: 'estrutura', label: 'Estrutura', icon: LayoutList },
  { key: 'cenografia', label: 'Cenografia', icon: Palette },
  { key: 'figurino', label: 'Figurino', icon: Shirt },
  { key: 'iluminacao', label: 'Iluminação', icon: Lightbulb },
  { key: 'cruzes', label: 'Cruzes do Apelo', icon: Cross },
  { key: 'versiculos', label: 'Versículos-Chave', icon: BookOpen },
];

export default function TechnicalSection() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<TabKey>('repertorio');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      style={{
        background: 'var(--color-bg-card)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--color-border)',
        overflow: 'hidden',
        marginTop: '3rem',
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
        <Wrench size={20} color="var(--color-accent)" />
        <span
          style={{
            fontSize: '1rem',
            fontWeight: 600,
            color: '#fff',
            fontFamily: 'var(--font-display)',
            flex: 1,
          }}
        >
          Anexo Técnico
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
              {/* Tabs */}
              <div
                style={{
                  display: 'flex',
                  gap: '0.4rem',
                  marginBottom: '1.25rem',
                  overflowX: 'auto',
                  paddingBottom: '0.5rem',
                }}
              >
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.key;
                  return (
                    <motion.button
                      key={tab.key}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setActiveTab(tab.key)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        padding: '0.45rem 0.85rem',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        whiteSpace: 'nowrap',
                        color: isActive ? '#fff' : 'var(--color-text-secondary)',
                        background: isActive ? 'var(--color-accent-dark)' : 'var(--color-bg-elevated)',
                        border: `1px solid ${isActive ? 'var(--color-accent)' : 'var(--color-border)'}`,
                        borderRadius: 'var(--radius-xl)',
                        cursor: 'pointer',
                        fontFamily: 'var(--font-body)',
                      }}
                    >
                      <Icon size={13} />
                      {tab.label}
                    </motion.button>
                  );
                })}
              </div>

              {/* Tab content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  {activeTab === 'repertorio' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      {technicalInfo.repertorio.map((item) => (
                        <div
                          key={item.number}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem',
                            padding: '0.85rem',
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
                              background: 'rgba(212,168,83,0.1)',
                              border: '1px solid rgba(212,168,83,0.2)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: '0.75rem',
                              fontWeight: 700,
                              color: 'var(--color-gold)',
                              flexShrink: 0,
                            }}
                          >
                            {item.number}
                          </div>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <p style={{ fontSize: '0.85rem', fontWeight: 600, color: '#fff', margin: 0 }}>
                              {item.music}
                            </p>
                            <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', margin: 0 }}>
                              {item.artist}
                            </p>
                          </div>
                          <span
                            style={{
                              fontSize: '0.7rem',
                              color: 'var(--color-text-muted)',
                              textAlign: 'right',
                              flexShrink: 0,
                            }}
                          >
                            {item.moment}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'estrutura' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      {technicalInfo.estrutura.map((item, i) => {
                        const colors = ['#8b5cf6', '#d4a853', '#dc2626', '#22c55e'];
                        return (
                          <div
                            key={i}
                            style={{
                              padding: '1rem',
                              background: 'var(--color-bg-elevated)',
                              borderRadius: 'var(--radius-sm)',
                              border: '1px solid var(--color-border)',
                              borderLeft: `3px solid ${colors[i]}`,
                            }}
                          >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                              <span style={{ fontSize: '0.85rem', fontWeight: 700, color: colors[i] }}>{item.ato}</span>
                              <span
                                style={{
                                  fontSize: '0.72rem',
                                  padding: '0.2rem 0.6rem',
                                  background: `${colors[i]}15`,
                                  border: `1px solid ${colors[i]}30`,
                                  borderRadius: 'var(--radius-xl)',
                                  color: colors[i],
                                  fontWeight: 600,
                                }}
                              >
                                {item.tempo}
                              </span>
                            </div>
                            <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', margin: 0, lineHeight: 1.6 }}>
                              {item.conteudo}
                            </p>
                          </div>
                        );
                      })}
                      <div
                        style={{
                          padding: '0.85rem 1rem',
                          background: 'rgba(139,92,246,0.08)',
                          borderRadius: 'var(--radius-sm)',
                          border: '1px solid rgba(139,92,246,0.15)',
                          textAlign: 'center',
                        }}
                      >
                        <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-accent-light)' }}>
                          Duração total estimada: 1h50 a 2h10
                        </span>
                      </div>
                    </div>
                  )}

                  {activeTab === 'cenografia' && (
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
                        gap: '0.4rem',
                      }}
                    >
                      {technicalInfo.cenografia.map((item, i) => (
                        <div
                          key={i}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '0.65rem 0.85rem',
                            background: 'var(--color-bg-elevated)',
                            borderRadius: 'var(--radius-sm)',
                            fontSize: '0.82rem',
                            color: 'var(--color-text-secondary)',
                          }}
                        >
                          <span style={{ color: 'var(--color-accent)', fontSize: '0.5rem' }}>●</span>
                          {item}
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'figurino' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                      {technicalInfo.figurino.map((item, i) => (
                        <div
                          key={i}
                          style={{
                            display: 'flex',
                            gap: '1rem',
                            padding: '0.75rem 0.85rem',
                            background: 'var(--color-bg-elevated)',
                            borderRadius: 'var(--radius-sm)',
                            alignItems: 'center',
                          }}
                        >
                          <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#fff', minWidth: '160px' }}>
                            {item.personagem}
                          </span>
                          <span style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
                            {item.figurino}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'iluminacao' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                      {technicalInfo.iluminacao.map((item, i) => (
                        <div
                          key={i}
                          style={{
                            display: 'flex',
                            gap: '1rem',
                            padding: '0.75rem 0.85rem',
                            background: 'var(--color-bg-elevated)',
                            borderRadius: 'var(--radius-sm)',
                            alignItems: 'center',
                          }}
                        >
                          <Lightbulb size={14} color="var(--color-gold)" style={{ flexShrink: 0 }} />
                          <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#fff', minWidth: '180px' }}>
                            {item.momento}
                          </span>
                          <span style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
                            {item.iluminacao}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'cruzes' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                      {technicalInfo.cruzesApelo.map((item, i) => (
                        <div
                          key={i}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '0.65rem 0.85rem',
                            background: 'var(--color-bg-elevated)',
                            borderRadius: 'var(--radius-sm)',
                            fontSize: '0.82rem',
                            color: 'var(--color-text-secondary)',
                          }}
                        >
                          <Cross size={14} color="var(--color-gold)" style={{ flexShrink: 0 }} />
                          {item}
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'versiculos' && (
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                        gap: '0.4rem',
                      }}
                    >
                      {technicalInfo.versiculos.map((item, i) => (
                        <div
                          key={i}
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '0.5rem',
                            padding: '0.65rem 0.85rem',
                            background: 'var(--color-bg-elevated)',
                            borderRadius: 'var(--radius-sm)',
                            fontSize: '0.8rem',
                            color: 'var(--color-text-secondary)',
                            lineHeight: 1.5,
                          }}
                        >
                          <BookOpen size={13} color="var(--color-accent)" style={{ flexShrink: 0, marginTop: '2px' }} />
                          {item}
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
