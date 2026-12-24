import { navItems, profile } from '../data/profile'

export function Navbar() {
  return (
    <header className="site-header">
      <nav className="nav-inner" aria-label="Primary">
        <a className="logo" href="#top">
          {profile.name}
        </a>
        <ul className="nav-links">
          {navItems.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
