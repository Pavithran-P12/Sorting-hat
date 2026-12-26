import { useState } from 'react'
import { shareResult, getShareLinks, copyLink } from '../../utils/share'
import './ShareButtons.css'

export default function ShareButtons({ houseName }) {
  const [copied, setCopied] = useState(false)
  const canNativeShare = typeof navigator !== 'undefined' && !!navigator.share
  const links = getShareLinks(houseName)

  const handleCopy = async () => {
    if (await copyLink()) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <section className="share" aria-labelledby="share-title">
      <h2 id="share-title" className="label">Tell your friends</h2>
      <div className="share-row">
        {canNativeShare && (
          <button type="button" className="share-link" onClick={() => shareResult(houseName)}>Share</button>
        )}
        <a className="share-link" href={links.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        <a className="share-link" href={links.twitter} target="_blank" rel="noopener noreferrer">X</a>
        <a className="share-link" href={links.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
        <button type="button" className="share-link" onClick={handleCopy} aria-live="polite">
          {copied ? 'Link copied' : 'Copy link'}
        </button>
      </div>
    </section>
  )
}
