let audioCtx = null

function getCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)()
  return audioCtx
}

/** Short magical click / tap sound */
export function playClick() {
  const ctx = getCtx()
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.type = 'sine'
  osc.frequency.setValueAtTime(800, ctx.currentTime)
  osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.08)
  gain.gain.setValueAtTime(0.15, ctx.currentTime)
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15)
  osc.start(ctx.currentTime)
  osc.stop(ctx.currentTime + 0.15)
}

/** Ambient deliberation hum — returns a stop function */
export function playDeliberation() {
  const ctx = getCtx()
  const now = ctx.currentTime

  // Deep hum
  const osc1 = ctx.createOscillator()
  const gain1 = ctx.createGain()
  osc1.type = 'sine'
  osc1.frequency.setValueAtTime(110, now)
  gain1.gain.setValueAtTime(0.06, now)
  osc1.connect(gain1)
  gain1.connect(ctx.destination)
  osc1.start(now)

  // Slow wavering overtone
  const osc2 = ctx.createOscillator()
  const gain2 = ctx.createGain()
  osc2.type = 'triangle'
  osc2.frequency.setValueAtTime(220, now)
  gain2.gain.setValueAtTime(0.03, now)
  osc2.connect(gain2)
  gain2.connect(ctx.destination)
  osc2.start(now)

  // LFO modulates pitch slightly
  const lfo = ctx.createOscillator()
  const lfoGain = ctx.createGain()
  lfo.type = 'sine'
  lfo.frequency.setValueAtTime(0.5, now)
  lfoGain.gain.setValueAtTime(8, now)
  lfo.connect(lfoGain)
  lfoGain.connect(osc1.frequency)
  lfo.start(now)

  return function stop() {
    const t = ctx.currentTime
    gain1.gain.exponentialRampToValueAtTime(0.001, t + 0.5)
    gain2.gain.exponentialRampToValueAtTime(0.001, t + 0.5)
    osc1.stop(t + 0.6)
    osc2.stop(t + 0.6)
    lfo.stop(t + 0.6)
  }
}

/** House reveal fanfare — ascending arpeggio */
export function playRevealFanfare() {
  const ctx = getCtx()
  const now = ctx.currentTime
  const notes = [523.25, 659.25, 783.99, 1046.5] // C5, E5, G5, C6

  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(freq, now)
    gain.gain.setValueAtTime(0, now + i * 0.12)
    gain.gain.linearRampToValueAtTime(0.12, now + i * 0.12 + 0.05)
    gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.12 + 0.6)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now + i * 0.12)
    osc.stop(now + i * 0.12 + 0.7)
  })

  // Shimmering tail
  const noise = ctx.createOscillator()
  const noiseGain = ctx.createGain()
  noise.type = 'sine'
  noise.frequency.setValueAtTime(2093, now + 0.48)
  noiseGain.gain.setValueAtTime(0.04, now + 0.48)
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 1.5)
  noise.connect(noiseGain)
  noiseGain.connect(ctx.destination)
  noise.start(now + 0.48)
  noise.stop(now + 1.6)
}
