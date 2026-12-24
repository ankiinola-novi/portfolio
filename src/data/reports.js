/**
 * Report schema
 * -------------
 * {
 *   id: 'TX-001',
 *   title: 'Project architecture note',
 *   description: 'A short abstract of the document.',
 *   href: '/reports/architecture.pdf',
 *   format: 'PDF · 7p',
 *   signal: 86, // 0-100, drives the signal bar
 * }
 *
 * Drop the real document into public/reports/ and add its entry here.
 * The archive renders a designed empty state while this list is empty.
 */
export const reports = []

// Formats the archive is ready to host. These are capabilities, not claims
// that documents already exist.
export const reportChannels = ['PDF', 'DOCX', 'Markdown', 'Diagrams']
