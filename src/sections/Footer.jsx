import { ArrowUp } from 'lucide-react'
import { navItems, profile } from '../data/profile'

export function Footer() {
  const year = new Date().getFullYear()

  const backToTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <a href="#home" className="footer__brand" aria-label="Hasnain Ali, back to top">
            <span>{profile.initials}</span>
            <strong>HASNAIN ALI</strong>
          </a>
          <p>Computer Science Student / Developer / Linux Enthusiast</p>
          <button type="button" onClick={backToTop} className="footer__top-button">
            BACK TO TOP <ArrowUp size={14} />
          </button>
        </div>

        <div className="footer__name" aria-hidden="true">
          HASNAIN ALI
        </div>

        <div className="footer__bottom">
          <span>© {year} Hasnain Ali</span>
          <nav aria-label="Footer navigation">
            {navItems.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </nav>
          <span>REACT / VITE / MOTION</span>
        </div>
      </div>
    </footer>
  )
}
