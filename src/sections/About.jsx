import { aboutRecord, profile } from '../data/profile'
import { Porthole } from '../components/Porthole'

const socialLinks = [
  { key: 'email', label: 'Email', href: profile.email ? `mailto:${profile.email}` : null },
  { key: 'github', label: 'GitHub', href: profile.github },
  { key: 'linkedin', label: 'LinkedIn', href: profile.linkedin },
].filter((link) => link.href)

export function About() {
  return (
    <section className="section" id="about">
      <div className="about-grid">
        <div className="reveal">
          <Porthole />
        </div>

        <div className="about-body">
          <h2 className="section-title reveal" data-delay="1">
            About Me
          </h2>

          <dl className="record reveal" data-delay="2">
            {aboutRecord.map((row) => (
              <div className="record-row" key={row.key}>
                <dt className="record-key">{row.key}</dt>
                <dd className="record-val">{row.value}</dd>
              </div>
            ))}
          </dl>

          {socialLinks.length > 0 && (
            <div className="social-card reveal" data-delay="3">
              {socialLinks.map((link) => (
                <a key={link.key} href={link.href} target={link.key === 'email' ? undefined : '_blank'} rel="noreferrer">
                  {link.label}
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
