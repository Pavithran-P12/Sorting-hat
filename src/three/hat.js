import { BufferAttribute, BufferGeometry, CylinderGeometry, DoubleSide, Group, Mesh, Shape, ShapeGeometry } from 'three'

const SIDES = 8
const ROWS = 16
const HEIGHT = 0.66

// The Emberwick hat: eight-sided felt with a bent tip, like the school's roofs.
// It has no face. It thinks with its tip, and with eight small windows in the band.
export function createHat(press) {
  const felt = press.material(0.5)
  const brimMat = press.material(0.36, { side: DoubleSide })
  const bandMat = press.material(0.1)
  const lit = press.material(3, { haze: false, side: DoubleSide })
  const unlit = press.material(0.42, { haze: false, side: DoubleSide })
  const edge = press.contour(0.008)
  const hat = new Group()

  const smooth = new CylinderGeometry(1, 1, 1, SIDES, ROWS, true)
  const rest = smooth.attributes.position.array.slice()
  const index = smooth.index.array
  // Each face gets its own corners, so the felt shows flat folds
  const folded = new BufferGeometry()
  folded.setAttribute('position', new BufferAttribute(new Float32Array(index.length * 3), 3))
  for (const m of [new Mesh(folded, felt), new Mesh(smooth, edge)]) {
    m.frustumCulled = false
    hat.add(m)
  }

  const brim = new CylinderGeometry(0.35, 0.35, 0.022, 32, 1)
  const b = brim.attributes.position
  for (let i = 0; i < b.count; i++) {
    const a = Math.atan2(b.getZ(i), b.getX(i))
    const r = Math.hypot(b.getX(i), b.getZ(i)) / 0.35
    b.setY(i, b.getY(i) + r * (0.022 * Math.sin(a * 3 + 0.6) - 0.018))
  }
  brim.computeVertexNormals()
  hat.add(new Mesh(brim, brimMat), new Mesh(brim, edge))

  const band = new Mesh(new CylinderGeometry(0.181, 0.188, 0.1, SIDES, 1, true), bandMat)
  band.position.y = 0.062
  hat.add(band)

  const pane = new Shape()
  pane.moveTo(-0.024, 0)
  pane.lineTo(-0.024, 0.036)
  pane.quadraticCurveTo(-0.02, 0.06, 0, 0.066)
  pane.quadraticCurveTo(0.02, 0.06, 0.024, 0.036)
  pane.lineTo(0.024, 0)
  pane.closePath()
  const paneGeometry = new ShapeGeometry(pane)
  const panes = Array.from({ length: 8 }, (_, i) => {
    const a = ((i + 0.5) / 8) * Math.PI * 2
    const m = new Mesh(paneGeometry, unlit)
    m.position.set(Math.sin(a) * 0.178, 0.03, Math.cos(a) * 0.178)
    m.rotation.y = a
    hat.add(m)
    return m
  })
  // The three panes that face the camera light up last, where they can be seen
  const order = [3, 4, 2, 5, 1, 6, 7, 0]

  // bendX, bendZ: how far the tip leans. squash: 0 to 1, as the hat lands.
  function pose(bendX, bendZ, squash, lights) {
    const p = smooth.attributes.position
    const lean = Math.hypot(bendX, bendZ)
    const tall = HEIGHT * (1 - squash * 0.28)
    for (let i = 0; i < p.count; i++) {
      const k = Math.min(1, Math.max(0, rest[i * 3 + 1] + 0.5))
      const r = (0.178 * (1 - k) ** 0.72 + 0.008) * (1 + squash * 0.14 * Math.sin(k * Math.PI))
      const c = k ** 2.3
      p.setXYZ(i, rest[i * 3] * r + bendX * c, 0.01 + k * tall - lean * 0.55 * k ** 4, rest[i * 3 + 2] * r + bendZ * c)
    }
    p.needsUpdate = true
    smooth.computeVertexNormals()
    const f = folded.attributes.position
    for (let i = 0; i < index.length; i++) f.setXYZ(i, p.getX(index[i]), p.getY(index[i]), p.getZ(index[i]))
    f.needsUpdate = true
    folded.computeVertexNormals()
    order.forEach((n, i) => { panes[n].material = i < lights ? lit : unlit })
  }

  pose(0.2, 0, 0, 0)
  return { root: hat, pose }
}
