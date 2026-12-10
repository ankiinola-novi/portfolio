import { useState } from 'react'
import { ArrowUpRight, MonitorCog } from 'lucide-react'
import { AuthoredTerminal } from '../components/AuthoredTerminal'
import { Reveal } from '../components/Reveal'

const distros = [
  {
    name: 'CachyOS',
    family: 'ARCH FAMILY',
    pkg: 'pacman',
    note: 'Arch-based system with performance-focused builds and a rolling-release model.',
  },
  {
    name: 'Arch Linux',
    family: 'ARCH FAMILY',
    pkg: 'pacman',
    note: 'Minimal, rolling-release distribution built around user choice and the Arch Wiki.',
  },
  {
    name: 'Fedora',
    family: 'RPM FAMILY',
    pkg: 'dnf',
    note: 'Upstream-oriented distribution using DNF and the RPM package ecosystem.',
  },
  {
    name: 'NixOS',
    family: 'NIX FAMILY',
    pkg: 'nix',
    note: 'Declarative system configuration with reproducible builds and generation rollback.',
  },
  {
    name: 'EndeavourOS',
    family: 'ARCH FAMILY',
    pkg: 'pacman',
    note: 'Arch-based distribution that stays close to upstream while easing installation.',
  },
  {
    name: 'Garuda Linux',
    family: 'ARCH FAMILY',
    pkg: 'pacman',
    note: 'Desktop-focused Arch derivative known for opinionated defaults and theming.',
  },
  {
    name: 'Alpine Linux',
    family: 'INDEPENDENT',
    pkg: 'apk',
    note: 'Small, security-minded distribution built around musl and BusyBox.',
  },
]

const pillars = [
  'Terminal environments',
  'Desktop customization',
  'Package management',
  'System troubleshooting',
  'Virtualization',
  'OS exploration',
]

export function Linux() {
  const [selected, setSelected] = useState(distros[0])

  return (
    <section id="linux" className="section linux">
      <div className="linux__background" aria-hidden="true">
        <span>~ /usr /etc /home /var</span>
        <span>PROCESS 01 · SHELL · DESKTOP · KERNEL</span>
      </div>
      <div className="container">
        <div className="section-topline">
          <span className="eyebrow">
            <span>04</span> LINUX / SYSTEM EXPLORATION
          </span>
          <span className="section-topline__note">DISTRO INDEX · AUTHORED TERMINAL</span>
        </div>

        <div className="linux__heading">
          <Reveal>
            <h2>
              Linux is the <span className="serif">laboratory</span>.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p>
              A major part of my technical identity: distributions, shells, desktops, packages,
              virtual machines, and the troubleshooting that starts when something breaks.
            </p>
          </Reveal>
        </div>

        <div className="linux__stage">
          <Reveal className="linux__distro-column">
            <div className="distro-index__head">
              <span>DISTRO INDEX / 07</span>
              <span>SELECT TO INSPECT</span>
            </div>
            <div className="distro-index" role="group" aria-label="Linux distributions explored">
              {distros.map((distro, index) => (
                <button
                  key={distro.name}
                  type="button"
                  className={selected.name === distro.name ? 'is-active' : ''}
                  onClick={() => setSelected(distro)}
                  aria-pressed={selected.name === distro.name}
                >
                  <span className="distro-index__number">0{index + 1}</span>
                  <span className="distro-index__name">{distro.name}</span>
                  <span className="distro-index__family">{distro.family}</span>
                  <ArrowUpRight size={15} />
                </button>
              ))}
            </div>

            <div className="distro-detail" aria-live="polite">
              <span className="distro-detail__label">SELECTED / SYSTEM</span>
              <div className="distro-detail__title">
                <h3>{selected.name}</h3>
                <span>{selected.family}</span>
              </div>
              <p>{selected.note}</p>
              <div className="distro-detail__meta">
                <span>
                  PKG <strong>{selected.pkg}</strong>
                </span>
                <span>
                  SHELL <strong>bash / fish</strong>
                </span>
                <span>
                  DESKTOP <strong>KDE Plasma</strong>
                </span>
              </div>
            </div>

            <div className="linux__pillars">
              {pillars.map((pillar, index) => (
                <span key={pillar}>
                  <i>0{index + 1}</i>
                  {pillar}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.12} className="linux__terminal-column">
            <div className="linux__terminal-head">
              <span>
                <MonitorCog size={14} /> AUTHORED TERMINAL SESSION
              </span>
              <span>STATIC · SAFE · ILLUSTRATIVE</span>
            </div>
            <AuthoredTerminal />
            <p className="linux__caption">
              Commands and output are authored examples for explanation only. This portfolio does
              not execute shell commands.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
