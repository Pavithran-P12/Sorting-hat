import { BufferAttribute, BufferGeometry, DoubleSide, Group, Mesh, MeshBasicMaterial, OrthographicCamera, Scene, WebGLRenderer } from 'three'
import { createPress, disposeScene } from './ink'
import { createWandModel, WAND_LENGTH } from './wandModel'

const TRAIL = 22
const TRAIL_MS = 260
const CAST_MS = 380

// The visitor's wand. One unit is one CSS pixel. The tip sits on the pointer and
// the grip hangs back towards an unseen hand below the screen, so it turns in
// depth as it moves. It only draws while something is moving.
export function createWand(holder, { paper, ink, still }) {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true })
  renderer.setClearColor(0x000000, 0)
  holder.appendChild(renderer.domElement)
  const press = createPress(paper, ink)
  const scene = new Scene()
  const camera = new OrthographicCamera(0, 1, 0, -1, -1000, 1000)
  const wand = new Group()
  wand.rotation.order = 'ZYX'
  wand.add(createWandModel(press, 0.0027))
  scene.add(wand)

  const trailGeometry = new BufferGeometry()
  const verts = new BufferAttribute(new Float32Array(TRAIL * 2 * 3), 3)
  trailGeometry.setAttribute('position', verts)
  trailGeometry.setIndex(Array.from({ length: TRAIL - 1 }, (_, i) => [i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2]).flat())
  const trailMaterial = new MeshBasicMaterial({ side: DoubleSide })
  trailMaterial.color = press.shared.uInk.value
  const trail = new Mesh(trailGeometry, trailMaterial)
  trail.frustumCulled = false
  scene.add(trail)

  let w = 1
  let h = 1
  let scale = 1
  let frame = 0
  let last = 0
  let castAt = -1e4
  let restTimer = 0
  const tip = { x: 0, y: 0 }
  const target = { x: 0, y: 0, direct: false }
  const hand = { x: 0, y: 0, vx: 0, vy: 0 }
  let points = []

  const handRest = () => ({ x: w * 0.3 + tip.x * 0.62 + 90 * scale, y: Math.max(h + 30, tip.y + 120) })

  function resize() {
    w = window.innerWidth
    h = window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    renderer.setPixelRatio(dpr)
    renderer.setSize(w, h)
    camera.right = w
    camera.bottom = -h
    camera.updateProjectionMatrix()
    press.shared.uPitch.value = 3.2 * dpr
    scale = w < 700 ? 0.72 : 1
    wake()
  }

  function tick(now) {
    frame = 0
    const dt = Math.min(0.04, (now - last) / 1000 || 0.016)
    last = now

    const follow = target.direct || still ? 1 : 1 - Math.exp(-dt * 16)
    tip.x += (target.x - tip.x) * follow
    tip.y += (target.y - tip.y) * follow

    // The hand trails the tip on a soft spring
    const home = handRest()
    if (still) Object.assign(hand, home)
    else {
      for (const a of ['x', 'y']) {
        const va = `v${a}`
        hand[va] += ((home[a] - hand[a]) * 170 - hand[va] * 19) * dt
        hand[a] += hand[va] * dt
      }
    }

    const cast = clamp01((now - castAt) / CAST_MS)
    const flick = still ? 0 : Math.sin(cast * Math.PI * 2) * (1 - cast)
    const dx = hand.x - tip.x
    const dy = hand.y - tip.y
    const length = WAND_LENGTH * scale
    const shown = Math.min(0.97, Math.max(0.5, Math.hypot(dx, dy) / (length * 1.9)))
    wand.scale.setScalar(scale)
    wand.position.set(tip.x, -tip.y, 0)
    wand.rotation.set(tip.x * 0.006, -Math.acos(shown), Math.atan2(-dy, dx) + flick * 0.5)

    if (!still) {
      const lastPoint = points[points.length - 1]
      if (!lastPoint || Math.hypot(lastPoint.x - tip.x, lastPoint.y - tip.y) > 3) points.push({ x: tip.x, y: tip.y, t: now })
      points = points.filter((p) => now - p.t < TRAIL_MS).slice(-TRAIL)
    }
    drawTrail(now)
    renderer.render(scene, camera)

    const moving = points.length > 1 || cast < 1 || Math.hypot(target.x - tip.x, target.y - tip.y) > 0.3
      || Math.abs(hand.vx) + Math.abs(hand.vy) > 2 || Math.hypot(home.x - hand.x, home.y - hand.y) > 0.5
    if (moving) wake()
  }

  // One brush stroke of ink behind the tip, thinning as it dries
  function drawTrail(now) {
    trail.visible = points.length > 1
    if (!trail.visible) return
    for (let i = 0; i < TRAIL; i++) {
      const n = Math.min(i, points.length - 1)
      const p = points[n]
      const a = points[Math.max(0, n - 1)]
      const b = points[Math.min(points.length - 1, n + 1)]
      const l = Math.hypot(b.x - a.x, b.y - a.y) || 1
      const r = 2.6 * scale * Math.max(0, 1 - (now - p.t) / TRAIL_MS)
      const nx = (-(b.y - a.y) / l) * r
      const ny = ((b.x - a.x) / l) * r
      verts.setXYZ(i * 2, p.x + nx, -(p.y + ny), -300)
      verts.setXYZ(i * 2 + 1, p.x - nx, -(p.y - ny), -300)
    }
    verts.needsUpdate = true
  }

  // Out of the way of the answers, in the lower right corner
  function rest() {
    target.x = w * 0.88
    target.y = h - 64
    target.direct = false
    wake()
  }

  function wake() {
    if (!frame) frame = requestAnimationFrame(tick)
  }

  resize()
  rest()
  tip.x = target.x
  tip.y = target.y
  Object.assign(hand, handRest())

  return {
    resize,
    // direct: a mouse, so the tip must sit exactly on the pointer
    moveTo(x, y, direct) {
      clearTimeout(restTimer)
      target.x = x
      target.y = y
      target.direct = direct
      wake()
    },
    cast() {
      castAt = performance.now()
      // Touch and keyboard leave no pointer behind, so the wand goes back to rest
      clearTimeout(restTimer)
      if (!target.direct) restTimer = setTimeout(rest, 800)
      wake()
    },
    setColors(nextPaper, nextInk) {
      press.shared.uPaper.value.set(nextPaper)
      press.shared.uInk.value.set(nextInk)
      wake()
    },
    dispose() {
      cancelAnimationFrame(frame)
      clearTimeout(restTimer)
      disposeScene(scene)
      trailMaterial.dispose()
      press.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      renderer.domElement.remove()
    },
  }
}

const clamp01 = (x) => Math.min(1, Math.max(0, x))
