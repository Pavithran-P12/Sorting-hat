import { PerspectiveCamera, Scene, Vector3, WebGLRenderer } from 'three'
import { ARRIVAL_INK, ARRIVAL_PAPER } from './arrival'
import { createHat } from './hat'
import { createPress, disposeScene } from './ink'
import { createHall, HALL_Z } from './school'
import { createStudent } from './student'

export const LANDS_AT = 2.6
export const DECIDES_AT = 9
export const SORTING_DURATION = 10.6

const clamp01 = (x) => Math.min(1, Math.max(0, x))
const span = (t, a, b) => { const k = clamp01((t - a) / (b - a)); return k * k * (3 - 2 * k) }
const SEAT = 0.055

// The finale: the hat comes down onto the student in the middle of the hall
export function createSorting(holder) {
  const renderer = new WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
  const press = createPress(ARRIVAL_PAPER, ARRIVAL_INK)
  Object.assign(press.shared.uHaze, { value: 0 })
  Object.assign(press.shared.uHazeNear, { value: 9 })
  Object.assign(press.shared.uHazeFar, { value: 30 })
  const scene = new Scene()
  const camera = new PerspectiveCamera(40, 1, 0.05, 100)
  const hall = createHall(press)
  const student = createStudent(press)
  const hat = createHat(press)
  student.root.position.z = HALL_Z
  student.root.rotation.y = Math.PI
  student.head.add(hat.root)
  scene.add(hall.group, student.root)
  holder.appendChild(renderer.domElement)
  const look = new Vector3()
  let tall = false

  function resize() {
    const w = holder.clientWidth || 1
    const h = holder.clientHeight || 1
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    renderer.setPixelRatio(dpr)
    renderer.setSize(w, h)
    camera.aspect = w / h
    tall = w / h < 1
    camera.fov = tall ? 54 : 40
    camera.updateProjectionMatrix()
    press.shared.uPitch.value = 5.5 * dpr
  }

  // Draws the scene at time t, in seconds
  function render(t) {
    student.pose(0, 0, 0, t)
    const fall = clamp01((t - 0.5) / (LANDS_AT - 0.5))
    const drop = 1 - (1 - fall) ** 2.2
    const since = t - LANDS_AT
    const landed = since > 0
    const settle = landed ? Math.exp(-since * 5) * Math.cos(since * 15) : 0
    const decided = span(t, DECIDES_AT, DECIDES_AT + 0.22)

    // The student watches it come, then holds still and glances up at the brim
    const watching = span(t, 0.5, 1.1) * (1 - span(t, LANDS_AT - 0.7, LANDS_AT))
    student.head.rotation.x = 0.3 * watching - 0.07 * (landed ? Math.max(0, settle) : 0)
    student.head.rotation.z = landed ? 0.05 * Math.sin(since * 1.1) * (1 - decided) : 0
    const blinkAt = [1.6, LANDS_AT + 0.08, 4.9, 7.2, DECIDES_AT + 0.1]
    student.setEyes(blinkAt.some((b) => t > b && t < b + 0.14) ? 0.12 : 1)

    hat.root.position.set(0, SEAT + (1 - drop) * 2.3, 0)
    hat.root.rotation.y = (1 - drop) * 2.4
    hat.root.rotation.z = (1 - drop) * 0.16

    // The tip turns from door to door, stopping at each, until it knows
    const turn = Math.max(0, since - 0.5) / 0.8
    const step = Math.floor(turn) + span(turn % 1, 0, 0.55)
    const angle = 0.5 + step * 2.05
    const lean = 0.24 * (1 - decided) + 0.05 * settle
    const snap = t > DECIDES_AT ? Math.exp(-(t - DECIDES_AT) * 6) * Math.sin((t - DECIDES_AT) * 24) * 0.09 : 0
    hat.pose(Math.cos(angle) * lean + snap, Math.sin(angle) * lean, Math.max(0, settle), landed ? Math.floor(clamp01((since - 0.5) / (DECIDES_AT - LANDS_AT - 0.5)) * 8) : 0)

    const near = span(t, 0.4, LANDS_AT + 0.9)
    const creep = clamp01((t - LANDS_AT) / (DECIDES_AT - LANDS_AT)) * 0.3
    const distance = (tall ? 4.4 : 4.6) - near * (tall ? 2 : 2.2) - creep
    camera.position.set(0.7 - near * 0.35, 1.25 + near * 0.4, HALL_Z + distance)
    look.set(0, 1.5 + near * 0.33, HALL_Z)
    camera.lookAt(look)
    renderer.render(scene, camera)
  }

  return {
    resize,
    render,
    dispose() {
      hall.dispose()
      disposeScene(scene)
      press.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      renderer.domElement.remove()
    },
  }
}
