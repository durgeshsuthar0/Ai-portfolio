import { motion } from 'framer-motion'
import { useReveal, staggerContainer, fadeUp, slideLeft, slideRight } from '../hooks/useReveal'
import { useState } from 'react'

export default function ContactSection() {
  const { ref, inView } = useReveal()
  const [form, setForm] = useState({ name: '', email: '', budget: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    // Simulate API call
    await new Promise(r => setTimeout(r, 1500))
    setStatus('sent')
  }

  return (
    <section
      id="contact"
      ref={ref}
      style={{
        padding: 'var(--section-pad) clamp(20px, 5vw, 80px)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* BG */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 80% 60% at 50% 100%, rgba(139,92,246,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          style={{ textAlign: 'center', marginBottom: 'clamp(48px, 6vw, 80px)' }}
        >
          <motion.p variants={fadeUp} className="section-label" style={{ justifyContent: 'center' }}>
            Let's Build Together
          </motion.p>
          <motion.h2 variants={fadeUp} className="section-title">
            Start a <span className="gradient-text">Conversation</span>
          </motion.h2>
          <motion.p variants={fadeUp} style={{
            maxWidth: '520px', margin: '0 auto',
            fontSize: '17px', color: 'var(--text-secondary)',
          }}>
            Have a project in mind? A problem to solve? Or just want to explore what's possible with AI?
          </motion.p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.6fr',
          gap: 'clamp(32px, 5vw, 80px)',
          alignItems: 'start',
        }}
          className="contact-grid"
        >
          {/* LEFT: Info */}
          <motion.div
            variants={slideLeft}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            {/* Status */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '16px 20px',
              background: 'rgba(132,204,22,0.08)',
              border: '1px solid rgba(132,204,22,0.2)',
              borderRadius: '12px',
              marginBottom: '32px',
            }}>
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#84cc16', boxShadow: '0 0 10px #84cc16', animation: 'pulse-glow 2s infinite' }} />
              <span style={{ fontSize: '14px', color: '#84cc16', fontFamily: 'var(--font-mono)' }}>
                Available for new projects
              </span>
            </div>

            {/* Contact info */}
            {[
              {
                icon: '📧',
                label: 'Email',
                value: 'hello@neuralarc.dev',
                href: 'mailto:hello@neuralarc.dev',
              },
              {
                icon: '💼',
                label: 'LinkedIn',
                value: 'linkedin.com/in/neuralarc',
                href: '#',
              },
              {
                icon: '🐙',
                label: 'GitHub',
                value: 'github.com/neuralarc',
                href: '#',
              },
            ].map(item => (
              <a
                key={item.label}
                href={item.href}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  padding: '16px',
                  borderRadius: '12px',
                  marginBottom: '12px',
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-card)',
                  transition: 'all 0.2s',
                  textDecoration: 'none',
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--border-glow)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border-subtle)'}
              >
                <span style={{ fontSize: '20px' }}>{item.icon}</span>
                <div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginBottom: '2px' }}>
                    {item.label}
                  </div>
                  <div style={{ fontSize: '14px', color: 'var(--accent-cyan)' }}>{item.value}</div>
                </div>
              </a>
            ))}

            {/* Response time */}
            <div style={{
              padding: '16px 20px',
              borderRadius: '12px',
              border: '1px solid var(--border-subtle)',
              marginTop: '24px',
            }}>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginBottom: '8px' }}>
                TYPICAL RESPONSE TIME
              </div>
              <div style={{ fontSize: '24px', fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--accent-cyan)' }}>
                &lt; 4 hours
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Form */}
          <motion.div
            variants={slideRight}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            {status === 'sent' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{
                  padding: '60px 40px',
                  background: 'var(--bg-card)',
                  border: '1px solid rgba(0,245,255,0.2)',
                  borderRadius: '20px',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '48px', marginBottom: '20px' }}>✦</div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 700, color: 'var(--accent-cyan)', marginBottom: '16px' }}>
                  Message Received
                </h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                  Thank you for reaching out. I'll review your project and get back to you within 4 hours.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} style={{
                padding: 'clamp(24px, 3vw, 40px)',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                borderRadius: '20px',
                display: 'flex',
                flexDirection: 'column',
                gap: '20px',
              }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }} className="form-row">
                  <div>
                    <label style={labelStyle}>Your Name</label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Alex Johnson"
                      required
                      style={inputStyle}
                      onFocus={e => e.target.style.borderColor = 'rgba(0,245,255,0.4)'}
                      onBlur={e => e.target.style.borderColor = 'var(--border-subtle)'}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Email Address</label>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="alex@company.com"
                      required
                      style={inputStyle}
                      onFocus={e => e.target.style.borderColor = 'rgba(0,245,255,0.4)'}
                      onBlur={e => e.target.style.borderColor = 'var(--border-subtle)'}
                    />
                  </div>
                </div>

                <div>
                  <label style={labelStyle}>Project Budget</label>
                  <select
                    name="budget"
                    value={form.budget}
                    onChange={handleChange}
                    style={{ ...inputStyle, cursor: 'pointer' }}
                  >
                    <option value="" style={{ background: '#0d1320' }}>Select budget range</option>
                    {['$5K – $15K', '$15K – $50K', '$50K – $150K', '$150K+', 'Equity / Co-founder'].map(b => (
                      <option key={b} value={b} style={{ background: '#0d1320' }}>{b}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={labelStyle}>Tell Me About Your Project</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Describe your idea, the problem you're solving, and what success looks like..."
                    required
                    rows={5}
                    style={{
                      ...inputStyle,
                      resize: 'vertical',
                      minHeight: '120px',
                      lineHeight: 1.6,
                    }}
                    onFocus={e => e.target.style.borderColor = 'rgba(0,245,255,0.4)'}
                    onBlur={e => e.target.style.borderColor = 'var(--border-subtle)'}
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={status === 'sending'}
                  className="btn btn--primary"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  style={{ width: '100%', justifyContent: 'center', fontSize: '16px', padding: '16px' }}
                >
                  {status === 'sending' ? (
                    <>
                      <span style={{ animation: 'spin-slow 1s linear infinite', display: 'inline-block' }}>◎</span>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 2L11 13M22 2L15 22 11 13 2 9l20-7z"/>
                      </svg>
                    </>
                  )}
                </motion.button>

                <p style={{ fontSize: '12px', color: 'var(--text-muted)', textAlign: 'center', fontFamily: 'var(--font-mono)' }}>
                  🔒 Your info is private. No spam. Ever.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; }
          .form-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

const labelStyle = {
  display: 'block',
  fontSize: '12px',
  fontFamily: 'var(--font-mono)',
  color: 'var(--text-muted)',
  letterSpacing: '0.08em',
  marginBottom: '8px',
  textTransform: 'uppercase',
}

const inputStyle = {
  width: '100%',
  padding: '13px 16px',
  background: 'rgba(255,255,255,0.03)',
  border: '1px solid var(--border-subtle)',
  borderRadius: '10px',
  color: 'var(--text-primary)',
  fontFamily: 'var(--font-body)',
  fontSize: '15px',
  outline: 'none',
  transition: 'border-color 0.2s',
}
