import { motion } from 'framer-motion'
import { useReveal, staggerContainer, fadeUp } from '../hooks/useReveal'
import { useState } from 'react'

const PROJECTS = [
  {
    id: 1,
    title: 'NeuroChat — Enterprise LLM Platform',
    category: 'AI / Full-Stack',
    year: '2024',
    desc: 'A white-label LLM chat platform for enterprises with custom fine-tuning, RAG over proprietary documents, role-based access, and real-time analytics. Serving 500K+ daily users.',
    tags: ['React', 'Python', 'LangChain', 'PostgreSQL', 'AWS'],
    accent: '#00f5ff',
    gradient: 'from #00f5ff20 to #8b5cf620',
    metrics: ['500K+ Users', '99.9% Uptime', '<100ms Latency'],
    featured: true,
  },
  {
    id: 2,
    title: 'VisionAI — Medical Image Analysis',
    category: 'Computer Vision / ML',
    year: '2024',
    desc: 'Deep learning system achieving 94% accuracy in early-stage cancer detection from MRI scans. Deployed across 12 hospital networks, processing 10K+ scans per day.',
    tags: ['PyTorch', 'DICOM', 'FastAPI', 'React', 'Docker'],
    accent: '#8b5cf6',
    gradient: 'from #8b5cf620 to #f43f5e20',
    metrics: ['94% Accuracy', '12 Hospitals', '10K+ Scans/Day'],
    featured: true,
  },
  {
    id: 3,
    title: 'FlowMind — Automation Studio',
    category: 'SaaS / AI',
    year: '2023',
    desc: 'No-code AI workflow builder that lets non-technical users create complex automations with natural language. Think Zapier, but with an AI brain at its core.',
    tags: ['Next.js', 'OpenAI', 'Supabase', 'Vercel'],
    accent: '#f59e0b',
    gradient: 'from #f59e0b20 to #84cc1620',
    metrics: ['$2M ARR', '8K Customers', '1M+ Workflows'],
    featured: false,
  },
  {
    id: 4,
    title: 'CryptoSense — DeFi Analytics',
    category: 'Web3 / Data',
    year: '2023',
    desc: 'Real-time on-chain analytics platform with predictive price modeling and whale-alert systems. Integrates with 15+ DEXes and 8 blockchains simultaneously.',
    tags: ['React', 'WebSockets', 'Python', 'The Graph'],
    accent: '#84cc16',
    gradient: 'from #84cc1620 to #00f5ff20',
    metrics: ['15+ DEXes', '8 Chains', '50K Users'],
    featured: false,
  },
  {
    id: 5,
    title: 'Aura — Mental Health AI',
    category: 'Healthcare / AI',
    year: '2023',
    desc: 'Evidence-based mental health app with AI therapist chatbot trained on CBT techniques. HIPAA compliant, clinically validated, and trusted by licensed therapists.',
    tags: ['React Native', 'LLM', 'HIPAA', 'Firebase'],
    accent: '#f43f5e',
    gradient: 'from #f43f5e20 to #8b5cf620',
    metrics: ['100K Downloads', 'HIPAA Certified', '4.9★ Rating'],
    featured: false,
  },
]

const FILTERS = ['All', 'AI', 'Full-Stack', 'ML', 'SaaS']

export default function WorkSection() {
  const { ref, inView } = useReveal()
  const [filter, setFilter] = useState('All')
  const [hoveredId, setHoveredId] = useState(null)

  const filtered = PROJECTS.filter(p =>
    filter === 'All' ||
    p.category.toLowerCase().includes(filter.toLowerCase()) ||
    p.tags.some(t => t.toLowerCase().includes(filter.toLowerCase()))
  )

  return (
    <section
      id="work"
      ref={ref}
      style={{
        padding: 'var(--section-pad) clamp(20px, 5vw, 80px)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Left accent */}
      <div style={{
        position: 'absolute', left: '-200px', top: '30%',
        width: '500px', height: '500px',
        background: 'radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 'clamp(40px,5vw,64px)', flexWrap: 'wrap', gap: '24px' }}
        >
          <div>
            <motion.p variants={fadeUp} className="section-label">Selected Work</motion.p>
            <motion.h2 variants={fadeUp} className="section-title" style={{ marginBottom: '0' }}>
              Projects that <span className="gradient-text">Matter</span>
            </motion.h2>
          </div>

          {/* Filters */}
          <motion.div variants={fadeUp} style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {FILTERS.map(f => (
              <button key={f} onClick={() => setFilter(f)} style={{
                padding: '8px 20px',
                borderRadius: '999px',
                border: `1px solid ${filter === f ? 'var(--accent-cyan)' : 'var(--border-subtle)'}`,
                background: filter === f ? 'rgba(0,245,255,0.1)' : 'transparent',
                color: filter === f ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                fontFamily: 'var(--font-mono)',
                fontSize: '12px',
                cursor: 'pointer',
                transition: 'all 0.2s',
                letterSpacing: '0.05em',
              }}>{f}</button>
            ))}
          </motion.div>
        </motion.div>

        {/* Featured Projects */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Big featured */}
          {filtered.filter(p => p.featured).slice(0, 2).map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{
                padding: 'clamp(28px, 4vw, 48px)',
                background: 'var(--bg-card)',
                border: `1px solid ${hoveredId === project.id ? project.accent + '50' : 'var(--border-subtle)'}`,
                borderRadius: '20px',
                display: 'grid',
                gridTemplateColumns: '1fr auto',
                gap: '40px',
                alignItems: 'center',
                transition: 'border-color 0.3s',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden',
              }}
              className="featured-card"
            >
              {/* BG accent */}
              <div style={{
                position: 'absolute',
                top: 0, right: 0,
                width: '40%',
                height: '100%',
                background: `radial-gradient(ellipse at right top, ${project.accent}10, transparent 70%)`,
                pointerEvents: 'none',
                opacity: hoveredId === project.id ? 1 : 0,
                transition: 'opacity 0.4s',
              }} />

              <div>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap' }}>
                  <span className="tag tag--cyan" style={{ fontSize: '10px' }}>{project.category}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>{project.year}</span>
                </div>

                <h3 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(20px, 2.5vw, 28px)',
                  fontWeight: 700,
                  marginBottom: '14px',
                  color: 'var(--text-primary)',
                }}>{project.title}</h3>

                <p style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.7, maxWidth: '600px', marginBottom: '24px' }}>
                  {project.desc}
                </p>

                {/* Tags */}
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '24px' }}>
                  {project.tags.map(tag => (
                    <span key={tag} style={{
                      padding: '4px 10px',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: '6px',
                      fontSize: '12px',
                      fontFamily: 'var(--font-mono)',
                      color: 'var(--text-muted)',
                    }}>{tag}</span>
                  ))}
                </div>

                {/* Metrics */}
                <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
                  {project.metrics.map(m => (
                    <div key={m} style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '12px',
                      color: project.accent,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}>
                      <span style={{ width: 6, height: 6, borderRadius: '50%', background: project.accent, display: 'inline-block' }} />
                      {m}
                    </div>
                  ))}
                </div>
              </div>

              {/* Arrow CTA */}
              <motion.div
                animate={{ x: hoveredId === project.id ? 8 : 0 }}
                style={{
                  width: 56, height: 56,
                  borderRadius: '14px',
                  border: `1px solid ${project.accent}40`,
                  background: `${project.accent}10`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                  color: project.accent,
                }}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17L17 7M17 7H7M17 7v10"/>
                </svg>
              </motion.div>
            </motion.div>
          ))}

          {/* Grid of smaller */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
            {filtered.filter(p => !p.featured).map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.7 }}
                onMouseEnter={() => setHoveredId(project.id)}
                onMouseLeave={() => setHoveredId(null)}
                style={{
                  padding: '28px',
                  background: 'var(--bg-card)',
                  border: `1px solid ${hoveredId === project.id ? project.accent + '50' : 'var(--border-subtle)'}`,
                  borderRadius: '16px',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  transform: hoveredId === project.id ? 'translateY(-4px)' : 'none',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                  <span className="tag tag--cyan" style={{ fontSize: '10px' }}>{project.category}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>{project.year}</span>
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 700, marginBottom: '12px' }}>
                  {project.title}
                </h3>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '20px' }}>
                  {project.desc.slice(0, 120)}...
                </p>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {project.tags.slice(0, 3).map(t => (
                    <span key={t} style={{
                      fontSize: '11px', fontFamily: 'var(--font-mono)',
                      color: project.accent,
                      background: project.accent + '15',
                      padding: '3px 9px', borderRadius: '999px',
                    }}>{t}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* More work CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          style={{ textAlign: 'center', marginTop: '48px' }}
        >
          <a href="#contact" className="btn btn--ghost"
            onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}>
            View All Projects
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .featured-card { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
