import { motion } from 'framer-motion';
import { metaInfo } from '../data/roteiro';
import { ChevronDown } from 'lucide-react';

interface HeroProps {
  onStart: () => void;
}

export default function Hero({ onStart }: HeroProps) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: '2rem',
      }}
    >
      {/* Background cross */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.04, scale: 1 }}
        transition={{ duration: 2, delay: 0.5 }}
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          fontSize: '40rem',
          fontFamily: 'var(--font-display)',
          color: '#fff',
          pointerEvents: 'none',
          userSelect: 'none',
        }}
      >
        ✝
      </motion.div>

      {/* Radial glow */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        style={{
          textAlign: 'center',
          zIndex: 1,
          maxWidth: '800px',
        }}
      >
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.3em' }}
          animate={{ opacity: 1, letterSpacing: '0.5em' }}
          transition={{ duration: 1.2, delay: 0.5 }}
          style={{
            fontSize: '0.75rem',
            textTransform: 'uppercase',
            color: 'var(--color-accent-light)',
            fontWeight: 600,
            marginBottom: '1.5rem',
            fontFamily: 'var(--font-body)',
          }}
        >
          {metaInfo.subtitle}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          style={{
            fontSize: 'clamp(2.5rem, 7vw, 5rem)',
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            color: '#fff',
            lineHeight: 1.1,
            marginBottom: '1.5rem',
            background: 'linear-gradient(135deg, #fff 0%, var(--color-gold-light) 50%, #fff 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          {metaInfo.title}
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          style={{
            width: '80px',
            height: '2px',
            background: 'linear-gradient(90deg, transparent, var(--color-gold), transparent)',
            margin: '0 auto 1.5rem',
          }}
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          style={{
            fontSize: '1.2rem',
            fontFamily: 'var(--font-script)',
            fontStyle: 'italic',
            color: 'var(--color-text-secondary)',
            marginBottom: '0.75rem',
            lineHeight: 1.6,
          }}
        >
          {metaInfo.reference}
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1rem',
            justifyContent: 'center',
            marginTop: '2rem',
            marginBottom: '3rem',
          }}
        >
          {[
            { label: metaInfo.location, icon: '🏫' },
            { label: metaInfo.local, icon: '📍' },
            { label: metaInfo.duration, icon: '⏱️' },
            { label: metaInfo.audience, icon: '👥' },
          ].map((item, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 1.6 + i * 0.1 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.5rem 1rem',
                background: 'var(--color-bg-card)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-xl)',
                fontSize: '0.85rem',
                color: 'var(--color-text-secondary)',
              }}
            >
              <span>{item.icon}</span>
              {item.label}
            </motion.span>
          ))}
        </motion.div>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 2 }}
          whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(139,92,246,0.3)' }}
          whileTap={{ scale: 0.98 }}
          onClick={onStart}
          style={{
            padding: '1rem 3rem',
            fontSize: '1rem',
            fontFamily: 'var(--font-body)',
            fontWeight: 600,
            color: '#fff',
            background: 'linear-gradient(135deg, var(--color-accent-dark), var(--color-accent))',
            border: 'none',
            borderRadius: 'var(--radius-xl)',
            cursor: 'pointer',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}
        >
          Explorar Roteiro
        </motion.button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ duration: 1, delay: 2.5, repeat: Infinity, repeatType: 'reverse' }}
        style={{
          position: 'absolute',
          bottom: '2rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
          color: 'var(--color-text-muted)',
          fontSize: '0.75rem',
        }}
      >
        <ChevronDown size={20} />
      </motion.div>
    </motion.section>
  );
}
