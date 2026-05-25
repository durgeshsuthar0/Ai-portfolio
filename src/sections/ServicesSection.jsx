import { motion } from 'framer-motion'
import { useReveal, staggerContainer, fadeUp, scaleIn } from '../hooks/useReveal'

const SERVICES = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="#00f5ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: '01',
    title: 'AI & Machine Learning',
    desc: 'Custom LLM fine-tuning, RAG pipelines, computer vision systems, and intelligent automation that scales. Built with PyTorch, TensorFlow, and cutting-edge transformer architectures.',
    tags: ['LLMs', 'RAG', 'Neural Nets', 'MLOps'],
    accent: '#00f5ff',
    gradient: 'rgba(0,245,255,0.08)',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="3" width="20" height="14" rx="2" stroke="#8b5cf6" strokeWidth="1.5"/>
        <path d="M8 21h8M12 17v4" stroke="#8b5cf6" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    label: '02',
    title: 'Full-Stack Development',
    desc: 'End-to-end web applications with pixel-perfect UIs and rock-solid backends. React, Next.js, Node, Python — whatever your stack demands, built to perform at any scale.',
    tags: ['React', 'Next.js', 'Node', 'Python'],
    accent: '#8b5cf6',
    gradient: 'rgba(139,92,246,0.08)',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
        <path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" stroke="#f43f5e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: '03',
    title: 'UI/UX & Design Systems',
    desc: 'Interfaces that feel inevitable. From design systems to interactive prototypes, I obsess over every pixel, interaction, and motion to create experiences users love.',
    tags: ['Figma', 'Motion', 'Design Systems', 'Prototyping'],
    accent: '#f43f5e',
    gradient: 'rgba(244,63,94,0.08)',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" stroke="#f59e0b" strokeWidth="1.5"/>
        <polyline points="9,22 9,12 15,12 15,22" stroke="#f59e0b" strokeWidth="1.5"/>
      </svg>
    ),
    label: '04',
    title: 'Cloud & Infrastructure',
    desc: 'Scalable cloud architectures on AWS, GCP, or Azure. Containerization, CI/CD pipelines, and Kubernetes orchestration for mission-critical systems.',
    tags: ['AWS', 'Docker', 'K8s', 'Terraform'],
    accent: '#f59e0b',
    gradient: 'rgba(245,158,11,0.08)',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="#84cc16" strokeWidth="1.5"/>
        <path d="M12 8v4l3 3" stroke="#84cc16" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    label: '05',
    title: 'AI Consulting & Strategy',
    desc: 'Helping businesses identify where AI creates real value. From proof-of-concept to production roadmap — strategic guidance backed by hands-on technical expertise.',
    tags: ['Strategy', 'Roadmaps', 'PoC', 'Enterprise AI'],
    accent: '#84cc16',
    gradient: 'rgba(132,204,22,0.08)',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
        <path d="M18 20V10M12 20V4M6 20v-6" stroke="#a78bfa" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: '06',
    title: 'Data Engineering & Analytics',
    desc: 'Turn raw data into decision-making power. Data pipelines, real-time dashboards, predictive analytics, and business intelligence systems that illuminate the path forward.',
    tags: ['ETL', 'Analytics', 'BI', 'Real-time'],
    accent: '#a78bfa',
    gradient: 'rgba(167,139,250,0.08)',
  },
]

export default function ServicesSection() {
  const { ref, inView } = useReveal()

  return (
    <section
      id="services"
      style={{
        padding: 'var(--section-pad) clamp(20px, 5vw, 80px)',
        position: 'relative',
        background: 'linear-gradient(to bottom, transparent, rgba(8,12,20,0.5), transparent)',
      }}
    >
      <div className="container">
        {/* Heading */}
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          style={{ textAlign: 'center', marginBottom: 'clamp(48px, 6vw, 80px)' }}
        >
          <motion.p variants={fadeUp} className="section-label" style={{ justifyContent: 'center' }}>
            What I Do
          </motion.p>
          <motion.h2 variants={fadeUp} className="section-title">
            Services that <span className="gradient-text">Elevate</span>
          </motion.h2>
          <motion.p variants={fadeUp} style={{
            maxWidth: '560px', margin: '0 auto',
            fontSize: '17px', color: 'var(--text-secondary)', lineHeight: 1.7,
          }}>
            A complete suite of AI and digital services — from concept to shipped product.
          </motion.p>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '20px',
          }}
        >
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function ServiceCard({ service, index }) {
  return (
    <motion.div
      variants={scaleIn}
      whileHover={{ y: -6, transition: { duration: 0.3 } }}
      style={{
        padding: '32px',
        background: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
        borderRadius: '16px',
        cursor: 'default',
        position: 'relative',
        overflow: 'hidden',
        transition: 'border-color 0.3s',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = service.accent + '40'
        e.currentTarget.querySelector('.svc-bg').style.opacity = '1'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'var(--border-subtle)'
        e.currentTarget.querySelector('.svc-bg').style.opacity = '0'
      }}
    >
      {/* Background glow */}
      <div className="svc-bg" style={{
        position: 'absolute',
        inset: 0,
        background: `radial-gradient(ellipse at top left, ${service.gradient}, transparent 70%)`,
        opacity: 0,
        transition: 'opacity 0.4s',
        pointerEvents: 'none',
      }} />

      {/* Number */}
      <div style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '11px',
        color: 'var(--text-muted)',
        letterSpacing: '0.1em',
        marginBottom: '20px',
      }}>{service.label}</div>

      {/* Icon */}
      <div style={{
        width: 56, height: 56,
        borderRadius: '12px',
        background: service.gradient,
        border: `1px solid ${service.accent}30`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: '24px',
      }}>
        {service.icon}
      </div>

      <h3 style={{
        fontFamily: 'var(--font-display)',
        fontSize: '20px',
        fontWeight: 700,
        marginBottom: '14px',
        color: 'var(--text-primary)',
      }}>{service.title}</h3>

      <p style={{
        fontSize: '15px',
        color: 'var(--text-secondary)',
        lineHeight: 1.7,
        marginBottom: '24px',
      }}>{service.desc}</p>

      {/* Tags */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {service.tags.map(tag => (
          <span key={tag} style={{
            padding: '4px 10px',
            borderRadius: '999px',
            fontSize: '11px',
            fontFamily: 'var(--font-mono)',
            color: service.accent,
            background: service.accent + '15',
            border: `1px solid ${service.accent}25`,
          }}>{tag}</span>
        ))}
      </div>

      {/* Arrow on hover */}
      <motion.div style={{
        position: 'absolute',
        bottom: '28px',
        right: '28px',
        color: service.accent,
        opacity: 0,
      }}
        whileHover={{ opacity: 1 }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      </motion.div>
    </motion.div>
  )
}
