import { CylinderGeometry, Group, Mesh, SphereGeometry, TorusGeometry } from 'three'

export const WAND_LENGTH = 260

// An original wand: a six-sided twisted shaft, a pale collar, and an open ring
// at the end of the grip. The tip sits at the origin and the wand runs along +x.
export function createWandModel(press, contourWidth) {
  const dark = press.material(0.5, { haze: false })
  const pale = press.material(1.1, { haze: false })
  const edge = press.contour(contourWidth * (1 / 0.0019))
  const g = new Group()
  const add = (geometry, mat, x) => {
    geometry.rotateZ(-Math.PI / 2)
    const m = new Group()
    m.add(new Mesh(geometry, mat), new Mesh(geometry, edge))
    m.position.x = x
    g.add(m)
  }

  // After the turn, the cylinder's top end faces +x, towards the grip
  const shaft = new CylinderGeometry(5.5, 1.8, 170, 6, 40)
  const p = shaft.attributes.position
  for (let i = 0; i < p.count; i++) {
    const turn = (p.getY(i) / 170) * 5
    const x = p.getX(i)
    const z = p.getZ(i)
    p.setXYZ(i, x * Math.cos(turn) - z * Math.sin(turn), p.getY(i), x * Math.sin(turn) + z * Math.cos(turn))
  }
  shaft.computeVertexNormals()
  add(shaft, dark, 85)
  add(new CylinderGeometry(8.5, 7, 9, 12), pale, 174)
  add(new CylinderGeometry(6.5, 8.5, 54, 10), dark, 205)
  add(new SphereGeometry(7.5, 12, 10), pale, 234)
  add(new TorusGeometry(9, 2.6, 8, 22), dark, 249)
  return g
}
