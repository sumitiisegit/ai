export interface WhatIsAiCard {
  id: string
  title: string
  description: string
}

export type CourseSubsection = 'ai_basics' | 'practical_developers' | 'advanced_research'
export type CourseLevel = 'beginner' | 'intermediate' | 'advanced'

export interface Course {
  id: string
  subsection: CourseSubsection
  title: string
  description: string
  level: CourseLevel
  timeCommitment: string
  url: string
}

export type ToolCategory =
  | 'writing_content'
  | 'coding_development'
  | 'video_design'
  | 'business_operations'
  | 'stock_analysis'

export interface Tool {
  id: string
  name: string
  description: string
  category: ToolCategory
  tags: string[]
  url: string
}

export interface NewsItem {
  id: string
  title: string
  source: string
  date: string
  summary: string
  url: string
}

export interface ResearchItem {
  id: string
  title: string
  source: string
  date: string
  summary: string
  url: string
}
