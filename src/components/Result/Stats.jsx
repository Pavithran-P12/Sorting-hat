import { getStats, getTotalSorts } from '../../utils/stats'
import './Stats.css'

const HOUSE_META = {
  gryffindor: { name: 'Gryffindor', color: '#740001' },
  slytherin: { name: 'Slytherin', color: '#1A472A' },
  ravenclaw: { name: 'Ravenclaw', color: '#0E1A40' },
  hufflepuff: { name: 'Hufflepuff', color: '#FFD800' },
}

export default function Stats({ houseKey }) {
  const stats = getStats()
  const total = getTotalSorts()

  if (total === 0) return (
    <div className="stats">
      <h3 className="stats-title">Sorting Statistics</h3>
      <p className="stats-empty">You're the first to be sorted on this device!</p>
    </div>
  )

  const houses = Object.entries(HOUSE_META)

  return (
    <div className="stats">
      <h3 className="stats-title">Sorting Statistics</h3>
      <p className="stats-total">{total} sorting{total !== 1 ? 's' : ''} on this device</p>

      <div className="stats-bars">
        {houses.map(([key, meta]) => {
          const count = stats[key] || 0
          const pct = total > 0 ? Math.round((count / total) * 100) : 0

          return (
            <div key={key} className={`stats-row ${key === houseKey ? 'stats-row-active' : ''}`}>
              <span className="stats-label">{meta.name}</span>
              <div className="stats-bar-track">
                <div
                  className="stats-bar-fill"
                  style={{
                    width: `${pct}%`,
                    background: meta.color,
                    boxShadow: key === houseKey ? `0 0 10px ${meta.color}80` : 'none',
                  }}
                />
              </div>
              <span className="stats-pct">{pct}%</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
