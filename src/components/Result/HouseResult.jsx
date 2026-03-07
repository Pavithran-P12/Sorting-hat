import { motion } from 'motion/react'
import ShareButtons from './ShareButtons'
import Stats from './Stats'
import './HouseResult.css'

const HOUSE_CRESTS = {
  gryffindor: {
    label: 'Lion',
    svg: (
      <svg width="72" height="72" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {/* Mane */}
        <path d="M32 8c-8 0-16 4-18 12-3 2-4 6-3 10" />
        <path d="M32 8c8 0 16 4 18 12 3 2 4 6 3 10" />
        {/* Head */}
        <ellipse cx="32" cy="30" rx="14" ry="16" />
        {/* Ears */}
        <path d="M20 16c-2-4 0-8 4-8" />
        <path d="M44 16c2-4 0-8-4-8" />
        {/* Eyes */}
        <circle cx="26" cy="26" r="2" fill="currentColor" />
        <circle cx="38" cy="26" r="2" fill="currentColor" />
        {/* Nose */}
        <path d="M30 32l2 2 2-2" />
        {/* Mouth */}
        <path d="M26 36c3 3 9 3 12 0" />
        {/* Whiskers */}
        <line x1="18" y1="32" x2="26" y2="30" />
        <line x1="18" y1="36" x2="26" y2="34" />
        <line x1="46" y1="32" x2="38" y2="30" />
        <line x1="46" y1="36" x2="38" y2="34" />
        {/* Mane detail */}
        <path d="M18 20c-4 4-4 12 0 20" />
        <path d="M46 20c4 4 4 12 0 20" />
        {/* Body hint */}
        <path d="M22 46v10" />
        <path d="M42 46v10" />
        <path d="M22 56h20" />
      </svg>
    ),
  },
  slytherin: {
    label: 'Serpent',
    svg: (
      <svg width="72" height="72" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {/* Snake body - S curve */}
        <path d="M20 56c0-8 8-10 14-10s12-4 12-12c0-6-4-10-10-10s-12 4-12 10" />
        {/* Head */}
        <ellipse cx="24" cy="34" rx="8" ry="6" />
        {/* Eyes */}
        <circle cx="21" cy="32" r="1.5" fill="currentColor" />
        <circle cx="27" cy="32" r="1.5" fill="currentColor" />
        {/* Tongue */}
        <path d="M24 40l-2 4" />
        <path d="M24 40l2 4" />
        {/* Scales pattern */}
        <path d="M34 26c2-1 4 0 4 2" />
        <path d="M38 20c2-1 4 0 4 2" />
        {/* Tail curl */}
        <path d="M20 56c-4 0-6-4-4-6" />
        {/* Hood/frill */}
        <path d="M16 30c-3-4-2-10 2-12" />
        <path d="M32 30c3-4 2-10-2-12" />
      </svg>
    ),
  },
  ravenclaw: {
    label: 'Eagle',
    svg: (
      <svg width="72" height="72" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {/* Wings spread */}
        <path d="M32 20L12 10l6 16" />
        <path d="M32 20L52 10l-6 16" />
        {/* Wing feather details */}
        <path d="M14 14l4 8" />
        <path d="M18 12l3 10" />
        <path d="M50 14l-4 8" />
        <path d="M46 12l-3 10" />
        {/* Body */}
        <ellipse cx="32" cy="32" rx="10" ry="14" />
        {/* Head */}
        <circle cx="32" cy="18" r="7" />
        {/* Eyes */}
        <circle cx="29" cy="17" r="1.5" fill="currentColor" />
        <circle cx="35" cy="17" r="1.5" fill="currentColor" />
        {/* Beak */}
        <path d="M32 20l-3 4h6z" />
        {/* Talons */}
        <path d="M26 46l-4 6" />
        <path d="M26 46l-1 6" />
        <path d="M38 46l4 6" />
        <path d="M38 46l1 6" />
        {/* Tail feathers */}
        <path d="M28 44l-2 8" />
        <path d="M32 44v9" />
        <path d="M36 44l2 8" />
      </svg>
    ),
  },
  hufflepuff: {
    label: 'Badger',
    svg: (
      <svg width="72" height="72" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {/* Body */}
        <ellipse cx="32" cy="38" rx="16" ry="12" />
        {/* Head */}
        <ellipse cx="32" cy="22" rx="11" ry="10" />
        {/* Ears */}
        <ellipse cx="22" cy="14" rx="4" ry="3" />
        <ellipse cx="42" cy="14" rx="4" ry="3" />
        {/* Face stripe - badge pattern */}
        <path d="M32 12v14" />
        <path d="M26 16c2 1 4 1 6 0" />
        <path d="M32 16c2 1 4 1 6 0" />
        {/* Eyes */}
        <circle cx="27" cy="21" r="2" fill="currentColor" />
        <circle cx="37" cy="21" r="2" fill="currentColor" />
        {/* Nose */}
        <ellipse cx="32" cy="26" rx="2" ry="1.5" fill="currentColor" />
        {/* Legs */}
        <path d="M20 46l-4 8" />
        <path d="M26 48l-2 8" />
        <path d="M38 48l2 8" />
        <path d="M44 46l4 8" />
        {/* Claws */}
        <path d="M14 54l-2 2" />
        <path d="M16 54v3" />
        <path d="M48 54l2 2" />
        <path d="M50 54v-3" />
      </svg>
    ),
  },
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
          borderColor: primary,
          color: primary,
          boxShadow: `0 0 40px ${primary}40, 0 0 80px ${primary}20`,
        }}
      >
        {crest.svg}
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
