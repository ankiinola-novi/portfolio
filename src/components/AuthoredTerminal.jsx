import { useEffect, useMemo, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { TerminalSquare } from 'lucide-react'

const sessions = [
  {
    id: 'packages',
    label: 'PACKAGES',
    command: 'sudo pacman -Syu',
    summary: 'Arch-family package workflow: synchronize repositories, review updates, then upgrade.',
    lines: [
      { type: 'comment', text: '# Arch-family: sync indexes, review, upgrade' },
      { type: 'muted', text: '[authored] checking package databases…' },
      { type: 'muted', text: '[authored] updates available · review before applying' },
      { type: 'ok', text: '[authored] upgrade complete · user stays in control' },
      { type: 'prompt', text: 'paru -S <package>' },
      { type: 'comment', text: '# AUR helper for packages outside the official repos' },
    ],
  },
  {
    id: 'nix',
    label: 'NIX',
    command: 'sudo nixos-rebuild switch',
    summary: 'NixOS applies a declarative configuration and activates a new system generation.',
    lines: [
      { type: 'comment', text: '# declarative system configuration' },
      { type: 'muted', text: '[authored] reading configuration.nix…' },
      { type: 'muted', text: '[authored] evaluating system generation…' },
      { type: 'ok', text: '[authored] new generation activated' },
      { type: 'prompt', text: 'nixos-rebuild switch --rollback' },
      { type: 'comment', text: '# return to the previous generation if needed' },
    ],
  },
  {
    id: 'fedora',
    label: 'FEDORA',
    command: 'sudo dnf upgrade',
    summary: 'Fedora uses DNF to refresh metadata and apply available package upgrades.',
    lines: [
      { type: 'comment', text: '# Fedora / RPM family' },
      { type: 'muted', text: '[authored] refreshing metadata…' },
      { type: 'muted', text: '[authored] resolving dependencies…' },
      { type: 'ok', text: '[authored] packages upgraded' },
      { type: 'prompt', text: 'dnf search <package>' },
      { type: 'comment', text: '# inspect before installing' },
    ],
  },
  {
    id: 'shell',
    label: 'SHELL',
    command: 'fish',
    summary: 'Fish is an interactive shell; Bash remains the scripting constant.',
    lines: [
      { type: 'comment', text: '# interactive shell' },
      { type: 'muted', text: '[authored] fish  · friendly defaults · autosuggestions' },
      { type: 'muted', text: '[authored] bash · portable scripting · pipelines' },
      { type: 'prompt', text: 'set -l focus linux' },
      { type: 'ok', text: 'focus = linux' },
    ],
  },
  {
    id: 'system',
    label: 'SYSTEM',
    command: 'fastfetch',
    summary: 'A quick system readout: desktop, shell, package tooling, and the machine underneath.',
    lines: [
      { type: 'comment', text: '# illustrative system card' },
      { type: 'muted', text: 'OS      Linux' },
      { type: 'muted', text: 'DE      KDE Plasma' },
      { type: 'muted', text: 'Shell   fish / bash' },
      { type: 'muted', text: 'PKG     pacman · paru · dnf' },
      { type: 'ok', text: 'STATUS  learning by building' },
    ],
  },
]

export function AuthoredTerminal() {
  const [activeId, setActiveId] = useState(sessions[0].id)
  const [typed, setTyped] = useState('')
  const reduceMotion = useReducedMotion()
  const session = useMemo(
    () => sessions.find((item) => item.id === activeId) ?? sessions[0],
    [activeId],
  )

  useEffect(() => {
    if (reduceMotion) {
      setTyped(session.command)
      return undefined
    }

    setTyped('')
    let index = 0
    const timer = window.setInterval(() => {
      index += 1
      setTyped(session.command.slice(0, index))
      if (index >= session.command.length) window.clearInterval(timer)
    }, 28)

    return () => window.clearInterval(timer)
  }, [session, reduceMotion])

  return (
    <div className="authored-terminal">
      <div className="authored-terminal__tabs" role="group" aria-label="Example Linux terminal sessions">
        {sessions.map((item) => (
          <button
            key={item.id}
            type="button"
            className={activeId === item.id ? 'is-active' : ''}
            onClick={() => setActiveId(item.id)}
            aria-pressed={activeId === item.id}
          >
            {item.label}
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        {session.summary}
      </p>

      <div className="terminal-window">
        <div className="terminal-window__bar">
          <div className="terminal-window__dots">
            <i />
            <i />
            <i />
          </div>
          <span>
            <TerminalSquare size={12} /> visitor@portfolio: ~/linux
          </span>
          <em>AUTHORED DEMO</em>
        </div>
        <div className="terminal-window__screen" aria-hidden="true">
          <p className="terminal-window__notice">
            # illustrative session · no commands are executed by this site
          </p>
          <p className="terminal-window__prompt">
            <span className="terminal-window__user">visitor@portfolio</span>
            <span className="terminal-window__path">~</span>
            <span className="terminal-window__symbol">❯</span> {typed}
            <span className="terminal-window__caret" />
          </p>
          <div className="terminal-window__output">
            {(reduceMotion || typed === session.command) &&
              session.lines.map((line, index) => (
                <p
                  key={`${line.text}-${index}`}
                  className={`terminal-line terminal-line--${line.type}`}
                  style={{ animationDelay: `${index * 75}ms` }}
                >
                  {line.type === 'prompt' && <span className="terminal-line__prompt">❯ </span>}
                  {line.text}
                </p>
              ))}
          </div>
          <p className="terminal-window__prompt terminal-window__prompt--end">
            <span className="terminal-window__user">visitor@portfolio</span>
            <span className="terminal-window__path">~</span>
            <span className="terminal-window__symbol">❯</span>
            <span className="terminal-window__caret" />
          </p>
        </div>
        <div className="terminal-window__foot">
          <span>STATIC CONTENT</span>
          <span>NO SHELL ACCESS</span>
          <span>SAFE BY DESIGN</span>
        </div>
      </div>
    </div>
  )
}
