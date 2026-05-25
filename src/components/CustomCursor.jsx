import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [hovering, setHovering] = useState(false)
  const [clicking, setClicking] = useState(false)

  useEffect(() => {
    let animFrame
    let mouseX = 0, mouseY = 0
    let ringX = 0, ringY = 0

    const onMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      if (dotRef.current) {
        dotRef.current.style.left = mouseX - 6 + 'px'
        dotRef.current.style.top = mouseY - 6 + 'px'
      }
    }

    const animate = () => {
      ringX += (mouseX - ringX) * 0.12
      ringY += (mouseY - ringY) * 0.12
      if (ringRef.current) {
        ringRef.current.style.left = ringX - 20 + 'px'
        ringRef.current.style.top = ringY - 20 + 'px'
      }
      animFrame = requestAnimationFrame(animate)
    }

    const onEnter = (e) => {
      if (e.target.closest('a, button, [data-cursor]')) setHovering(true)
    }
    const onLeave = (e) => {
      if (e.target.closest('a, button, [data-cursor]')) setHovering(false)
    }

    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseover', onEnter)
    document.addEventListener('mouseout', onLeave)
    document.addEventListener('mousedown', () => setClicking(true))
    document.addEventListener('mouseup', () => setClicking(false))
    animFrame = requestAnimationFrame(animate)

    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onEnter)
      document.removeEventListener('mouseout', onLeave)
      cancelAnimationFrame(animFrame)
    }
  }, [])

  return (
    <>
      <div
        ref={dotRef}
        className="custom-cursor"
        style={{
          transform: `scale(${clicking ? 0.5 : hovering ? 1.5 : 1})`,
          background: hovering ? '#8b5cf6' : '#00f5ff',
        }}
      />
      <div
        ref={ringRef}
        className="custom-cursor-ring"
        style={{
          transform: `scale(${hovering ? 1.8 : 1})`,
          borderColor: hovering ? 'rgba(139,92,246,0.5)' : 'rgba(0,245,255,0.4)',
          opacity: clicking ? 0.4 : 1,
        }}
      />
    </>
  )
}
