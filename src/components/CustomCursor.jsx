import { useEffect, useRef } from 'react'

/**
 * Tactical cursor: a precise dot plus a lagging targeting ring.
 * Only active for fine pointers; touch devices keep their native behaviour.
 */
export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!fine) return

    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.body.dataset.customCursor = 'true'

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const ringPos = { ...pos }
    let frame = 0
    let visible = false

    const render = () => {
      if (!reduced) {
        ringPos.x += (pos.x - ringPos.x) * 0.16
        ringPos.y += (pos.y - ringPos.y) * 0.16
      } else {
        ringPos.x = pos.x
        ringPos.y = pos.y
      }
      dot.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`
      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`
      frame = requestAnimationFrame(render)
    }

    const show = () => {
      if (visible) return
      visible = true
      dot.style.opacity = '1'
      ring.style.opacity = '1'
    }
    const hide = () => {
      visible = false
      dot.style.opacity = '0'
      ring.style.opacity = '0'
    }

    const onMove = (e) => {
      pos.x = e.clientX
      pos.y = e.clientY
      show()
    }

    const isInteractive = (target) =>
      target instanceof HTMLElement &&
      Boolean(target.closest('a, button, input, textarea, select, label, [data-cursor="hover"]'))

    const onOver = (e) => {
      if (isInteractive(e.target)) ring.classList.add('is-active')
    }
    const onOut = (e) => {
      if (isInteractive(e.target)) ring.classList.remove('is-active')
    }
    const onDown = () => ring.classList.add('is-down')
    const onUp = () => ring.classList.remove('is-down')
    const onLeave = () => hide()

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver, { passive: true })
    document.addEventListener('pointerout', onOut, { passive: true })
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    document.addEventListener('mouseleave', onLeave)

    // Seed with the pointer position when the page loads ahead of a move.
    render()

    return () => {
      cancelAnimationFrame(frame)
      delete document.body.dataset.customCursor
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.removeEventListener('pointerout', onOut)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <div aria-hidden="true">
      <span ref={dotRef} className="cursor-dot" style={{ opacity: 0 }} />
      <span ref={ringRef} className="cursor-ring" style={{ opacity: 0 }} />
    </div>
  )
}
