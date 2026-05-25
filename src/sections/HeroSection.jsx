import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const ROLES = ['AI Engineer', 'Full-Stack Developer', 'UI/UX Architect', 'ML Specialist', 'Creative Technologist']

function TypewriterLoop({ words }) {
  const [index, setIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [phase, setPhase] = useState('typing') // typing | pausing | erasing

  useEffect(() => {
    const word = words[index]
    let timeout

    if (phase === 'typing') {
      if (displayed.length < word.length) {
        timeout = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), 60)
      } else {
        timeout = setTimeout(() => setPhase('pausing'), 1800)
      }
    } else if (phase === 'pausing') {
      timeout = setTimeout(() => setPhase('erasing'), 400)
    } else if (phase === 'erasing') {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35)
      } else {
        setIndex((index + 1) % words.length)
        setPhase('typing')
      }
    }

    return () => clearTimeout(timeout)
  }, [displayed, phase, index, words])

  return (
    <span style={{ color: 'var(--accent-cyan)' }}>
      {displayed}
      <span style={{
        display: 'inline-block',
        width: '3px',
        height: '1em',
        background: 'var(--accent-cyan)',
        marginLeft: '4px',
        verticalAlign: 'text-bottom',
        animation: 'blink 1s step-end infinite',
      }} />
    </span>
  )
}

export default function HeroSection() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -120])
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -250])
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -60])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  const [mouseX, setMouseX] = useState(0)
  const [mouseY, setMouseY] = useState(0)

  useEffect(() => {
    const onMouse = (e) => {
      setMouseX((e.clientX / window.innerWidth - 0.5) * 20)
      setMouseY((e.clientY / window.innerHeight - 0.5) * 20)
    }
    window.addEventListener('mousemove', onMouse)
    return () => window.removeEventListener('mousemove', onMouse)
  }, [])

  return (
    <section
      ref={containerRef}
      id="home"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        padding: '120px clamp(20px, 5vw, 80px) 80px',
      }}
    >
      {/* Radial gradient BG */}
      <motion.div style={{ y: y3, opacity }} className="hero-bg-orbs">
        <div style={{
          position: 'absolute',
          top: '-20%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '900px',
          height: '600px',
          background: 'radial-gradient(ellipse, rgba(139,92,246,0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute',
          top: '30%',
          right: '-10%',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(ellipse, rgba(0,245,255,0.07) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute',
          bottom: '10%',
          left: '-5%',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(ellipse, rgba(244,63,94,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
      </motion.div>

      {/* Grid bg */}
      <div className="grid-bg" style={{
        position: 'absolute', inset: 0,
        maskImage: 'radial-gradient(ellipse 80% 80% at center, black 0%, transparent 80%)',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '60px',
          alignItems: 'center',
        }}
          className="hero-grid"
        >
          {/* LEFT CONTENT */}
          <motion.div style={{ y: y1 }}>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              style={{ marginBottom: '28px' }}
            >
              <span className="tag tag--cyan">
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent-cyan)', animation: 'pulse-glow 2s infinite' }} />
                Available for Projects
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontSize: 'clamp(42px, 6vw, 88px)',
                fontWeight: 800,
                lineHeight: 1.02,
                marginBottom: '16px',
                letterSpacing: '-0.04em',
              }}
            >
              Building the
              <br />
              <span className="gradient-text">Future</span> with
              <br />
              Intelligence
            </motion.h1>

            {/* Typewriter role */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'clamp(16px, 2vw, 22px)',
                marginBottom: '28px',
                color: 'var(--text-secondary)',
              }}
            >
              I'm a <TypewriterLoop words={ROLES} />
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              style={{
                fontSize: '17px',
                color: 'var(--text-secondary)',
                lineHeight: 1.7,
                maxWidth: '480px',
                marginBottom: '40px',
              }}
            >
              Crafting AI-powered digital experiences that push the boundaries of what's possible. 
              From neural interfaces to intelligent automation — I turn your vision into reality.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85 }}
              style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}
            >
              <a href="#work" className="btn btn--primary"
                onClick={e => { e.preventDefault(); document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' }) }}
              >
                View My Work
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
              <a href="#contact" className="btn btn--ghost"
                onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
              >
                Let's Talk
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              style={{
                display: 'flex',
                gap: '40px',
                marginTop: '56px',
                paddingTop: '40px',
                borderTop: '1px solid var(--border-subtle)',
              }}
            >
              {[
                { num: '50+', label: 'Projects Delivered' },
                { num: '98%', label: 'Client Satisfaction' },
                { num: '5Y+', label: 'Experience' },
              ].map(stat => (
                <div key={stat.label}>
                  <div style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '32px',
                    fontWeight: 800,
                    color: 'var(--accent-cyan)',
                    lineHeight: 1,
                    marginBottom: '6px',
                  }}>{stat.num}</div>
                  <div style={{ fontSize: '13px', color: 'var(--text-muted)', letterSpacing: '0.05em' }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* RIGHT — 3D Floating Card */}
          <motion.div
            style={{
              y: y2,
              perspective: '1000px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              animate={{
                rotateY: mouseX * 0.5,
                rotateX: -mouseY * 0.5,
              }}
              transition={{ type: 'spring', stiffness: 100, damping: 30 }}
              style={{
                width: '100%',
                maxWidth: '480px',
                aspectRatio: '4/5',
                position: 'relative',
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Main card */}
              <div
                className="glass-card glow-violet"
                style={{
                  width: '100%',
                  height: '100%',
                  padding: '40px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* Top decoration */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: '8px', letterSpacing: '0.1em' }}>NEURAL.ARC // v2.4.1</div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 700 }}>AI Architect</div>
                  </div>
                  <div style={{
                    width: 48, height: 48,
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, rgba(0,245,255,0.2), rgba(139,92,246,0.2))',
                    border: '1px solid rgba(0,245,255,0.3)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="#00f5ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>

                {/* Center visualization */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', padding: '24px 0' }}>
                  {[
                    { label: 'Machine Learning', value: 95, color: '#00f5ff' },
                    { label: 'Full-Stack Dev', value: 92, color: '#8b5cf6' },
                    { label: 'UI/UX Design', value: 88, color: '#f43f5e' },
                    { label: 'Cloud & DevOps', value: 85, color: '#f59e0b' },
                  ].map((skill, i) => (
                    <div key={skill.label}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                        <span style={{ fontSize: '13px', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>{skill.label}</span>
                        <span style={{ fontSize: '13px', color: skill.color, fontFamily: 'var(--font-mono)' }}>{skill.value}%</span>
                      </div>
                      <div style={{ height: '3px', background: 'rgba(255,255,255,0.06)', borderRadius: '2px', overflow: 'hidden' }}>
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: skill.value + '%' }}
                          transition={{ duration: 1.2, delay: 0.8 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                          style={{
                            height: '100%',
                            background: skill.color,
                            borderRadius: '2px',
                            boxShadow: `0 0 10px ${skill.color}80`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bottom */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingTop: '20px',
                  borderTop: '1px solid var(--border-subtle)',
                }}>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    {['#00f5ff', '#8b5cf6', '#f43f5e'].map(c => (
                      <div key={c} style={{ width: 8, height: 8, borderRadius: '50%', background: c, boxShadow: `0 0 8px ${c}` }} />
                    ))}
                  </div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>
                    neural@arc.dev
                  </span>
                </div>

                {/* BG decoration */}
                <div style={{
                  position: 'absolute',
                  bottom: '-60px',
                  right: '-60px',
                  width: '200px',
                  height: '200px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)',
                  pointerEvents: 'none',
                }} />
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  position: 'absolute',
                  top: '-20px',
                  right: '-30px',
                  padding: '10px 18px',
                  background: 'rgba(0,245,255,0.1)',
                  border: '1px solid rgba(0,245,255,0.3)',
                  borderRadius: '12px',
                  backdropFilter: 'blur(10px)',
                  fontSize: '13px',
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--accent-cyan)',
                  whiteSpace: 'nowrap',
                }}
              >
                ✦ 50+ Projects
              </motion.div>

              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                style={{
                  position: 'absolute',
                  bottom: '-20px',
                  left: '-30px',
                  padding: '10px 18px',
                  background: 'rgba(139,92,246,0.1)',
                  border: '1px solid rgba(139,92,246,0.3)',
                  borderRadius: '12px',
                  backdropFilter: 'blur(10px)',
                  fontSize: '13px',
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--accent-violet)',
                  whiteSpace: 'nowrap',
                }}
              >
                ◆ AI Expert
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          style={{
            position: 'absolute',
            bottom: '-40px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', letterSpacing: '0.1em' }}>SCROLL</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{
              width: '1px',
              height: '48px',
              background: 'linear-gradient(to bottom, var(--accent-cyan), transparent)',
            }}
          />
        </motion.div>
      </div>

      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
