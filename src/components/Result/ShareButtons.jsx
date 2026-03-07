import { useState } from 'react'
import { shareResult, getShareLinks, copyLink } from '../../utils/share'
import './ShareButtons.css'

export default function ShareButtons({ houseName }) {
  const [copied, setCopied] = useState(false)
  const canNativeShare = typeof navigator !== 'undefined' && !!navigator.share
  const links = getShareLinks(houseName)

  const handleNativeShare = () => {
    shareResult(houseName)
  }

  const handleCopy = async () => {
    const ok = await copyLink()
    if (ok) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="share">
      <h3 className="share-title">Share Your Result</h3>

      <div className="share-buttons">
        {canNativeShare && (
          <button className="share-btn share-native" onClick={handleNativeShare}>
            📤 Share
          </button>
        )}

        <a className="share-btn share-twitter" href={links.twitter} target="_blank" rel="noopener noreferrer">
          𝕏 Post
        </a>
        <a className="share-btn share-facebook" href={links.facebook} target="_blank" rel="noopener noreferrer">
          f Share
        </a>
        <a className="share-btn share-whatsapp" href={links.whatsapp} target="_blank" rel="noopener noreferrer">
          💬 WhatsApp
        </a>
        <button className="share-btn share-copy" onClick={handleCopy}>
          {copied ? '✓ Copied!' : '🔗 Copy Link'}
        </button>
      </div>
    </div>
  )
}
