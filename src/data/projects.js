/**
 * Mission briefs.
 * demo / repo: set a real URL when available; null renders a locked "pending" chip.
 * status: DEPLOYED | ACTIVE | IN PROGRESS | ARCHIVED
 */
export const projects = [
  
{
  id: 'MSN-01',
  title: 'Bulk Backlink Index Checker',
  subtitle: 'Chrome Extension & SEO Automation Tool',
  status: 'COMPLETED',
  year: '2026',
  image: '/images/projects/indexcheck-pro.svg',

  description:
    'A Chrome extension designed to simplify bulk Google indexing checks. Users can submit multiple URLs and check their indexing status through an intuitive interface without manually searching each URL.',

  longDescription:
    'IndexCheck Pro is an SEO automation tool built to streamline the process of checking Google indexing status for multiple URLs. It combines a Chrome Extension interface with a Flask backend to process URL lists sequentially and display indexing results. The project focuses on reducing repetitive SEO tasks, simplifying bulk URL analysis and providing a user-friendly workflow for SEO professionals.',

  tech: [
    'JavaScript',
    'Chrome Extension',
    'Manifest V3',
    'HTML',
    'CSS',
  ],

  objectives: [
    'Check Google indexing status for multiple URLs',
    'Provide a simple Chrome Extension interface',
    'Automate sequential URL checking',
    'Reduce repetitive manual SEO tasks',
    'Display indexed and non-indexed URL results',
    'Create a user-friendly SEO automation workflow'
  ],

  role: 'SEO AUTOMATION Tool ',
  class: 'SEO AUTOMATION',

  demo: null,
  repo: 'https://github.com/officialamitx/-IndexCheck-Pro',
},

]

export const projectStatusStyles = {
  DEPLOYED: { color: '#c9f24b', label: 'DEPLOYED' },
  COMPLETED: { color: '#c9f24b', label: 'COMPLETED' },
  ACTIVE: { color: '#6fb6e8', label: 'ACTIVE' },
  'IN PROGRESS': { color: '#eba94b', label: 'IN PROGRESS' },
  ARCHIVED: { color: '#8a9a6d', label: 'ARCHIVED' },
}
