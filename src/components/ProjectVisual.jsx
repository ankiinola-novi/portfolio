import {
  BookOpen,
  Box,
  CalendarDays,
  Car,
  Crop,
  Database,
  Download,
  FileText,
  Gauge,
  HardDrive,
  Layers,
  LayoutDashboard,
  MonitorPlay,
  Network,
  NotebookPen,
  Package,
  Paperclip,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  TerminalSquare,
  Trash2,
  Upload,
  Users,
} from 'lucide-react'

function Chrome({ title, tag, children, className = '' }) {
  return (
    <div className={`mock-chrome ${className}`}>
      <div className="mock-chrome__dots">
        <i />
        <i />
        <i />
      </div>
      <span className="mock-chrome__title">{title}</span>
      <span className="mock-chrome__tag">{tag}</span>
      {children}
    </div>
  )
}

function CbzMock() {
  return (
    <div className="mock mock--cbz">
      <Chrome title="cbz_editor / volume_01.cbz" tag="LOCAL ONLY">
        <span className="mock-chrome__pill">
          <Upload size={9} /> IMPORTED
        </span>
      </Chrome>
      <div className="cbz-toolbar">
        <span className="is-active">
          <Crop size={11} /> CROP
        </span>
        <span>
          <Trash2 size={11} /> DELETE
        </span>
        <span>
          <Download size={11} /> EXPORT
        </span>
        <span className="cbz-toolbar__right">PAGE 04 / 12</span>
      </div>
      <div className="cbz-layout">
        <div className="cbz-pages">
          <span className="mini-label">PAGES</span>
          {[1, 2, 3, 4, 5, 6].map((page) => (
            <div key={page} className={`cbz-thumb ${page === 4 ? 'is-active' : ''}`}>
              <span className="cbz-thumb__page">
                <i />
                <i />
                <i />
              </span>
              <em>{String(page).padStart(2, '0')}</em>
            </div>
          ))}
          <span className="cbz-thumb cbz-thumb--add">+</span>
        </div>

        <div className="cbz-canvas">
          <span className="mini-label">WORKSPACE / CROP MODE</span>
          <div className="manga-page">
            <div className="manga-panel manga-panel--one">
              <span className="manga-bubble">···</span>
              <i className="manga-speed manga-speed--one" />
              <i className="manga-speed manga-speed--two" />
            </div>
            <div className="manga-panel manga-panel--two">
              <i className="manga-horizon" />
              <span className="manga-figure" />
            </div>
            <div className="manga-panel manga-panel--three">
              <i className="manga-line" />
              <i className="manga-line manga-line--short" />
              <i className="manga-line" />
            </div>
            <div className="crop-box">
              <i />
              <i />
              <i />
              <i />
              <span>CROP 1200 × 1800</span>
            </div>
          </div>
        </div>

        <div className="cbz-inspector">
          <span className="mini-label">INSPECTOR</span>
          <div className="cbz-inspector__row">
            <span>ASPECT</span>
            <strong>FREE</strong>
          </div>
          <div className="cbz-inspector__slider">
            <span>X</span>
            <i>
              <b style={{ left: '28%' }} />
            </i>
          </div>
          <div className="cbz-inspector__slider">
            <span>Y</span>
            <i>
              <b style={{ left: '62%' }} />
            </i>
          </div>
          <div className="cbz-inspector__box">
            <span>ORIGINAL</span>
            <em>PRESERVED</em>
          </div>
          <div className="cbz-inspector__box">
            <span>PROCESSING</span>
            <em>IN-BROWSER</em>
          </div>
          <div className="cbz-inspector__export">EXPORT .CBZ</div>
        </div>
      </div>
      <div className="mock-status">
        <span>
          <span className="status-dot" /> JSZip ready
        </span>
        <span>NO UPLOAD · FILES STAY LOCAL</span>
      </div>
    </div>
  )
}

function WishlistMock() {
  const rail = [LayoutDashboard, Users, FileText, Car, Settings]
  return (
    <div className="mock mock--wishlist">
      <div className="wl-shell">
        <aside className="wl-rail">
          <span className="wl-logo">W</span>
          <div className="wl-rail__items">
            {rail.map((Icon, index) => (
              <span key={index} className={index === 0 ? 'is-active' : ''}>
                <Icon size={13} />
              </span>
            ))}
          </div>
          <span className="wl-avatar">A</span>
        </aside>
        <div className="wl-main">
          <div className="wl-top">
            <div>
              <span className="mini-label">ADMIN / OVERVIEW</span>
              <strong>Group buying console</strong>
            </div>
            <div className="wl-top__right">
              <span className="wl-chip">
                <ShieldCheck size={10} /> Dealer verified
              </span>
              <span className="wl-avatar">H</span>
            </div>
          </div>
          <div className="wl-stats">
            <div>
              <span>GROUPS</span>
              <strong>Manage</strong>
              <i className="wl-spark wl-spark--a" />
            </div>
            <div>
              <span>QUOTATIONS</span>
              <strong>Monitor</strong>
              <i className="wl-spark wl-spark--b" />
            </div>
            <div>
              <span>PURCHASES</span>
              <strong>Track</strong>
              <i className="wl-spark wl-spark--c" />
            </div>
          </div>
          <div className="wl-grid">
            <div className="wl-table">
              <div className="wl-panel-head">
                <span>QUOTATION QUEUE</span>
                <span>REVISION / 02</span>
              </div>
              {[
                ['G-014', 'Dealer quote', 'Review'],
                ['G-022', 'Revision', 'Pending'],
                ['G-031', 'Purchase', 'Approved'],
                ['G-044', 'Eligibility', 'Checking'],
              ].map(([id, label, status], index) => (
                <div className="wl-row" key={id}>
                  <span className="wl-row__index">0{index + 1}</span>
                  <span className="wl-row__dot" />
                  <span>{id}</span>
                  <span className="wl-row__label">{label}</span>
                  <span className={`wl-state wl-state--${index}`}>{status}</span>
                </div>
              ))}
            </div>
            <div className="wl-side">
              <div className="wl-panel-head">
                <span>ELIGIBLE GROUPS</span>
                <Gauge size={11} />
              </div>
              <div className="wl-orbit">
                <i />
                <i />
                <i />
                <span>
                  <Car size={18} />
                </span>
              </div>
              <div className="wl-mini-row">
                <span>Dealer quotations</span>
                <i>→</i>
              </div>
              <div className="wl-mini-row">
                <span>Group discovery</span>
                <i>→</i>
              </div>
              <div className="wl-progress">
                <span />
              </div>
              <em>Workflow preview</em>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function DeepLensMock() {
  return (
    <div className="mock mock--deeplens">
      <Chrome title="deeplens / report_composer" tag="PDF PIPELINE">
        <span className="mock-chrome__pill">
          <FileText size={9} /> DOCUMENT
        </span>
      </Chrome>
      <div className="dl-layout">
        <div className="dl-document">
          <span className="mini-label">SOURCE / PDF</span>
          <div className="dl-page">
            <div className="dl-page__head">
              <span>DOCUMENT INTELLIGENCE</span>
              <em>01</em>
            </div>
            <div className="dl-page__rule" />
            <i className="dl-text-line dl-text-line--wide" />
            <i className="dl-text-line" />
            <i className="dl-text-line dl-text-line--short" />
            <div className="dl-page__chart">
              <span />
              <span />
              <span />
              <span />
            </div>
            <i className="dl-text-line" />
            <i className="dl-text-line dl-text-line--short" />
            <div className="dl-page__callout">
              <span>KEY SECTION</span>
              <i />
              <i />
            </div>
            <div className="dl-page__foot">
              <span>SOURCE 01</span>
              <span>PAGE 04</span>
            </div>
          </div>
          <div className="dl-thumbs">
            {[1, 2, 3, 4].map((item) => (
              <span key={item} className={item === 2 ? 'is-active' : ''}>
                <i />
              </span>
            ))}
          </div>
        </div>

        <div className="dl-report">
          <span className="mini-label">GENERATED / REPORT</span>
          <div className="dl-report__head">
            <div>
              <strong>Analytical report</strong>
              <span>Composable output</span>
            </div>
            <span className="dl-badge">
              <Sparkles size={10} /> CUSTOM
            </span>
          </div>
          <div className="dl-report__stats">
            <div className="dl-ring">
              <span>PDF</span>
            </div>
            <div>
              <span>PIPELINE</span>
              <strong>INGEST → PARSE</strong>
              <i />
              <strong>COMPOSE → EXPORT</strong>
            </div>
          </div>
          <div className="dl-report__section">
            <div className="dl-section-head">
              <span>01 / SUMMARY</span>
              <span>EDIT</span>
            </div>
            <i className="dl-text-line dl-text-line--wide" />
            <i className="dl-text-line" />
            <i className="dl-text-line dl-text-line--short" />
          </div>
          <div className="dl-report__section">
            <div className="dl-section-head">
              <span>02 / REPORT MODULES</span>
              <span>+ ADD</span>
            </div>
            <div className="dl-modules">
              <span>Overview</span>
              <span className="is-active">Extracted data</span>
              <span>Notes</span>
              <span>Appendix</span>
            </div>
          </div>
          <div className="dl-report__section">
            <div className="dl-section-head">
              <span>03 / ENVIRONMENT</span>
              <span className="dl-ok">VALID</span>
            </div>
            <div className="dl-env">
              <span>MONGO_URI</span>
              <i>•••••••</i>
            </div>
            <div className="dl-env">
              <span>REPORT_MODE</span>
              <i>CUSTOM</i>
            </div>
          </div>
          <div className="dl-export">
            <span>GENERATE REPORT</span>
            <Download size={12} />
          </div>
        </div>
      </div>
    </div>
  )
}

function SourceIqMock() {
  return (
    <div className="mock mock--sourceiq">
      <Chrome title="sourceiq / semantic_search" tag="VECTOR / ATLAS">
        <span className="mock-chrome__pill">
          <Database size={9} /> INDEXED
        </span>
      </Chrome>
      <div className="si-search">
        <Search size={13} />
        <span>how are documents ranked by meaning?</span>
        <em>⌘ K</em>
      </div>
      <div className="si-layout">
        <div className="si-results">
          <div className="si-results__head">
            <span>RETRIEVED CONTEXT</span>
            <span>COSINE / RANK</span>
          </div>
          {[
            ['document_01', 'HIGH MATCH', 0.88],
            ['document_07', 'RELATED', 0.64],
            ['notes_03', 'CONTEXT', 0.47],
          ].map(([name, label, bar], index) => (
            <div className="si-result" key={name}>
              <span className="si-result__index">0{index + 1}</span>
              <div>
                <strong>{name}</strong>
                <span>Embedding chunk · semantic score</span>
                <i>
                  <b style={{ width: `${bar * 100}%` }} />
                </i>
              </div>
              <em>{label}</em>
            </div>
          ))}
          <div className="si-answer">
            <span>
              <Sparkles size={11} /> SYNTHESIS
            </span>
            <p>
              Relevant passages are embedded, compared in vector space, and returned by similarity
              rather than exact keyword matches.
            </p>
          </div>
        </div>

        <div className="si-map">
          <div className="si-map__head">
            <span>VECTOR SPACE</span>
            <span>bge-small</span>
          </div>
          <div className="si-vector">
            <svg viewBox="0 0 240 190" aria-hidden="true">
              <circle cx="120" cy="95" r="86" className="si-glow" />
              <circle cx="120" cy="95" r="70" className="si-grid" />
              <circle cx="120" cy="95" r="42" className="si-grid" />
              <line x1="26" y1="95" x2="214" y2="95" className="si-axis" />
              <line x1="120" y1="14" x2="120" y2="176" className="si-axis" />
              {[
                [58, 58],
                [92, 41],
                [164, 63],
                [181, 112],
                [147, 143],
                [83, 138],
                [61, 105],
                [143, 82],
                [107, 109],
                [125, 126],
              ].map(([cx, cy], index) => (
                <circle
                  key={index}
                  cx={cx}
                  cy={cy}
                  r={index < 3 ? 4 : 2.5}
                  className={index < 3 ? 'si-point si-point--strong' : 'si-point'}
                />
              ))}
              <g className="si-links">
                <line x1="143" y1="82" x2="125" y2="126" />
                <line x1="143" y1="82" x2="164" y2="63" />
                <line x1="125" y1="126" x2="147" y2="143" />
                <line x1="107" y1="109" x2="143" y2="82" />
              </g>
            </svg>
            <span className="si-vector__label si-vector__label--a">query</span>
            <span className="si-vector__label si-vector__label--b">chunk</span>
            <span className="si-vector__label si-vector__label--c">cluster</span>
          </div>
          <div className="si-map__foot">
            <span>EMBEDDINGS</span>
            <span>ATLAS INDEX</span>
            <span>COSINE</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function NextIpMock() {
  const days = ['MON', 'TUE', 'WED', 'THU', 'FRI']
  return (
    <div className="mock mock--nextip">
      <Chrome title="nextip / semester_dashboard" tag="PLANNER">
        <span className="mock-chrome__pill">
          <CalendarDays size={9} /> WEEK 08
        </span>
      </Chrome>
      <div className="ni-layout">
        <aside className="ni-side">
          <span className="ni-logo">
            N<span>IP</span>
          </span>
          <span className="is-active">
            <LayoutDashboard size={13} /> Overview
          </span>
          <span>
            <CalendarDays size={13} /> Timetable
          </span>
          <span>
            <BookOpen size={13} /> Subjects
          </span>
          <span>
            <NotebookPen size={13} /> Notes
          </span>
          <span>
            <Paperclip size={13} /> Files
          </span>
          <div className="ni-side__foot">
            <span>WEEK VIEW</span>
            <i className="status-dot" />
          </div>
        </aside>
        <div className="ni-main">
          <div className="ni-head">
            <div>
              <span className="mini-label">ACADEMIC PLANNER</span>
              <strong>This week, at a glance.</strong>
            </div>
            <span className="ni-month">MONTH / WEEK</span>
          </div>
          <div className="ni-week">
            <div className="ni-week__corner">TIME</div>
            {days.map((day) => (
              <div key={day} className="ni-day">
                {day}
                <span>{day === 'WED' ? '08' : day === 'THU' ? '09' : '10'}</span>
              </div>
            ))}
            {['08:00', '10:00', '12:00', '14:00', '16:00'].map((time, row) => (
              <div className="ni-row" key={time}>
                <span className="ni-time">{time}</span>
                {days.map((day, column) => {
                  const filled = (row + column) % 3 !== 0
                  return (
                    <span
                      key={`${day}-${time}`}
                      className={`ni-slot ${filled ? `ni-slot--${(row + column) % 3}` : ''}`}
                    >
                      {filled && (
                        <>
                          <strong>{['Lecture', 'Lab', 'Study'][(row + column) % 3]}</strong>
                          <i>{['Room A', 'Room B', 'Library'][(row + column) % 3]}</i>
                        </>
                      )}
                    </span>
                  )
                })}
              </div>
            ))}
          </div>
          <div className="ni-bottom">
            <div className="ni-note">
              <span className="mini-label">PINNED NOTE</span>
              <strong>Operating systems / review</strong>
              <p>Process scheduling notes and a few reference files.</p>
              <div>
                <span>
                  <Paperclip size={9} /> 03 files
                </span>
                <span>OPEN →</span>
              </div>
            </div>
            <div className="ni-subjects">
              <span className="mini-label">SUBJECTS</span>
              {['Operating Systems', 'DBMS', 'Networks'].map((subject, index) => (
                <div key={subject}>
                  <i className={`ni-subject-dot ni-subject-dot--${index}`} />
                  <span>{subject}</span>
                  <em>→</em>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function LinuxMock() {
  return (
    <div className="mock mock--linux">
      <div className="lx-desktop">
        <div className="lx-panel">
          <span className="lx-app-grid">
            <i />
            <i />
            <i />
          </span>
          <span className="lx-panel__center">KDE / PLASMA</span>
          <span className="lx-panel__status">
            <TerminalSquare size={10} /> <Package size={10} /> 21:07
          </span>
        </div>
        <div className="lx-widget lx-widget--clock">
          <span>LOCAL / DEMO</span>
          <strong>21:07</strong>
          <em>WED</em>
        </div>
        <div className="lx-window">
          <Chrome title="fish / ~" tag="SHELL">
            <span className="mock-chrome__pill">KONSOLE</span>
          </Chrome>
          <div className="lx-term">
            <p>
              <span className="lx-prompt">❯</span> fastfetch
            </p>
            <div className="lx-fetch">
              <pre>{`      /\\      DISTRO   Linux
     /  \\     SHELL    fish
    / /\\ \\    DESKTOP  KDE Plasma
   / ____ \\   PKG      pacman · paru
  /_/    \\_\\  TERM     Konsole`}</pre>
              <div className="lx-fetch__blocks">
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
            <p>
              <span className="lx-prompt">❯</span> ls ~/rice
            </p>
            <p className="lx-output">panel/ theme/ fish/ fastfetch/ wallpapers/</p>
            <p>
              <span className="lx-prompt">❯</span> <span className="lx-caret" />
            </p>
          </div>
        </div>
        <div className="lx-dock">
          {[TerminalSquare, Layers, Settings, FileText].map((Icon, index) => (
            <span key={index}>
              <Icon size={13} />
            </span>
          ))}
        </div>
        <div className="lx-distros">
          <span>ARCH</span>
          <span>FEDORA</span>
          <span>NIXOS</span>
        </div>
      </div>
    </div>
  )
}

function OsMock() {
  return (
    <div className="mock mock--os">
      <div className="os-stage">
        <div className="os-window os-window--back">
          <div className="os-title">
            <span>VM / GUEST 03</span>
            <i />
            <i />
          </div>
          <div className="os-screen">
            <div className="os-bar" />
            <div className="os-center">
              <Box size={20} />
              <span>BOOT / INSPECT</span>
            </div>
          </div>
        </div>
        <div className="os-window os-window--mid">
          <div className="os-title">
            <span>VM / GUEST 02</span>
            <i />
            <i />
          </div>
          <div className="os-screen">
            <div className="os-bar" />
            <div className="os-terminal">
              <span>$ uname -a</span>
              <span>guest system</span>
              <span>$ _</span>
            </div>
          </div>
        </div>
        <div className="os-window os-window--front">
          <div className="os-title">
            <span>VM / GUEST 01</span>
            <i />
            <i />
          </div>
          <div className="os-screen">
            <div className="os-bar" />
            <div className="os-desktop">
              <span className="os-icon">
                <MonitorPlay size={17} />
              </span>
              <span className="os-icon">
                <HardDrive size={17} />
              </span>
              <span className="os-icon">
                <TerminalSquare size={17} />
              </span>
            </div>
            <div className="os-dock" />
          </div>
        </div>
        <div className="os-tools">
          <span>
            <Layers size={10} /> VirtualBox
          </span>
          <span>
            <TerminalSquare size={10} /> QEMU
          </span>
          <span>
            <Box size={10} /> GNOME Boxes
          </span>
        </div>
      </div>
    </div>
  )
}

function NetworkMock() {
  return (
    <div className="mock mock--network">
      <Chrome title="packet_tracer / dns_lab" tag="ACADEMIC">
        <span className="mock-chrome__pill">
          <Network size={9} /> TOPOLOGY
        </span>
      </Chrome>
      <div className="net-layout">
        <div className="net-canvas">
          <svg viewBox="0 0 460 250" aria-hidden="true">
            <g className="net-links">
              <path d="M104 68 L230 126" />
              <path d="M104 186 L230 126" />
              <path d="M230 126 L344 70" />
              <path d="M230 126 L348 182" />
              <path d="M344 70 L348 182" className="is-dashed" />
            </g>
            <g className="net-pulse">
              <circle cx="104" cy="68" r="3" />
              <circle cx="230" cy="126" r="3" />
              <circle cx="344" cy="70" r="3" />
              <circle cx="348" cy="182" r="3" />
            </g>
            <g className="net-node" transform="translate(104 68)">
              <rect x="-35" y="-22" width="70" height="44" rx="7" />
              <text x="0" y="-4">PC / 01</text>
              <text x="0" y="10" className="net-node__sub">192.168.1.10</text>
            </g>
            <g className="net-node net-node--switch" transform="translate(230 126)">
              <rect x="-42" y="-20" width="84" height="40" rx="7" />
              <text x="0" y="-3">SWITCH</text>
              <text x="0" y="11" className="net-node__sub">L2 / 24 PORT</text>
            </g>
            <g className="net-node" transform="translate(344 70)">
              <rect x="-35" y="-22" width="70" height="44" rx="7" />
              <text x="0" y="-4">SERVER</text>
              <text x="0" y="10" className="net-node__sub">WEB / 80</text>
            </g>
            <g className="net-node net-node--dns" transform="translate(348 182)">
              <rect x="-35" y="-22" width="70" height="44" rx="7" />
              <text x="0" y="-4">DNS</text>
              <text x="0" y="10" className="net-node__sub">A RECORD</text>
            </g>
            <g className="net-label" transform="translate(168 83)">
              <text>copper / straight</text>
            </g>
            <g className="net-label" transform="translate(282 155)">
              <text>resolve / query</text>
            </g>
          </svg>
          <div className="net-legend">
            <span>
              <i className="net-legend__line" /> LINK
            </span>
            <span>
              <i className="net-legend__dot" /> DEVICE
            </span>
            <span>
              <i className="net-legend__dash" /> DNS PATH
            </span>
          </div>
        </div>
        <div className="net-config">
          <div className="net-config__head">
            <span>DNS CONFIG</span>
            <span>SIMULATED</span>
          </div>
          <div className="net-config__row">
            <span>HOST</span>
            <strong>server.lab</strong>
          </div>
          <div className="net-config__row">
            <span>TYPE</span>
            <strong>A</strong>
          </div>
          <div className="net-config__row">
            <span>ADDRESS</span>
            <strong>192.168.1.20</strong>
          </div>
          <div className="net-config__row">
            <span>SERVICE</span>
            <strong>DNS / ON</strong>
          </div>
          <div className="net-config__cmd">
            <span>$</span> nslookup server.lab
          </div>
          <div className="net-config__result">
            <span>Name:</span>
            <strong>server.lab</strong>
            <span>Address:</span>
            <strong>192.168.1.20</strong>
          </div>
          <div className="net-config__foot">
            <span className="status-dot" /> SERVICE RESOLVES
          </div>
        </div>
      </div>
    </div>
  )
}

const visualMap = {
  cbz: CbzMock,
  wishlist: WishlistMock,
  deeplens: DeepLensMock,
  sourceiq: SourceIqMock,
  nextip: NextIpMock,
  linux: LinuxMock,
  os: OsMock,
  network: NetworkMock,
}

export function ProjectVisual({ project }) {
  const Visual = visualMap[project.visual] ?? CbzMock

  return (
    <div
      className={`project-visual project-visual--${project.visual}`}
      style={{ '--project-accent': project.accent, '--project-accent-2': project.accentSecondary }}
      aria-hidden="true"
    >
      <div className="project-visual__inner">
        <Visual />
      </div>
      <span className="project-visual__disclaimer">ILLUSTRATIVE INTERFACE · NOT A SCREENSHOT</span>
    </div>
  )
}
