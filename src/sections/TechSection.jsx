import { motion } from 'framer-motion'
import { useReveal, staggerContainer, fadeUp, scaleIn } from '../hooks/useReveal'

const TECH_GROUPS = [
  {
    title: 'AI & ML',
    accent: '#00f5ff',
    items: [
      { name: 'PyTorch', level: 95 },
      { name: 'TensorFlow', level: 88 },
      { name: 'LangChain', level: 96 },
      { name: 'OpenAI', level: 98 },
      { name: 'HuggingFace', level: 92 },
      { name: 'Scikit-learn', level: 90 },
    ],
  },
  {
    title: 'Frontend',
    accent: '#8b5cf6',
    items: [
      { name: 'React', level: 98 },
      { name: 'Next.js', level: 96 },
      { name: 'TypeScript', level: 94 },
      { name: 'Three.js', level: 85 },
      { name: 'Framer Motion', level: 92 },
      { name: 'Tailwind CSS', level: 97 },
    ],
  },
  {
    title: 'Backend',
    accent: '#f59e0b',
    items: [
      { name: 'Python', level: 97 },
      { name: 'FastAPI', level: 95 },
      { name: 'Node.js', level: 92 },
      { name: 'PostgreSQL', level: 90 },
      { name: 'Redis', level: 87 },
      { name: 'GraphQL', level: 89 },
    ],
  },
  {
    title: 'Cloud & DevOps',
    accent: '#84cc16',
    items: [
      { name: 'AWS', level: 92 },
      { name: 'Docker', level: 95 },
      { name: 'Kubernetes', level: 86 },
      { name: 'Terraform', level: 84 },
      { name: 'GitHub Actions', level: 93 },
      { name: 'Vercel', level: 97 },
    ],
  },
]

const MARQUEE_ITEMS = [
  'React', 'Python', 'PyTorch', 'Next.js', 'LangChain', 'AWS', 'TypeScript',
  'Docker', 'OpenAI', 'Kubernetes', 'FastAPI', 'Three.js', 'TensorFlow',
  'PostgreSQL', 'Redis', 'GraphQL', 'Figma', 'Terraform', 'HuggingFace', 'Vercel',
]

function MarqueeRow({ items, direction = 1, speed = 30 }) {
  const doubled = [...items, ...items]
  return (
    <div style={{ overflow: 'hidden', position: 'relative' }}>
      <div style={{
        display: 'flex',
        gap: '16px',
        width: 'max-content',
        animation: `marquee-${direction > 0 ? 'ltr' : 'rtl'} ${speed}s linear infinite`,
        willChange: 'transform',
      }}>
        {doubled.map((item, i) => (
          <span
            key={i}
            style={{
              padding: '10px 20px',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '999px',
              fontFamily: 'var(--font-mono)',
              fontSize: '13px',
              color: 'var(--text-secondary)',
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function TechSection() {
  const { ref, inView } = useReveal()

  return (
    <section id="tech" ref={ref} style={{
      padding: 'var(--section-pad) 0',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Heading with container */}
      <div className="container" style={{ padding: '0 clamp(20px, 5vw, 80px)', marginBottom: 'clamp(48px, 6vw, 80px)' }}>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          style={{ textAlign: 'center' }}
        >
          <motion.p variants={fadeUp} className="section-label" style={{ justifyContent: 'center' }}>
            Tech Stack
          </motion.p>
          <motion.h2 variants={fadeUp} className="section-title">
            Tools of the <span className="gradient-text">Trade</span>
          </motion.h2>
          <motion.p variants={fadeUp} style={{
            maxWidth: '500px', margin: '0 auto',
            fontSize: '16px', color: 'var(--text-secondary)',
          }}>
            Mastery across the full spectrum — from model training to pixel-perfect deployment.
          </motion.p>
        </motion.div>
      </div>

      {/* Marquee rows */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: 'clamp(48px, 6vw, 80px)' }}>
        <MarqueeRow items={MARQUEE_ITEMS} direction={1} speed={25} />
        <MarqueeRow items={[...MARQUEE_ITEMS].reverse()} direction={-1} speed={30} />
      </div>

      {/* Skill groups */}
      <div className="container" style={{ padding: '0 clamp(20px, 5vw, 80px)' }}>
        <motion.div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '20px',
          }}
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {TECH_GROUPS.map((group, gi) => (
            <motion.div
              key={group.title}
              variants={scaleIn}
              style={{
                padding: '28px',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                borderRadius: '16px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: group.accent, boxShadow: `0 0 10px ${group.accent}` }} />
                <span style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '16px',
                  color: group.accent,
                }}>{group.title}</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {group.items.map((item, ii) => (
                  <div key={item.name}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <span style={{ fontSize: '13px', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>{item.name}</span>
                      <span style={{ fontSize: '11px', color: group.accent, fontFamily: 'var(--font-mono)' }}>{item.level}%</span>
                    </div>
                    <div style={{ height: '2px', background: 'rgba(255,255,255,0.05)', borderRadius: '1px', overflow: 'hidden' }}>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: item.level + '%' } : {}}
                        transition={{ duration: 1, delay: gi * 0.1 + ii * 0.05, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                          height: '100%',
                          background: `linear-gradient(90deg, ${group.accent}, ${group.accent}80)`,
                          borderRadius: '1px',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <style>{`
        @keyframes marquee-ltr {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes marquee-rtl {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </section>
  )
}
