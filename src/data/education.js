import { Briefcase, Building2 } from 'lucide-react'

/**
 * EXPERIENCE DATA - Edit this file to add your company experiences
 * Just fill in the details for each experience object below
 */
export const education = {
  degree: 'Bachelor of Computer Applications',
  short: 'BCA',
  institution: 'MDCE',
  status: 'PURSUING',
  location: 'Delhi, India',
  summary: 'Currently pursuing a BCA with a focus on programming fundamentals, web technologies, databases and software engineering.',
  focus: [
    'Programming fundamentals',
    'Web technologies',
    'Databases',
    'Software engineering',
  ],
}

/**
 * YOUR COMPANY EXPERIENCES
 * Add/edit your 2 company experiences here
 * Duplicate the template objects and fill in your details
 */
export const experience = [
  
  {
    id: 'company-2',
    role: 'SEO Executive',
    company: 'Lines Digital Marketing Agency',
    period: '2026 - Present',
    location: 'Delhi',
    icon: Building2,
    summary: 'Managing SEO activities, keyword research, website optimization, competitor analysis and link-building strategies.',
    highlights: [
      'Keyword Research',
      'Performance Tracking',
      'Off-Page SEO',
      'Website Auditing',
      'Link Building',
      'Backlink Analysis',
      'Content Optimization',
    ],
  },
  {
    id: 'company-1',
    role: 'SEO Intern',
    company: 'Welatino Traveltech LLP',
    period: 'DEC 2025 - MAY 2026',
    location: 'Noida',
    icon: Briefcase,
    summary: 'Worked on keyword research, off-page SEO, competitor analysis, content optimization and backlink analysis.',
    highlights: [
      'Keyword Research',
      'Off-Page SEO',
      'Competitor Analysis',
      'Content Optimization',
      'Backlink Analysis',
    ],
  }
]

export const navMeta = 'BCA // 1 YEAR SEO // FULL STACK'