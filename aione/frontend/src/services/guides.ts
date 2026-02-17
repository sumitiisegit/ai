const GUIDES_BASE = '/guides'

export async function fetchGuideMarkdown(slug: string): Promise<string> {
  const res = await fetch(`${GUIDES_BASE}/${slug}.md`)
  if (!res.ok) throw new Error(`Guide not found: ${slug}`)
  return res.text()
}
