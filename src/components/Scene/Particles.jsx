import { memo } from 'react'

// How each particle style moves and looks. Positions come from a fixed
// pseudo-random sequence so they stay put between renders.
const STYLES = {
  candles: { count: 18, motion: 'float', color: '#ffd27a', size: [2, 4], glow: true },
  dust: { count: 22, motion: 'float', color: '#ffcf9a', size: [1, 3] },
  drips: { count: 16, motion: 'fall', color: '#8affc8', size: [1, 3], fast: true },
  mist: { count: 7, motion: 'mist', color: '#cfe3ff', size: [180, 320] },
  blueEmbers: { count: 26, motion: 'rise', color: '#8fd8ff', size: [2, 4], glow: true },
  orbs: { count: 14, motion: 'float', color: '#bfe3ff', size: [3, 7], glow: true },
  bubbles: { count: 18, motion: 'rise', color: '#c8ff8a', size: [3, 8], ring: true },
  snow: { count: 34, motion: 'fall', color: '#ffffff', size: [2, 5] },
  embers: { count: 28, motion: 'rise', color: '#ffb066', size: [2, 4], glow: true },
  stars: { count: 30, motion: 'twinkle', color: '#ffffff', size: [1, 3], glow: true },
  motes: { count: 22, motion: 'float', color: '#ffe7a0', size: [2, 5], glow: true },
}

function rand(seed) {
  const x = Math.sin(seed * 9301 + 49297) * 233280
  return x - Math.floor(x)
}

function Particles({ type }) {
  const style = STYLES[type]
  if (!style) return null
  const [min, max] = style.size

  return (
    <div className={`particles particles-${style.motion}`} aria-hidden="true">
      {Array.from({ length: style.count }, (_, i) => {
        const size = min + rand(i + 1) * (max - min)
        const duration = style.motion === 'mist' ? 24 + rand(i + 3) * 16
          : style.fast ? 2.5 + rand(i + 3) * 2
          : 7 + rand(i + 3) * 8
        return (
          <span
            key={i}
            className={`particle${style.glow ? ' glow' : ''}${style.ring ? ' ring' : ''}`}
            style={{
              '--x': `${rand(i + 7) * 100}%`,
              '--y': `${rand(i + 11) * 100}%`,
              '--size': `${size}px`,
              '--color': style.color,
              '--drift': `${(rand(i + 5) - 0.5) * 80}px`,
              '--duration': `${duration}s`,
              '--delay': `${-rand(i + 13) * duration}s`,
            }}
          />
        )
      })}
    </div>
  )
}

export default memo(Particles)
