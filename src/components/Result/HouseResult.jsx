import { motion } from 'motion/react'
import ShareButtons from './ShareButtons'
import Stats from './Stats'
import './HouseResult.css'

const HOUSE_CRESTS = {
  gryffindor: { emoji: '🦁', label: 'Lion' },
  slytherin: { emoji: '🐍', label: 'Serpent' },
  ravenclaw: { emoji: '🦅', label: 'Eagle' },
  hufflepuff: { emoji: '🦡', label: 'Badger' },
}

export default function HouseResult({ house, houseKey, onRestart }) {
  const crest = HOUSE_CRESTS[houseKey]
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
      {/* Crest */}
      <motion.div
        className="result-crest"
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', duration: 0.8, bounce: 0.4 }}
        style={{
          background: `linear-gradient(135deg, ${primary}, ${primary}cc)`,
          boxShadow: `0 0 40px ${primary}60, 0 0 80px ${primary}30`,
        }}
      >
        <span className="result-crest-emoji" role="img" aria-label={crest.label}>
          {crest.emoji}
        </span>
      </motion.div>

      {/* House name */}
      <motion.h1
        className="result-house-name"
        style={{ color: houseKey === 'hufflepuff' ? primary : primary }}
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
