'use client'
import { useEffect, useRef } from 'react'

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const mouse = useRef({ x: 0, y: 0 })
  const ring = useRef({ x: 0, y: 0 })

  useEffect(() => {
    // Track mouse position and move the dot instantly
    const move = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY }
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX + 'px'
        cursorRef.current.style.top = e.clientY + 'px'
      }
    }
    document.addEventListener('mousemove', move)

    // The ring animates on a slight delay — creates the "lagging" effect
    const animate = () => {
      ring.current.x += (mouse.current.x - ring.current.x) * 0.12
      ring.current.y += (mouse.current.y - ring.current.y) * 0.12
      if (ringRef.current) {
        ringRef.current.style.left = ring.current.x + 'px'
        ringRef.current.style.top = ring.current.y + 'px'
      }
      requestAnimationFrame(animate)
    }
    animate()

    // Cursor grows when hovering over clickable elements
    const grow = () => {
      if (cursorRef.current)
        cursorRef.current.style.transform = 'translate(-50%,-50%) scale(2.5)'
      if (ringRef.current) {
        ringRef.current.style.opacity = '0.2'
        ringRef.current.style.transform = 'translate(-50%,-50%) scale(1.5)'
      }
    }
    const shrink = () => {
      if (cursorRef.current)
        cursorRef.current.style.transform = 'translate(-50%,-50%) scale(1)'
      if (ringRef.current) {
        ringRef.current.style.opacity = '0.5'
        ringRef.current.style.transform = 'translate(-50%,-50%) scale(1)'
      }
    }

    document.querySelectorAll('a, button').forEach(el => {
      el.addEventListener('mouseenter', grow)
      el.addEventListener('mouseleave', shrink)
    })

    // Cleanup when component unmounts
    return () => document.removeEventListener('mousemove', move)
  }, [])

  return (
    <>
      <div ref={cursorRef} className="cursor" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  )
}