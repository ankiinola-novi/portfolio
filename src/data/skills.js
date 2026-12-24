export const skillCategories = [
  {
    id: 'languages',
    label: 'Languages',
    color: '#8fcaff',
    items: ['Python', 'C++', 'JavaScript', 'HTML', 'CSS', '8086 Assembly'],
  },
  {
    id: 'linux',
    label: 'Linux & OS',
    color: '#6ee7d5',
    items: [
      'Linux',
      'CachyOS',
      'Arch Linux ecosystem',
      'KDE Plasma',
      'Bash',
      'Fish',
      'Pacman',
      'Paru',
    ],
  },
  {
    id: 'development',
    label: 'Development',
    color: '#b39dff',
    items: ['Git', 'GitHub', 'OpenCode', 'Web Development', 'Local Browser Applications'],
  },
  {
    id: 'other',
    label: 'Other',
    color: '#ffc98f',
    items: [
      'Photoshop',
      'Graphic Design',
      'Computer Hardware',
      'Virtualization',
      'Technical Research',
      'Content Writing',
    ],
  },
]

export const allSkills = skillCategories.flatMap((category) =>
  category.items.map((name) => ({
    name,
    category: category.id,
    color: category.color,
  })),
)
