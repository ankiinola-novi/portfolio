export const skillCategories = [
  {
    id: 'programming',
    index: '01',
    title: 'Programming',
    description: 'Languages for problem solving, low-level curiosity, and building.',
    items: [
      { name: 'Python', note: 'General-purpose language for scripting and backend experiments.' },
      { name: 'C++', note: 'Systems-oriented language for core programming concepts.' },
      { name: 'JavaScript', note: 'The language behind the web interfaces and APIs I build.' },
      { name: '8086 Assembly', note: 'Low-level programming explored through computer architecture.' },
    ],
  },
  {
    id: 'frontend',
    index: '02',
    title: 'Frontend',
    description: 'Interfaces, structure, and motion on the web.',
    items: [
      { name: 'HTML', note: 'Semantic structure for the web.' },
      { name: 'CSS', note: 'Layout, visual systems, and responsive styling.' },
      { name: 'React.js', note: 'Component-driven interfaces and interactive application state.' },
    ],
  },
  {
    id: 'backend',
    index: '03',
    title: 'Backend',
    description: 'APIs, services, and the logic between the interface and the data.',
    items: [
      { name: 'Node.js', note: 'JavaScript runtime for server-side applications.' },
      { name: 'Express.js', note: 'Minimal HTTP framework for building APIs.' },
      { name: 'TypeScript', note: 'Typed JavaScript for larger backend codebases.' },
      { name: 'REST APIs', note: 'Resource-oriented interfaces between clients and services.' },
    ],
  },
  {
    id: 'databases',
    index: '04',
    title: 'Databases',
    description: 'Documents, persistence, and retrieval beyond keywords.',
    items: [
      { name: 'MongoDB', note: 'Document database for application data.' },
      { name: 'MongoDB Atlas', note: 'Managed MongoDB with cloud tooling and vector search.' },
      { name: 'Vector Search', note: 'Similarity-based retrieval over embedded content.' },
    ],
  },
  {
    id: 'ai',
    index: '05',
    title: 'AI & Retrieval',
    description: 'Turning documents into representations that can be searched by meaning.',
    items: [
      { name: 'Embeddings', note: 'Dense vector representations of text or documents.' },
      { name: 'Semantic Search', note: 'Retrieval ranked by meaning instead of exact words.' },
      {
        name: 'BAAI/bge-small-en-v1.5',
        note: 'A compact English embedding model explored through SOURCEIQ.',
      },
    ],
  },
  {
    id: 'linux',
    index: '06',
    title: 'Linux',
    description: 'Distributions, shells, and package workflows learned by experimenting.',
    items: [
      { name: 'CachyOS', note: 'Arch-based distribution with performance-focused builds.' },
      { name: 'Arch Linux', note: 'Rolling-release distribution built around pacman.' },
      { name: 'Fedora', note: 'Distribution using the DNF package workflow.' },
      { name: 'NixOS', note: 'Declarative, reproducible system configuration.' },
      { name: 'EndeavourOS', note: 'Arch-based distribution with a terminal-first spirit.' },
      { name: 'Garuda Linux', note: 'Arch-based, desktop-focused distribution.' },
      { name: 'Alpine Linux', note: 'Small, security-minded distribution using apk.' },
      { name: 'Bash', note: 'Shell scripting and command-line automation.' },
      { name: 'Fish', note: 'Interactive shell with friendly defaults.' },
      { name: 'Pacman', note: 'Arch package manager.' },
      { name: 'Paru', note: 'AUR helper for Arch-based systems.' },
      { name: 'DNF', note: 'Fedora package manager.' },
    ],
  },
  {
    id: 'development',
    index: '07',
    title: 'Development',
    description: 'The tools around the code: versions, collaboration, and agentic workflows.',
    items: [
      { name: 'Git', note: 'Version control for tracking and shaping changes.' },
      { name: 'GitHub', note: 'Remote repositories and collaboration.' },
      { name: 'OpenCode', note: 'Agentic coding workflows in the terminal and editor.' },
    ],
  },
  {
    id: 'virtualization',
    index: '08',
    title: 'Virtualization',
    description: 'Isolated machines for testing systems without breaking the host.',
    items: [
      { name: 'VirtualBox', note: 'Desktop virtualization for guest operating systems.' },
      { name: 'QEMU', note: 'Flexible machine emulation and virtualization.' },
      { name: 'GNOME Boxes', note: 'Simple virtual machine management on Linux.' },
    ],
  },
  {
    id: 'networking',
    index: '09',
    title: 'Networking',
    description: 'Topologies, services, and how names become addresses.',
    items: [
      { name: 'Cisco Packet Tracer', note: 'Network simulation for topology exercises.' },
      { name: 'DNS', note: 'Name resolution and service configuration.' },
    ],
  },
  {
    id: 'design',
    index: '10',
    title: 'Design',
    description: 'A visual tool for shaping assets and interfaces.',
    items: [{ name: 'Adobe Photoshop', note: 'Image editing and visual composition.' }],
  },
]

export const allSkills = skillCategories.flatMap((category) =>
  category.items.map((item) => ({ ...item, category: category.title })),
)
