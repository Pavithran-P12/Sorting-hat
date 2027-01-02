import { PerspectiveCamera, Scene, Vector3, WebGLRenderer } from 'three'
import { createPress, disposeScene } from './ink'
import { createStudent } from './student'
import { createSchool, HALL_R, HALL_Z } from './school'

export const ARRIVAL_PAPER = '#d9cba8'
export const ARRIVAL_INK = '#1a1b26'
export const DURATION = 17
const SPEED = 1.35

const clamp01 = (x) => Math.min(1, Math.max(0, x))
const ease = (x) => { const t = clamp01(x); return t * t * (3 - 2 * t) }
const span = (t, a, b) => ease((t - a) / (b - a))
const v = (x, y, z) => new Vector3(x, y, z)

// Each shot: when it starts, and where the camera goes from and to
const SHOTS = [
  { at: 0, until: 5.2, from: [v(13, 10, 52), v(0, 11, 0)], to: [v(3.4, 2.1, 30.5), v(-0.8, 4.6, 12)] },
  { at: 5.2, until: 10 },
  { at: 10, until: 12.8, from: [v(7.5, 9.5, HALL_Z + 4), v(0, 0.6, HALL_Z + 1.5)], to: [v(6.2, 7, HALL_Z + 6), v(0, 1, HALL_Z - 1)] },
  { at: 12.8, until: DURATION },
]

export function createArrival(holder) {
  const renderer = new WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
  const press = createPress(ARRIVAL_PAPER, ARRIVAL_INK)
  const scene = new Scene()
  const camera = new PerspectiveCamera(40, 1, 0.1, 400)
  const school = createSchool(press)
  const student = createStudent(press)
  scene.add(school.outside, school.hall.group, student.root)
  holder.appendChild(renderer.domElement)

  const pos = new Vector3()
  const look = new Vector3()
  let tall = false

  function resize() {
    const w = holder.clientWidth || 1
    const h = holder.clientHeight || 1
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    renderer.setPixelRatio(dpr)
    renderer.setSize(w, h)
    camera.aspect = w / h
    // Tall phone screens get a wider lens, so the school still fits
    camera.fov = w / h < 1 ? 58 : 40
    camera.updateProjectionMatrix()
    tall = w / h < 1
    // The moon hangs in the widest gap of sky for each screen shape
    school.moon.position.set(tall ? -46 : -118, tall ? 92 : 54, -150)
    press.shared.uPitch.value = 5.5 * dpr
    school.sky.material.uniforms.uH.value = h * dpr
  }

  // Draws the film at time t, in seconds. look.x and look.y are -1 to 1, from the pointer.
  function render(t, pointer) {
    const index = SHOTS.findLastIndex((s) => t >= s.at)
    const shot = SHOTS[index]
    const k = ease((t - shot.at) / (shot.until - shot.at))
    const inside = index >= 2
    let z
    let walked = t * SPEED
    let stride = 1
    let raise = 0

    if (index === 0) z = 25 - t * SPEED
    else if (index === 1) z = 8.2 - (t - 5.2) * SPEED
    else {
      // Slow to a stop in the middle of the hall, then raise the wand
      const stopAt = 14
      const slow = 0.7
      const s = Math.min(t, stopAt)
      const over = Math.max(0, s - (stopAt - slow))
      walked = s * SPEED - (SPEED * over * over) / (2 * slow)
      stride = 1 - span(t, stopAt - slow, stopAt)
      raise = span(t, 14, 14.8)
      z = HALL_Z + 6.5 - (walked - 10 * SPEED)
    }

    student.root.position.set(0, 0, z)
    student.pose(walked, stride, raise, t)
    school.setDoors(span(t, 5.9, 8.6))
    school.hall.setFirstDoor(span(t, 14.7, 15.9))
    school.outside.visible = !inside
    school.hall.group.visible = inside
    press.shared.uHaze.value = inside ? 0 : 1
    press.shared.uHazeNear.value = inside ? 16 : 24
    press.shared.uHazeFar.value = inside ? 40 : 130

    if (shot.from) {
      pos.lerpVectors(shot.from[0], shot.to[0], k)
      look.lerpVectors(shot.from[1], shot.to[1], k)
      if (inside) look.z = z - 1.6
    } else if (index === 1) {
      pos.set(1.5 - k * 0.9, 1.05 + k * 0.7, z + 4.6 - k * 0.9)
      look.set(0, 3.9 - k * 1.7, 0)
    } else {
      // Over the shoulder, then past the student and through the first door
      const push = ease((t - 15) / 1.9) ** 1.4
      const doorZ = HALL_Z - HALL_R
      const back = tall ? 4.6 : 3.4
      pos.set((tall ? -0.6 : -1.15) * (1 - push), 1.75, z + back + (doorZ + 0.7 - z - back) * push)
      look.set(0, 2.1 - push * 0.3, doorZ - 4)
    }

    const sway = index === 3 ? 0.15 : 0.35
    camera.position.copy(pos)
    camera.position.x += pointer.x * sway
    camera.position.y = Math.max(0.5, camera.position.y - pointer.y * sway * 0.6)
    camera.lookAt(look)
    renderer.render(scene, camera)
  }

  return {
    resize,
    render,
    // Seconds at which a foot lands, used for the footstep sounds
    stepEvery: student.cycle / 2 / SPEED,
    dispose() {
      school.hall.dispose()
      disposeScene(scene)
      school.sky.material.dispose()
      press.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      renderer.domElement.remove()
    },
  }
}
