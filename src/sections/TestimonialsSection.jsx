import { motion } from 'framer-motion'
import { useReveal, staggerContainer, fadeUp, scaleIn } from '../hooks/useReveal'
import { useState } from 'react'

const TESTIMONIALS = [
  {
    name: 'Sarah Chen',
    role: 'CTO, FinanceForward',
    avatar: 'SC',
    color: '#00f5ff',
    quote: "Working with Neural Arc was transformative. They built our AI risk engine in 8 weeks — something our internal team estimated at 6 months. The technical depth combined with the design sensibility is rare. Absolutely world-class.",
    stars: 5,
    project: 'AI Risk Engine',
  },
  {
    name: 'Marcus Webb',
    role: 'Founder, MedAI Labs',
    avatar: 'MW',
    color: '#8b5cf6',
    quote: "The medical image analysis system they built has genuinely saved lives. The accuracy is extraordinary, the deployment was seamless, and they navigated HIPAA compliance with expertise. I recommend them to every startup I advise.",
    stars: 5,
    project: 'Vision AI Platform',
  },
  {
    name: 'Priya Sharma',
    role: 'VP Product, Scaleup Co.',
    avatar: 'PS',
    color: '#f43f5e',
    quote: "They don't just code — they think deeply about the product. Our AI assistant went from concept to 100K users in 4 months. The UX is stunning, the AI responses are eerily good, and the system has never gone down.",
    stars: 5,
    project: 'AI Assistant Platform',
  },
  {
    name: 'James Okafor',
    role: 'CEO, DataDriven',
    avatar: 'JO',
    color: '#f59e0b',
    quote: "Best technical partner I've worked with in 15 years of building companies. Incredibly fast, communicates clearly, and the output quality is genuinely shocking. Our analytics platform is the best in the industry now.",
    stars: 5,
    project: 'Analytics Platform',
  },
  {
    name: 'Elena Kovacs',
    role: 'Head of AI, Momentum',
    avatar: 'EK',
    color: '#84cc16',
    quote: "Delivered a complex RAG system that integrates with our entire knowledge base. The latency is under 200ms, accuracy is 97%, and the UI is the most polished thing we've shipped. Zero bugs in production.",
    stars: 5,
    project: 'RAG Knowledge System',
  },
  {
    name: 'David Lin',
    role: 'Co-founder, Orbit AI',
    avatar: 'DL',
    color: '#a78bfa',
    quote: "Neural Arc took our vague idea and turned it into a funded product. They thought about the business, not just the code. Six months later we're at $1.2M ARR and just closed Series A. Hire them before someone else does.",
    stars: 5,
    project: 'AI SaaS Platform',
  },
]

export default function TestimonialsSection() {
  const { ref, inView } = useReveal()
  const [active, setActive] = useState(0)

  return (
    <section
      id="testimonials"
      ref={ref}
      style={{
        padding: 'var(--section-pad) clamp(20px, 5vw, 80px)',
        position: 'relative',
        background: 'linear-gradient(to bottom, transparent, rgba(8,12,20,0.8), transparent)',
      }}
    >
      <div className="container">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          style={{ textAlign: 'center', marginBottom: 'clamp(40px, 5vw, 64px)' }}
        >
          <motion.p variants={fadeUp} className="section-label" style={{ justifyContent: 'center' }}>
            Social Proof
          </motion.p>
          <motion.h2 variants={fadeUp} className="section-title">
            Clients <span className="gradient-text">Obsessed</span>
          </motion.h2>
        </motion.div>

        {/* Featured testimonial */}
        <motion.div
          variants={scaleIn}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          style={{
            padding: 'clamp(28px, 4vw, 48px)',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '24px',
            marginBottom: '24px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Quote mark */}
          <div style={{
            position: 'absolute',
            top: '20px',
            right: '40px',
            fontFamily: 'Georgia, serif',
            fontSize: '120px',
            color: 'rgba(255,255,255,0.03)',
            lineHeight: 1,
            userSelect: 'none',
          }}>"</div>

          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Stars */}
            <div style={{ display: 'flex', gap: '4px', marginBottom: '24px' }}>
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} style={{ color: '#f59e0b', fontSize: '18px' }}>★</span>
              ))}
            </div>

            <p style={{
              fontSize: 'clamp(17px, 2vw, 22px)',
              color: 'var(--text-primary)',
              lineHeight: 1.7,
              maxWidth: '800px',
              marginBottom: '32px',
              fontStyle: 'italic',
            }}>
              "{TESTIMONIALS[active].quote}"
            </p>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{
                  width: 52, height: 52,
                  borderRadius: '14px',
                  background: `${TESTIMONIALS[active].color}20`,
                  border: `1px solid ${TESTIMONIALS[active].color}40`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  color: TESTIMONIALS[active].color,
                  fontSize: '15px',
                }}>
                  {TESTIMONIALS[active].avatar}
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '16px' }}>
                    {TESTIMONIALS[active].name}
                  </div>
                  <div style={{ fontSize: '13px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                    {TESTIMONIALS[active].role}
                  </div>
                </div>
              </div>
              <span className="tag tag--cyan">{TESTIMONIALS[active].project}</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Thumbnail row */}
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
          {TESTIMONIALS.map((t, i) => (
            <motion.button
              key={i}
              onClick={() => setActive(i)}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.3 + i * 0.07 }}
              style={{
                padding: '12px 18px',
                background: i === active ? 'var(--bg-card)' : 'transparent',
                border: `1px solid ${i === active ? t.color + '60' : 'var(--border-subtle)'}`,
                borderRadius: '12px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                transition: 'all 0.2s',
              }}
            >
              <div style={{
                width: 32, height: 32,
                borderRadius: '8px',
                background: `${t.color}20`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '11px',
                fontWeight: 700,
                fontFamily: 'var(--font-display)',
                color: t.color,
              }}>{t.avatar}</div>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>{t.name}</div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{t.role.split(',')[0]}</div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  )
}
