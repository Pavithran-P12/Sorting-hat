import { motion } from 'motion/react'
import ShareButtons from './ShareButtons'
import Stats from './Stats'
import Crest from './Crest'
import './HouseResult.css'

// Light and lettering colours that read well over each house's scene
const HOUSE_LIGHT = {
  gryffindor: { name: '#f3c860', ray: '#ffb34755' },
  slytherin: { name: '#d3dbe0', ray: '#8affd040' },
  ravenclaw: { name: '#c4d2ff', ray: '#c9d8ff45' },
  hufflepuff: { name: '#ffd800', ray: '#ffd85c50' },
}

export default function HouseResult({ house, houseKey, onRestart }) {
  const [primary, secondary] = house.colors

  return (
    <motion.div
      className="result"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      style={{ '--house-primary': primary, '--house-secondary': secondary }}
    >
      {/* Crest, lit from behind by slow-turning rays */}
      <motion.div
        className="crest-stage"
        initial={{ scale: 0.6, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: 'spring', duration: 1.1, bounce: 0.3, delay: 0.4 }}
        style={{ '--ray-color': HOUSE_LIGHT[houseKey].ray }}
      >
        <div className="crest-rays" aria-hidden="true" />
        <Crest houseKey={houseKey} primary={primary} secondary={secondary} />
      </motion.div>

      {/* House name */}
      <motion.h1
        className="result-house-name"
        style={{ color: HOUSE_LIGHT[houseKey].name }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        {house.name}
      </motion.h1>

      {/* Motto */}
      <motion.p
        className="result-motto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        "{house.motto}"
      </motion.p>

      {/* Description */}
      <motion.p
        className="result-description"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        {house.description}
      </motion.p>

      {/* House details grid */}
      <div className="result-details">
        <motion.div
          className="detail-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <h3>Traits</h3>
          <div className="trait-tags">
            {house.traits.map(trait => (
              <span key={trait} className="trait-tag" style={{ borderColor: `${primary}80` }}>
                {trait}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="detail-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85 }}
        >
          <h3>House Info</h3>
          <ul className="info-list">
            <li><strong>Founder:</strong> {house.founder}</li>
            <li><strong>Element:</strong> {house.element}</li>
            <li><strong>Animal:</strong> {house.animal}</li>
            <li><strong>Ghost:</strong> {house.ghost}</li>
            <li><strong>Common Room:</strong> {house.commonRoom}</li>
          </ul>
        </motion.div>

        <motion.div
          className="detail-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
        >
          <h3>Famous Members</h3>
          <ul className="members-list">
            {house.famousMembers.map(member => (
              <li key={member}>{member}</li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* Share & Stats */}
      <motion.div
        className="result-footer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
      >
        <ShareButtons houseName={house.name} />
        <Stats houseKey={houseKey} />
      </motion.div>

      {/* Restart */}
      <motion.button
        className="btn result-restart"
        onClick={onRestart}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Sort Again
      </motion.button>
    </motion.div>
  )
}
