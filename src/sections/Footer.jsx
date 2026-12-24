import { profile } from '../data/profile'

export function Footer() {
  return (
    <footer className="site-footer">
      <p className="footer-meta">© {new Date().getFullYear()} {profile.name}</p>
    </footer>
  )
}
