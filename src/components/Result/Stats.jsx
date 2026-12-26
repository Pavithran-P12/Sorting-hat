import { getStats, getTotalSorts } from '../../utils/stats'
import './Stats.css'

const NAMES = {
  gryffindor: 'Gryffindor',
  slytherin: 'Slytherin',
  ravenclaw: 'Ravenclaw',
  hufflepuff: 'Hufflepuff',
}

// How sortings on this device have fallen, as a small printed table
export default function Stats({ houseKey }) {
  const stats = getStats()
  const total = getTotalSorts()

  return (
    <section className="stats" aria-labelledby="stats-title">
      <h2 id="stats-title" className="label">Sortings on this device</h2>
      {total === 0 ? (
        <p className="stats-empty">You are the first to be sorted here.</p>
      ) : (
        <ul className="stats-rows">
          {Object.entries(NAMES).map(([key, name]) => {
            const pct = Math.round(((stats[key] || 0) / total) * 100)
            return (
              <li key={key} className={key === houseKey ? 'is-yours' : undefined}>
                <span className="stats-name">{name}</span>
                <span className="stats-track"><span className="stats-fill" style={{ width: `${pct}%` }} /></span>
                <span className="stats-pct">{pct}%</span>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
