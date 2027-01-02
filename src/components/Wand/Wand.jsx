import { useEffect, useImperativeHandle, useRef } from 'react'
import './Wand.css'

// The wand layer. It never takes clicks: the real answer buttons sit underneath,
// so mouse, touch, keyboard and screen readers all keep working.
export default function Wand({ ref, paper, ink, onReady }) {
  const holder = useRef(null)
  const wand = useRef(null)
  const colors = useRef([paper, ink])

  useImperativeHandle(ref, () => ({ cast: () => wand.current?.cast() }), [])

  useEffect(() => {
    colors.current = [paper, ink]
    wand.current?.setColors(paper, ink)
  }, [paper, ink])

  useEffect(() => {
    let gone = false
    let seen = null
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const onPointer = (e) => {
      seen = [e.clientX, e.clientY, e.pointerType === 'mouse']
      wand.current?.moveTo(...seen)
    }
    // Keyboard: the wand points at whichever answer has focus
    const onFocus = (e) => {
      if (!e.target.matches?.('.answer-btn:focus-visible')) return
      const r = e.target.getBoundingClientRect()
      wand.current?.moveTo(r.left + 20, r.top + r.height / 2, false)
    }
    const onResize = () => wand.current?.resize()

    window.addEventListener('pointermove', onPointer)
    window.addEventListener('pointerdown', onPointer)
    window.addEventListener('focusin', onFocus)
    window.addEventListener('resize', onResize)

    import('../../three/wand')
      .then(({ createWand }) => {
        if (gone) return
        wand.current = createWand(holder.current, { paper: colors.current[0], ink: colors.current[1], still })
        if (seen) wand.current.moveTo(...seen)
        onReady()
      })
      // No WebGL: the normal cursor stays and the quiz works as before
      .catch(() => {})

    return () => {
      gone = true
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('pointerdown', onPointer)
      window.removeEventListener('focusin', onFocus)
      window.removeEventListener('resize', onResize)
      wand.current?.dispose()
      wand.current = null
    }
  }, [onReady])

  return <div className="wand" ref={holder} aria-hidden="true" />
}
