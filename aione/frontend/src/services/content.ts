import type {
  WhatIsAiCard,
  Course,
  Tool,
  NewsItem,
  ResearchItem,
} from '../types/content'

const DATA_BASE = '/data'

async function fetchJson<T>(path: string): Promise<T> {
  const res = await fetch(`${DATA_BASE}/${path}`)
  if (!res.ok) throw new Error(`Failed to load ${path}: ${res.status}`)
  return res.json() as Promise<T>
}

export async function getWhatIsAiCards(): Promise<WhatIsAiCard[]> {
  return fetchJson<WhatIsAiCard[]>('what-is-ai.json')
}

export async function getCourses(): Promise<Course[]> {
  return fetchJson<Course[]>('courses.json')
}

export async function getTools(): Promise<Tool[]> {
  return fetchJson<Tool[]>('tools.json')
}

export async function getNews(): Promise<NewsItem[]> {
  return fetchJson<NewsItem[]>('news.json')
}

export async function getResearch(): Promise<ResearchItem[]> {
  return fetchJson<ResearchItem[]>('research.json')
}

export function getToolsByCategory(tools: Tool[], category: Tool['category']): Tool[] {
  return tools.filter((t) => t.category === category)
}

export const TOOL_CATEGORY_ORDER: Tool['category'][] = [
  'writing_content',
  'coding_development',
  'video_design',
  'business_operations',
  'stock_analysis',
]

export const TOOL_CATEGORY_LABELS: Record<Tool['category'], string> = {
  writing_content: 'Writing & content',
  coding_development: 'Coding & development',
  video_design: 'Video & design',
  business_operations: 'Business & operations',
  stock_analysis: 'Stock-analysis helpers',
}

export const COURSE_SUBSECTION_ORDER: Course['subsection'][] = [
  'ai_basics',
  'practical_developers',
  'advanced_research',
]

export const COURSE_SUBSECTION_LABELS: Record<Course['subsection'], string> = {
  ai_basics: 'AI basics',
  practical_developers: 'Practical AI for developers',
  advanced_research: 'Advanced AI & research',
}
