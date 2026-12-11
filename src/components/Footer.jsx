import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p className="footer-logo">KaiSheng</p>
        <p className="footer-copy">
          © {new Date().getFullYear()} Kai Sheng. All rights reserved.
        </p>
        <a className="footer-back-to-top" href="/#home" aria-label="Back to top" title="Back to top">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 19V5m-6 6 6-6 6 6" />
          </svg>
        </a>
      </div>
    </footer>
  )
}

export default Footer

