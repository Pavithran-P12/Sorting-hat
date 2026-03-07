import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-divider" />
      <div className="footer-links">
        <a href="https://github.com/Pavithran-P12" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="https://linkedin.com/in/pavithranm" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="https://pavithran.tech" target="_blank" rel="noopener noreferrer">Portfolio</a>
      </div>
      <p className="footer-credit">
        © 2025 Pavithran M · Made with <span className="footer-heart">♥</span> &amp; a bit of magic
      </p>
    </footer>
  )
}
