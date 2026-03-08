'use client'
import { useEffect, useRef } from 'react'

export default function CursorEffect() {
  const cursorRef = useRef(null)
  const ringRef = useRef(null)
  const rx = useRef(0)
  const ry = useRef(0)
  const cx = useRef(0)
  const cy = useRef(0)
  const rafRef = useRef(null)

  useEffect(() => {
    const cursor = cursorRef.current
    const ring = ringRef.current
    if (!cursor || !ring) return

    const onMove = (e) => {
      cx.current = e.clientX
      cy.current = e.clientY
      cursor.style.left = e.clientX + 'px'
      cursor.style.top = e.clientY + 'px'
    }

    const animate = () => {
      rx.current += (cx.current - rx.current) * 0.12
      ry.current += (cy.current - ry.current) * 0.12
      ring.style.left = rx.current + 'px'
      ring.style.top = ry.current + 'px'
      rafRef.current = requestAnimationFrame(animate)
    }

    const onEnter = () => {
      cursor.classList.add('large')
      ring.classList.add('large')
    }
    const onLeave = () => {
      cursor.classList.remove('large')
      ring.classList.remove('large')
    }

    document.addEventListener('mousemove', onMove)
    rafRef.current = requestAnimationFrame(animate)

    const interactables = document.querySelectorAll('a, button')
    interactables.forEach(el => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })

    return () => {
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <>
      <div ref={cursorRef} className="cursor" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
    </>
  )
}
