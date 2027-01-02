import { BoxGeometry, CapsuleGeometry, CylinderGeometry, DoubleSide, Group, Mesh, SphereGeometry, TorusGeometry } from 'three'
import { createWandModel } from './wandModel'

const THIGH = 0.43
const SHIN = 0.42
const SWING = 0.46
// Ground covered by one full cycle, so the planted foot does not slide
const CYCLE = 4 * (THIGH + SHIN) * Math.sin(SWING)

// The new student: short cape, satchel, hair tied up in a knot. Faces -z.
export function createStudent(press) {
  const dark = press.material(0.3)
  const mid = press.material(0.66)
  const pale = press.material(1.05)
  const cloth = press.material(0.42, { side: DoubleSide })
  const edge = press.contour(0.012)

  const part = (geometry, mat, parent, x = 0, y = 0, z = 0) => {
    const g = new Group()
    g.add(new Mesh(geometry, mat), new Mesh(geometry, edge))
    g.position.set(x, y, z)
    parent.add(g)
    return g
  }
  const joint = (parent, x, y, z) => {
    const g = new Group()
    g.position.set(x, y, z)
    parent.add(g)
    return g
  }

  const root = new Group()
  const hips = joint(root, 0, THIGH + SHIN, 0)

  const legs = [-1, 1].map((side) => {
    const thigh = joint(hips, side * 0.1, 0, 0)
    part(new CapsuleGeometry(0.075, THIGH - 0.1, 4, 10), dark, thigh, 0, -THIGH / 2, 0)
    const knee = joint(thigh, 0, -THIGH, 0)
    part(new CapsuleGeometry(0.06, SHIN - 0.14, 4, 10), dark, knee, 0, -SHIN / 2, 0)
    part(new BoxGeometry(0.11, 0.09, 0.25), dark, knee, 0, -SHIN + 0.045, -0.05)
    return { thigh, knee }
  })

  const chest = joint(hips, 0, 0, 0)
  part(new CylinderGeometry(0.16, 0.19, 0.56, 14), mid, chest, 0, 0.27, 0)
  part(new CylinderGeometry(0.05, 0.06, 0.12, 10), pale, chest, 0, 0.6, 0)

  const capeGeometry = new CylinderGeometry(0.14, 0.34, 0.82, 22, 8, true)
  const cape = part(capeGeometry, cloth, chest, 0, 0.18, 0.02)
  const capeRest = capeGeometry.attributes.position.array.slice()
  part(new TorusGeometry(0.13, 0.045, 8, 18).rotateX(Math.PI / 2), pale, chest, 0, 0.58, 0.01)

  const head = joint(chest, 0, 0.76, 0)
  part(new SphereGeometry(0.125, 18, 14), pale, head)
  const hair = part(new SphereGeometry(0.14, 18, 14), dark, head, 0, 0.03, 0.035)
  hair.scale.set(1, 1, 0.95)
  part(new SphereGeometry(0.065, 12, 10), dark, head, 0, 0.17, 0.08)

  // Two printed marks for eyes, and brows above them
  const eyes = [-1, 1].map((side) => {
    const eye = new Mesh(new SphereGeometry(0.014, 10, 8), dark)
    eye.position.set(side * 0.045, -0.02, -0.116)
    const brow = new Mesh(new BoxGeometry(0.04, 0.007, 0.01), dark)
    brow.position.set(side * 0.047, 0.018, -0.118)
    brow.rotation.z = side * -0.12
    head.add(eye, brow)
    return eye
  })

  const satchel = part(new BoxGeometry(0.1, 0.22, 0.28), pale, hips, -0.33, 0.03, 0.02)
  satchel.rotation.z = -0.08

  const arms = [-1, 1].map((side) => {
    const shoulder = joint(chest, side * 0.2, 0.5, 0)
    part(new CapsuleGeometry(0.05, 0.2, 4, 8), mid, shoulder, 0, -0.14, 0)
    const elbow = joint(shoulder, 0, -0.28, 0)
    part(new CapsuleGeometry(0.042, 0.18, 4, 8), mid, elbow, 0, -0.12, 0)
    part(new SphereGeometry(0.05, 10, 8), pale, elbow, 0, -0.27, 0)
    return { shoulder, elbow }
  })

  // The same wand the visitor holds in the quiz. Its model points its tip at the origin.
  const wand = createWandModel(press, 0.006)
  wand.scale.setScalar(0.0019)
  wand.rotation.z = Math.PI / 2
  wand.position.set(0, -0.66, 0)
  arms[1].elbow.add(wand)

  // distance: metres walked. stride: 0 standing, 1 walking. raise: 0 to 1, wand up.
  function pose(distance, stride, raise, time) {
    const phase = (distance / CYCLE) * Math.PI * 2
    legs.forEach((leg, i) => {
      const p = phase + i * Math.PI
      leg.thigh.rotation.x = SWING * Math.cos(p) * stride
      leg.knee.rotation.x = -0.95 * Math.max(0, -Math.sin(p)) * stride
    })
    hips.position.y = (THIGH + SHIN) * Math.cos(SWING * Math.cos(phase) * stride)
    hips.rotation.y = 0.07 * Math.cos(phase) * stride
    chest.rotation.x = -0.05 * stride
    chest.rotation.y = -0.12 * Math.cos(phase) * stride
    head.rotation.y = 0.05 * Math.cos(phase) * stride
    head.rotation.x = 0.08 * raise

    arms[0].shoulder.rotation.x = -0.5 * Math.cos(phase) * stride
    arms[0].elbow.rotation.x = 0.3
    arms[1].shoulder.rotation.x = 0.4 * Math.cos(phase) * stride * (1 - raise) + 2.15 * raise
    arms[1].elbow.rotation.x = 0.35 + 0.15 * raise
    arms[1].shoulder.rotation.z = 0.12 + 0.4 * raise

    const a = capeGeometry.attributes.position
    for (let i = 0; i < a.count; i++) {
      const x = capeRest[i * 3]
      const y = capeRest[i * 3 + 1]
      const z = capeRest[i * 3 + 2]
      const t = (0.41 - y) / 0.82
      const fold = 1 + 0.09 * t * Math.sin(Math.atan2(z, x) * 7)
      const sway = Math.sin(phase * 2 - t * 2.4) * 0.035 * stride + Math.sin(time * 1.7 - t * 2) * 0.012
      a.setXYZ(i, x * fold, y, z * fold + t * t * (0.1 * stride + sway))
    }
    a.needsUpdate = true
    capeGeometry.computeVertexNormals()
    cape.rotation.x = 0
  }

  // 1 is open, near 0 is a blink
  const setEyes = (open) => eyes.forEach((e) => { e.scale.y = open })

  return { root, head, pose, setEyes, cycle: CYCLE }
}
