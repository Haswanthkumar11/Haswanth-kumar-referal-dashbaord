export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-start">
          <span className="footer-brand">Go Business</span>
        </div>
        <nav aria-label="Footer" className="footer-nav">
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a href="#privacy">Privacy</a>
          <a href="#terms">Terms</a>
        </nav>
        <div className="footer-end">
          <p className="footer-copy">© 2024 Go Business, Inc.</p>
        </div>
      </div>
    </footer>
  )
}
