/**
 * Project schema
 * --------------
 * featured: true  -> rendered as the large flagship project
 * featured: false -> rendered in the orbiting project grid
 *
 * repo / demo: add a real URL when one exists. The UI omits missing links
 * instead of inventing them.
 * captures: add real screenshot paths (for example '/shots/editor-01.png')
 * and the featured preview area will render them.
 */
export const projects = [
  {
    id: 'cbz-manga-editor',
    featured: true,
    index: '01',
    title: 'CBZ Manga Editor',
    titleLead: 'CBZ',
    titleRest: 'Manga Editor',
    category: 'Browser tool · Local-first',
    status: 'Local processing · no uploads',
    summary:
      'A locally running browser-based application for editing and managing CBZ manga and manhua archives.',
    description:
      'Import an archive, inspect its pages, remove or crop what you do not need, then export a clean CBZ. Everything happens in the browser, so the files never leave the machine.',
    features: [
      'Import CBZ archives',
      'Drag-and-drop file importing',
      'Preview individual pages',
      'Delete unwanted pages',
      'Crop individual pages',
      'Export edited chapters as CBZ',
      'Preserve original files',
      'Overwrite or save as a new file',
      'Local processing, no cloud uploads',
    ],
    tech: ['JavaScript', 'HTML', 'CSS', 'Git', 'GitHub', 'OpenCode'],
    repo: null,
    demo: null,
    captures: [],
  },
]

export const featuredProject = projects.find((project) => project.featured) ?? null
export const otherProjects = projects.filter((project) => !project.featured)
