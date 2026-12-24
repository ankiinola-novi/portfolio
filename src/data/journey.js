/**
 * Experience is presented as a constellation you can navigate.
 * Each entry carries its own star formation; `stars` are the labelled points,
 * `companions` are the fainter stars that complete the figure.
 * Coordinates are normalised (0-1) inside the stage.
 */
export const experience = [
  {
    id: 'software',
    title: 'Independent Software Development',
    period: 'Ongoing',
    constellation: 'Orion',
    summary:
      'Building complete tools on my own, from the first interface sketch to the archive logic underneath. The CBZ Manga Editor is the current centre of gravity.',
    stars: [
      { x: 0.1, y: 0.1, label: 'CBZ Manga Editor', note: 'local-first browser tool' },
      { x: 0.685, y: 0.149, label: 'JavaScript · HTML · CSS', note: 'the web stack' },
      { x: 0.549, y: 0.461, label: 'Git · GitHub · OpenCode', note: 'workflow' },
      { x: 0.237, y: 0.9, label: 'Solo, end to end', note: 'design to export' },
    ],
    lines: [
      [0, 1],
      [1, 2],
      [2, 3],
    ],
    companions: [
      [0.471, 0.503],
      [0.374, 0.538],
      [0.9, 0.831],
    ],
  },
  {
    id: 'linux',
    title: 'Linux and Operating System Exploration',
    period: 'Ongoing',
    constellation: 'Cassiopeia',
    summary:
      'Using Linux as both a daily environment and a laboratory: distributions, desktops, shells, package managers, and the system underneath.',
    stars: [
      { x: 0.1, y: 0.1, label: 'CachyOS', note: 'daily driver' },
      { x: 0.314, y: 0.486, label: 'Arch ecosystem', note: 'pacman · paru' },
      { x: 0.664, y: 0.9, label: 'KDE Plasma', note: 'desktop' },
      { x: 0.9, y: 0.606, label: 'Bash · Fish', note: 'shells' },
    ],
    lines: [
      [0, 1],
      [1, 2],
      [2, 3],
    ],
    companions: [[0.534, 0.43]],
  },
  {
    id: 'projects',
    title: 'Personal Development Projects',
    period: 'Ongoing',
    constellation: 'Ursa Major',
    summary:
      'Small experiments that turn into practical software: browser tools, interface studies, visual work, and machines set up to be broken safely.',
    stars: [
      { x: 0.889, y: 0.1, label: 'Browser applications', note: 'practical tools' },
      { x: 0.899, y: 0.446, label: 'Graphic design', note: 'Photoshop' },
      { x: 0.545, y: 0.403, label: 'Computer hardware', note: 'hands-on' },
      { x: 0.1, y: 0.9, label: 'Virtualization', note: 'test environments' },
    ],
    lines: [
      [0, 1],
      [1, 2],
      [2, 3],
    ],
    companions: [
      [0.647, 0.618],
      [0.356, 0.472],
      [0.21, 0.538],
    ],
  },
  {
    id: 'studies',
    title: 'Computer Science Studies',
    period: 'Ongoing',
    constellation: 'Perseus',
    summary:
      'The academic layer: how programs are structured, how operating systems schedule and allocate, and what the processor actually executes.',
    stars: [
      { x: 0.9, y: 0.1, label: 'Operating systems', note: 'processes · memory' },
      { x: 0.609, y: 0.315, label: 'Computer architecture', note: 'the machine below' },
      { x: 0.328, y: 0.439, label: 'Python · C++', note: 'core languages' },
      { x: 0.1, y: 0.9, label: '8086 Assembly', note: 'closer to the metal' },
    ],
    lines: [
      [0, 1],
      [1, 2],
      [2, 3],
    ],
    companions: [[0.852, 0.844]],
  },
]
