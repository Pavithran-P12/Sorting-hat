import {
  BoxGeometry, CanvasTexture, CircleGeometry, ConeGeometry, CylinderGeometry, DoubleSide, ExtrudeGeometry, Group, Mesh,
  MeshBasicMaterial, Path, PlaneGeometry, RingGeometry, ShaderMaterial, Shape, ShapeGeometry, SRGBColorSpace,
} from 'three'

const NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']
export const HALL_Z = -300
export const HALL_R = 11

function archPath(Kind, w, h, y = 0) {
  const s = new Kind()
  const spring = h - w * 0.62
  s.moveTo(-w / 2, y)
  s.lineTo(-w / 2, y + spring)
  s.quadraticCurveTo(-w / 2, y + h - w * 0.12, 0, y + h)
  s.quadraticCurveTo(w / 2, y + h - w * 0.12, w / 2, y + spring)
  s.lineTo(w / 2, y)
  s.closePath()
  return s
}

// Emberwick: a school strung across a ravine. Its roofs bend at the tip like old hats.
export function createSchool(press) {
  const wall = press.material(0.62)
  const wallDark = press.material(0.42)
  const roof = press.material(0.22)
  const stone = press.material(0.95)
  const lit = press.material(3, { haze: false, side: DoubleSide })
  const solid = press.material(0, { haze: false, side: DoubleSide })
  const g = new Group()

  const put = (obj, x, y, z, parent = g) => {
    obj.position.set(x, y, z)
    parent.add(obj)
    return obj
  }

  // Sky: horizontal ruled lines that thicken upwards, and a flat moon
  const sky = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    uniforms: { ...press.shared, uH: { value: 1 } },
    vertexShader: 'void main() { gl_Position = vec4(position.xy, 1.0, 1.0); }',
    fragmentShader: `uniform vec3 uPaper, uInk; uniform float uPitch, uH;
      void main() {
        float cover = floor(clamp(gl_FragCoord.y / uH - 0.3, 0.0, 1.0) * 9.0) / 9.0 * 0.95;
        float s = abs(fract(gl_FragCoord.y / (uPitch * 1.3)) - 0.5) * 2.0;
        float i = cover < 0.01 ? 0.0 : smoothstep(cover + 0.2, cover - 0.2, s);
        gl_FragColor = vec4(mix(uPaper, uInk, i), 1.0);
        #include <colorspace_fragment>
      }`,
  }))
  sky.frustumCulled = false
  sky.renderOrder = -2
  g.add(sky)
  const moon = put(new Mesh(new CircleGeometry(17, 64), lit), 0, 0, -150)

  const tower = (x, z, r, h, sides, bend, mat = wall) => {
    const t = put(new Group(), x, 0, z)
    put(press.block(new CylinderGeometry(r, r * 1.12, h + 40, sides), mat), 0, h / 2 - 20, 0, t)
    put(press.block(new CylinderGeometry(r * 1.22, r * 1.02, 0.9, sides), stone), 0, h, 0, t)
    const rh = r * 3.1
    const cone = new ConeGeometry(r * 1.3, rh, sides, 9)
    const p = cone.attributes.position
    for (let i = 0; i < p.count; i++) {
      const k = Math.max(0, p.getY(i) / rh + 0.5)
      p.setX(i, p.getX(i) + bend * r * k ** 2.6)
      p.setY(i, p.getY(i) - Math.abs(bend) * r * 0.5 * k ** 4)
    }
    cone.computeVertexNormals()
    put(press.block(cone, roof), 0, h + 0.4 + rh / 2, 0, t)
    // Lit windows, climbing round the tower
    for (let i = 0; i < Math.floor(h / 3.4); i++) {
      const w = new Mesh(new ShapeGeometry(archPath(Shape, r * 0.2, r * 0.48)), lit)
      const a = ((i * 1.1) % 2.2) - 1.1
      const d = r * 1.1
      w.position.set(Math.sin(a) * d, h - 3 - i * 3, Math.cos(a) * d)
      w.rotation.y = a
      t.add(w)
    }
    return t
  }

  // The causeway, on tall arches
  put(press.block(new BoxGeometry(5, 0.6, 70), stone), 0, -0.3, 35)
  for (const s of [-1, 1]) {
    put(press.block(new BoxGeometry(0.35, 0.75, 70), wall), s * 2.5, 0.37, 35)
    for (let i = 0; i < 9; i++) put(press.block(new BoxGeometry(0.7, 1.25, 0.7), wallDark), s * 2.5, 0.62, 3.5 + i * 7.5)
  }
  for (let i = 0; i < 5; i++) {
    const pier = new Shape()
    pier.moveTo(-7, 0); pier.lineTo(7, 0); pier.lineTo(7, -40); pier.lineTo(-7, -40); pier.closePath()
    pier.holes.push(archPath(Path, 10.5, 37, -40))
    const geo = new ExtrudeGeometry(pier, { depth: 4.4, bevelEnabled: false })
    const m = put(press.block(geo, wall), -2.2, -0.6, 7 + i * 14)
    m.rotation.y = Math.PI / 2
  }

  // The gatehouse, with a pointed gate cut through it
  const front = new Shape()
  front.moveTo(-9, -40); front.lineTo(9, -40); front.lineTo(9, 10); front.lineTo(3.4, 10)
  front.lineTo(0, 14.5); front.lineTo(-3.4, 10); front.lineTo(-9, 10); front.closePath()
  front.holes.push(archPath(Path, 4.2, 6.4, 0))
  put(press.block(new ExtrudeGeometry(front, { depth: 2, bevelEnabled: false, curveSegments: 10 }), wall), 0, 0, -2)
  put(new Mesh(new PlaneGeometry(14, 14), solid), 0, 2.5, -5)
  // A round window split into eight, one pane per chapter
  const rose = put(new Group(), 0, 9.3, 0.06)
  for (let i = 0; i < 8; i++) {
    rose.add(new Mesh(new RingGeometry(0.35, 1.45, 6, 1, (i * Math.PI) / 4 + 0.07, Math.PI / 4 - 0.14), lit))
  }
  for (const s of [-1, 1]) {
    for (let i = 0; i < 2; i++) put(new Mesh(new ShapeGeometry(archPath(Shape, 0.8, 2.2)), lit), s * (4.6 + i * 2.1), 5, 0.06)
  }

  const doors = [-1, 1].map((s) => {
    const hinge = put(new Group(), s * 2.1, 0, -0.9)
    const leaf = new Shape()
    leaf.moveTo(0, 0); leaf.lineTo(-s * 2.1, 0); leaf.lineTo(-s * 2.1, 6.4)
    leaf.quadraticCurveTo(0, 5.9, 0, 3.8); leaf.closePath()
    const mat = press.material(0.5, { side: DoubleSide })
    hinge.add(press.block(new ExtrudeGeometry(leaf, { depth: 0.18, bevelEnabled: false }), mat))
    for (const y of [1, 2.6, 4.2]) put(press.block(new BoxGeometry(1.9, 0.14, 0.3), roof), -s * 1, y, 0.09, hinge)
    return hinge
  })

  tower(-11, -3, 3.2, 17, 6, 1.1)
  tower(11.5, -4, 3.8, 12, 8, -1.2)
  tower(-4.5, -15, 3.4, 27, 7, -1.4, wallDark)
  tower(6, -20, 4.6, 34, 6, 1.5, wallDark)
  tower(-19, -14, 4.2, 23, 8, 0.9)
  tower(20, -16, 3.2, 24, 6, 1.1)
  tower(29, -24, 4.6, 15, 7, -1, wallDark)
  tower(-31, -26, 4.4, 14, 6, 1.3, wallDark)
  put(press.block(new BoxGeometry(44, 48, 8), wallDark), 0, -12, -14)
  for (const s of [-1, 1]) {
    const cliff = new CylinderGeometry(15, 30, 46, 7, 3)
    put(press.block(cliff, wallDark), s * 34, -25, -20)
  }

  const setDoors = (open) => doors.forEach((d, i) => { d.rotation.y = (i ? -1 : 1) * open * 1.75 })
  const hall = createHall(press)
  return { outside: g, hall, setDoors, sky, moon }
}

// Inside: a round hall with eight doors. Chapter I stands straight ahead.
export function createHall(press) {
  const g = new Group()
  g.position.z = HALL_Z
  const wall = press.material(0.5, { side: DoubleSide })
  const stone = press.material(0.9)
  const floor = press.material(0.72)
  const inlay = press.material(0.15)
  const solid = press.material(0, { haze: false, side: DoubleSide })
  const textures = []
  const put = (obj, x, y, z, parent = g) => {
    obj.position.set(x, y, z)
    parent.add(obj)
    return obj
  }
  const flat = (geo, mat, y) => {
    const m = put(new Mesh(geo, mat), 0, y, 0)
    m.rotation.x = -Math.PI / 2
    return m
  }

  flat(new CircleGeometry(HALL_R, 72), floor, 0)
  flat(new RingGeometry(3, 3.16, 72), inlay, 0.01)
  flat(new RingGeometry(7.6, 7.9, 72), inlay, 0.01)
  // Eight pointed rays on the floor, one leading to each door
  for (let i = 0; i < 8; i++) {
    const ray = new Shape()
    ray.moveTo(0, 3.3); ray.lineTo(0.5, 4); ray.lineTo(0, 7.4); ray.lineTo(-0.5, 4); ray.closePath()
    flat(new ShapeGeometry(ray), inlay, 0.01).rotation.z = doorAngle(i)
  }

  put(new Mesh(new CylinderGeometry(HALL_R, HALL_R, 26, 72, 1, true, 0.24, Math.PI * 2 - 0.48), wall), 0, 13, 0)
  for (const y of [6.6, 12.4, 18.2]) {
    put(press.block(new CylinderGeometry(HALL_R + 0.1, HALL_R - 0.7, 0.5, 72, 1, true), press.material(0.95, { side: DoubleSide })), 0, y, 0)
  }

  let firstDoor = null
  for (let i = 0; i < 8; i++) {
    const a = doorAngle(i)
    const bay = new Group()
    bay.position.set(-Math.sin(a) * (HALL_R - 0.5), 0, -Math.cos(a) * (HALL_R - 0.5))
    bay.rotation.y = a
    g.add(bay)
    const frame = archPath(Shape, 3.4, 5)
    frame.holes.push(archPath(Path, 2.4, 4.1))
    bay.add(press.block(new ExtrudeGeometry(frame, { depth: 0.5, bevelEnabled: false }), stone))
    put(new Mesh(new ShapeGeometry(archPath(Shape, 2.4, 4.1)), solid), 0, 0, -0.02, bay)
    const hinge = put(new Group(), -1.2, 0, 0.1, bay)
    const leaf = new ShapeGeometry(archPath(Shape, 2.4, 4.1)).translate(1.2, 0, 0)
    hinge.add(press.block(leaf, press.material(0.62, { side: DoubleSide })))
    for (const x of [0.6, 1.2, 1.8]) put(new Mesh(new BoxGeometry(0.03, 3.2, 0.02), inlay), x, 1.6, 0.02, hinge)
    if (i === 0) firstDoor = hinge

    const c = document.createElement('canvas')
    c.width = 256; c.height = 128
    const ctx = c.getContext('2d')
    ctx.fillStyle = `#${press.shared.uPaper.value.getHexString()}`
    ctx.font = "700 108px 'Cormorant Garamond', serif"
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(NUMERALS[i], 128, 68)
    const map = new CanvasTexture(c)
    map.colorSpace = SRGBColorSpace
    const mat = new MeshBasicMaterial({ map, transparent: true, toneMapped: false })
    textures.push(map, mat)
    put(new Mesh(new CircleGeometry(0.62, 32), solid), 0, 5.45, 0.3, bay)
    put(new Mesh(new PlaneGeometry(1.3, 0.65), mat), 0, 5.45, 0.32, bay)

    // Upper galleries
    for (const y of [6.9, 12.7]) {
      for (const dx of [-1.5, 1.5]) put(new Mesh(new ShapeGeometry(archPath(Shape, 1.7, 4)), solid), dx, y, 0.06, bay)
    }
  }

  return {
    group: g,
    setFirstDoor: (open) => { firstDoor.rotation.y = -open * 1.9 },
    dispose: () => textures.forEach((t) => t.dispose()),
  }
}

// Doors run round the hall and leave a gap behind the student for the way in
function doorAngle(i) {
  const order = [0, 1, -1, 2, -2, 3, -3, 3.9][i]
  return order * 0.72
}
