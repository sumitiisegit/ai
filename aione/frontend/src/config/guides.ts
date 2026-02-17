export interface GuideMeta {
  slug: string
  title: string
  description: string
}

export const GUIDES: GuideMeta[] = [
  {
    slug: 'ai-java-developers',
    title: 'AI for Java developers',
    description: 'Practical guide to using AI in your Java and Spring workflow—code, tests, and docs.',
  },
  {
    slug: 'ai-dotnet-developers',
    title: 'AI for .NET developers',
    description: 'How to use AI assistants in your C# and .NET workflow, with example prompts.',
  },
  {
    slug: 'ai-games-kids-math',
    title: 'AI games for kids learning math',
    description: 'Safe, fun ways to use AI-powered games to support math learning at home.',
  },
]

export function getGuideBySlug(slug: string): GuideMeta | undefined {
  return GUIDES.find((g) => g.slug === slug)
}
