import { AnimatePresence, motion } from 'motion/react'
import { SCENES } from './scenes'
import { SCENE_ART } from './sceneArt'
import Particles from './Particles'
import Portal from './Portal'
import './Scene.css'

// Full-screen moving backdrop. When the scene changes, the old one rushes
// past the viewer and the new one opens out of a burst of light.
export default function SceneBackdrop({ sceneId }) {
  const scene = SCENES[sceneId] || SCENES.hall
  const Art = SCENE_ART[sceneId] || SCENE_ART.hall

  return (
    <div className="scene-root" aria-hidden="true">
      <AnimatePresence initial={false}>
        <motion.div
          key={sceneId}
          className="scene-layer"
          style={{ background: scene.sky }}
          initial={{ opacity: 0, scale: 0.82 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.35 }}
          transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
        >
          <div className="scene-drift">
            <svg className="scene-art" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
              <Art />
            </svg>
          </div>
          <div className="scene-light" style={{ '--light-color': scene.accent }} />
          <Particles type={scene.particles} />
        </motion.div>
      </AnimatePresence>
      <Portal sceneId={sceneId} color={scene.accent} />
      <div className="scene-vignette" />
      <div className="scene-grain" />
    </div>
  )
}
