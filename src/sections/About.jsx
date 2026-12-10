import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, CircleDot, Plus } from 'lucide-react'
import { profile } from '../data/profile'
import { Reveal, Stagger, StaggerItem } from '../components/Reveal'

const focuses = [
  {
    id: 'web',
    index: '01',
    label: 'Web interfaces',
    title: 'Interfaces with intent',
    description:
      'Building responsive React experiences that stay clear while carrying a strong visual idea.',
    tags: ['React.js', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    id: 'backend',
    index: '02',
    label: 'Backend & data',
    title: 'Structure behind the screen',
    description:
      'Connecting APIs, document databases, validation, and processing pipelines into applications that hold together.',
    tags: ['Node.js', 'Express.js', 'TypeScript', 'MongoDB'],
  },
  {
    id: 'retrieval',
    index: '03',
    label: 'AI & retrieval',
    title: 'Search by meaning',
    description:
      'Exploring embeddings, vector indexes, and semantic ranking to make document collections easier to navigate.',
    tags: ['Embeddings', 'Vector Search', 'Semantic Search', 'MongoDB Atlas'],
  },
  {
    id: 'linux',
    index: '04',
    label: 'Linux & systems',
    title: 'Under the desktop',
    description:
      'Learning the operating system by changing it: distributions, shells, packages, virtual machines, and networks.',
    tags: ['Arch Linux', 'Fedora', 'NixOS', 'QEMU', 'DNS'],
  },
]

const manifestRows = [
  ['NAME', profile.name.toUpperCase()],
  ['ROLE', 'CS STUDENT / DEVELOPER'],
  ['ENVIRONMENT', 'LINUX'],
  ['FOCUS', 'WEB · DATA · RETRIEVAL · SYSTEMS'],
  ['MODE', 'BUILD → TEST → UNDERSTAND'],
]

export function About() {
  const [activeFocus, setActiveFocus] = useState(focuses[0])
  const reduceMotion = useReducedMotion()

  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="section-topline">
          <span className="eyebrow">
            <span>01</span> ABOUT / THE OPERATOR
          </span>
          <span className="section-topline__note">INTRODUCTION · MANIFEST · FOCUS</span>
        </div>

        <div className="about__heading">
          <Reveal>
            <h2 className="about__title">
              Curious by default.
              <br />
              <span className="serif">Engineer</span> by practice.
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="about__lead-wrap">
            <p className="about__lead">
              A Computer Science student who learns by opening things up, building the next version,
              and asking how the pieces actually fit.
            </p>
            <span className="about__coordinate">INDEX / 01</span>
          </Reveal>
        </div>

        <div className="about__body">
          <div className="about__copy">
            <Stagger className="about__paragraphs">
              {profile.about.map((paragraph, index) => (
                <StaggerItem key={paragraph} className="about__paragraph-row">
                  <span className="about__paragraph-index">0{index + 1}</span>
                  <p>{paragraph}</p>
                </StaggerItem>
              ))}
            </Stagger>

            <Reveal delay={0.1} className="about__aside">
              <CircleDot size={16} />
              <p>
                The through-line is simple: use the project as the lesson, then follow the question
                one layer deeper.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="about__side">
            <div className="manifest" data-cursor="PROFILE">
              <div className="manifest__top">
                <span className="manifest__path">~/hasnain/manifest</span>
                <span className="manifest__status">READ / ONLY</span>
              </div>
              <div className="manifest__body">
                <p className="manifest__command">
                  <span>$</span> whoami --verbose
                </p>
                {manifestRows.map(([key, value]) => (
                  <div className="manifest__row" key={key}>
                    <span>{key}</span>
                    <strong>{value}</strong>
                  </div>
                ))}
                <div className="manifest__stack">
                  <span>STACK SIGNAL</span>
                  <div className="manifest__signals">
                    <i>WEB</i>
                    <i>DATA</i>
                    <i>AI</i>
                    <i>SYS</i>
                  </div>
                </div>
              </div>
              <div className="manifest__foot">
                <span>NO SCORES. NO BADGES.</span>
                <span>JUST THE WORK.</span>
              </div>
            </div>

            <div className="focus-index">
              <div className="focus-index__head">
                <span>FOCUS INDEX</span>
                <span>SELECT A LAYER</span>
              </div>
              <div className="focus-index__tabs" role="group" aria-label="Areas of focus">
                {focuses.map((focus) => (
                  <button
                    key={focus.id}
                    type="button"
                    className={`focus-tab ${activeFocus.id === focus.id ? 'is-active' : ''}`}
                    onClick={() => setActiveFocus(focus)}
                    aria-pressed={activeFocus.id === focus.id}
                  >
                    <span>{focus.index}</span>
                    {focus.label}
                    <Plus size={13} className="focus-tab__icon" />
                  </button>
                ))}
              </div>

              <div className="focus-index__detail" aria-live="polite">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeFocus.id}
                    initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.28 }}
                  >
                    <div className="focus-index__detail-head">
                      <h3>{activeFocus.title}</h3>
                      <ArrowUpRight size={18} />
                    </div>
                    <p>{activeFocus.description}</p>
                    <div className="focus-index__tags">
                      {activeFocus.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
