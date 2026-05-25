import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { useReveal, fadeUp, staggerContainer } from '../hooks/useReveal'

export default function AboutSection() {
  const { ref, inView } = useReveal()
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [60, -60])

  return (
    <section
      id="about"
      ref={containerRef}
      style={{
        padding: 'var(--section-pad) clamp(20px, 5vw, 80px)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* BG accent */}
      <div style={{
        position: 'absolute', top: '50%', right: '-200px', transform: 'translateY(-50%)',
        width: '600px', height: '600px',
        background: 'radial-gradient(circle, rgba(0,245,255,0.04) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container">
        <div
          ref={ref}
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 'clamp(40px, 6vw, 100px)',
            alignItems: 'center',
          }}
          className="about-grid"
        >
          {/* LEFT: Visual */}
          <motion.div style={{ y }} initial={{ opacity: 0, x: -60 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
            <div style={{ position: 'relative' }}>
              {/* Avatar placeholder */}
              <div style={{
                width: '100%',
                aspectRatio: '4/5',
                borderRadius: '20px',
                background: 'linear-gradient(135deg, rgba(139,92,246,0.15), rgba(0,245,255,0.08))',
                border: '1px solid var(--border-subtle)',
                overflow: 'hidden',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                {/* Decorative code block as visual */}
                <div style={{
                  width: '85%',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '13px',
                  lineHeight: 1.8,
                  padding: '24px',
                  background: 'rgba(0,0,0,0.4)',
                  borderRadius: '12px',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}>
                  {[
                    { token: 'const', color: '#8b5cf6', text: ' developer = {' },
                    { indent: true, token: 'name:', color: '#00f5ff', text: " 'Neural Arc'," },
                    { indent: true, token: 'skills:', color: '#00f5ff', text: ' [' },
                    { indent2: true, token: "'AI/ML'", color: '#84cc16', text: ',' },
                    { indent2: true, token: "'React'", color: '#84cc16', text: ',' },
                    { indent2: true, token: "'Python'", color: '#84cc16', text: ',' },
                    { indent: true, token: '],' },
                    { indent: true, token: 'passion:', color: '#f59e0b', text: " 'Building" },
                    { indent2: true, token: "futures'", color: '#f59e0b', text: '' },
                    { token: '}' },
                  ].map((line, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.3 + i * 0.06 }}
                      style={{ paddingLeft: line.indent2 ? '32px' : line.indent ? '16px' : '0' }}
                    >
                      <span style={{ color: line.color || 'var(--text-secondary)' }}>{line.token}</span>
                      {line.text && <span style={{ color: 'var(--text-muted)' }}>{line.text}</span>}
                    </motion.div>
                  ))}
                </div>

                {/* Scan line effect */}
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to bottom, transparent 0%, rgba(0,245,255,0.03) 50%, transparent 100%)',
                  backgroundSize: '100% 8px',
                  backgroundRepeat: 'repeat-y',
                  pointerEvents: 'none',
                  animation: 'scan 4s linear infinite',
                }} />
              </div>

              {/* Floating stat cards */}
              {[
                { label: 'Projects', value: '50+', offset: { top: '20px', right: '-30px' }, color: '#00f5ff' },
                { label: 'Years Exp.', value: '5+', offset: { bottom: '60px', left: '-30px' }, color: '#8b5cf6' },
              ].map(card => (
                <motion.div
                  key={card.label}
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3 + Math.random(), repeat: Infinity }}
                  className="glass-card"
                  style={{
                    position: 'absolute',
                    ...card.offset,
                    padding: '14px 20px',
                    textAlign: 'center',
                    minWidth: '90px',
                  }}
                >
                  <div style={{ fontSize: '22px', fontWeight: 800, fontFamily: 'var(--font-display)', color: card.color }}>{card.value}</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{card.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT: Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <motion.div variants={fadeUp}>
              <p className="section-label">About Me</p>
            </motion.div>

            <motion.h2 variants={fadeUp} className="section-title">
              Bridging AI &{' '}
              <span className="gradient-text">Human Experience</span>
            </motion.h2>

            <motion.p variants={fadeUp} style={{ fontSize: '17px', color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '24px' }}>
              I'm an AI-first developer and designer with 5+ years of experience building products that don't just work — they <em style={{ color: 'var(--text-primary)', fontStyle: 'normal', fontWeight: 600 }}>astonish</em>.
            </motion.p>

            <motion.p variants={fadeUp} style={{ fontSize: '16px', color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '40px' }}>
              From training custom LLMs to designing fluid interfaces, I operate at the intersection of machine intelligence and human-centered design. My work has shipped to millions of users across fintech, healthtech, and enterprise SaaS.
            </motion.p>

            {/* Competencies */}
            <motion.div variants={fadeUp} style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '40px' }}>
              {[
                { label: 'AI & Machine Learning', tags: ['LLMs', 'RAG', 'Computer Vision', 'NLP'] },
                { label: 'Frontend Engineering', tags: ['React', 'Next.js', 'Three.js', 'GSAP'] },
                { label: 'Backend & Cloud', tags: ['Python', 'Node.js', 'AWS', 'Docker'] },
              ].map(group => (
                <div key={group.label} style={{
                  padding: '16px 20px',
                  background: 'var(--bg-glass)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '20px',
                  flexWrap: 'wrap',
                }}>
                  <span style={{ fontSize: '13px', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', minWidth: '160px' }}>{group.label}</span>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {group.tags.map(t => (
                      <span key={t} className="tag tag--violet" style={{ fontSize: '10px' }}>{t}</span>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <a href="#work" className="btn btn--primary" onClick={e => { e.preventDefault(); document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' }) }}>
                See My Work
              </a>
              <a href="/resume.pdf" className="btn btn--ghost">
                Download CV
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/>
                </svg>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
