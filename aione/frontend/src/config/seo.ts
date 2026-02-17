import { getGuideBySlug } from './guides'

/**
 * Base URL for canonical and Open Graph URLs. Replace with your production URL.
 * Add public/og-image.png (e.g. 1200×630) for Open Graph previews on the home page.
 */
export const SITE_BASE_URL = 'https://aihub.example.com'

export interface PageSeo {
  title: string
  description: string
  openGraph?: {
    title?: string
    description?: string
    image?: string
    url?: string
    type?: string
  }
}

export const PAGE_SEO: Record<string, PageSeo> = {
  '/': {
    title: 'AI Hub – Your One-Stop AI Platform',
    description:
      'Understand, learn, and use AI—curated for you. Take a short quiz and get a personalized dashboard with the right tools, courses, and news.',
    openGraph: {
      title: 'AI Hub – Your One-Stop AI Platform',
      description:
        'Understand, learn, and use AI—curated for you. Take a short quiz and get a personalized dashboard with the right tools, courses, and news.',
      image: `${SITE_BASE_URL}/og-image.png`,
      url: SITE_BASE_URL,
      type: 'website',
    },
  },
  '/learn': {
    title: 'Learn AI – Courses & Learning Paths | AI Hub',
    description:
      'Courses and learning paths at the right level for you: AI basics, practical AI for developers, and advanced AI & research.',
  },
  '/play': {
    title: 'Play & Explore – AI Games & Experiments | AI Hub',
    description:
      'AI games for kids and try-it-yourself AI experiments. Educational and fun.',
  },
  '/tools': {
    title: 'Tools & Agents – Curated AI Tools | AI Hub',
    description:
      'Curated AI tools for writing, coding, design, business, and more. Find the right tool for your task.',
  },
  '/news': {
    title: 'News & Research – Latest AI Updates | AI Hub',
    description:
      'Latest AI news and plain-English research paper summaries. Stay updated with the AI world.',
  },
  '/profile': {
    title: 'My Profile – Preferences & Saved Items | AI Hub',
    description:
      'Manage your AI Hub profile, quiz preferences, and saved courses, tools, and articles.',
  },
  '/guides': {
    title: 'Guides – AI How-To & Tutorials | AI Hub',
    description:
      'Markdown-based guides: AI for Java and .NET developers, AI games for kids learning math, and more.',
  },
}

export function getSeoForPath(pathname: string): PageSeo | undefined {
  const exact = PAGE_SEO[pathname]
  if (exact) return exact
  const guideMatch = pathname.match(/^\/guides\/([^/]+)$/)
  if (guideMatch) {
    const guide = getGuideBySlug(guideMatch[1])
    if (guide) {
      return {
        title: `${guide.title} | AI Hub Guides`,
        description: guide.description,
      }
    }
  }
  return PAGE_SEO['/']
}
