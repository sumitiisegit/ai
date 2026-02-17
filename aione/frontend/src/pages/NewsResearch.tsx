import { useEffect, useState } from 'react'
import {
  Button,
  Card,
  CardTitle,
  CardDescription,
  CardMeta,
  CardAction,
  PageHeader,
  Section,
  Tabs,
} from '../components/ui'
import { getNews, getResearch } from '../services/content'
import type { NewsItem, ResearchItem } from '../types/content'

const TABS = ['Latest AI news', 'Research paper summaries']

export default function NewsResearch() {
  const [activeTab, setActiveTab] = useState(0)
  const [news, setNews] = useState<NewsItem[]>([])
  const [research, setResearch] = useState<ResearchItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    Promise.all([getNews(), getResearch()])
      .then(([n, r]) => {
        setNews(n)
        setResearch(r)
      })
      .catch((e) => setError(e instanceof Error ? e.message : 'Failed to load content'))
      .finally(() => setLoading(false))
  }, [])

  if (error) {
    return (
      <div className="rounded-lg bg-red-50 border border-red-200 p-4 text-red-800">
        {error}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="News & Research"
        description="Latest AI news and plain-English research paper summaries."
      />

      <Tabs tabs={TABS} activeIndex={activeTab} onSelect={setActiveTab} />

      {loading ? (
        <div className="text-slate-500 py-8">Loading…</div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Section title="Latest AI news">
            <div className="space-y-4">
              {news.length === 0 ? (
                <p className="text-slate-600">No news items yet.</p>
              ) : (
                news.map((item) => (
                  <Card key={item.id} padding="md">
                    <CardTitle className="text-base">{item.title}</CardTitle>
                    <CardMeta>{item.source} · {item.date}</CardMeta>
                    <CardDescription className="mt-1">{item.summary}</CardDescription>
                    <CardAction>
                      <a href={item.url} target="_blank" rel="noopener noreferrer">
                        <Button variant="link">Read full article</Button>
                      </a>
                    </CardAction>
                  </Card>
                ))
              )}
            </div>
          </Section>
          <Section title="Research paper summaries">
            <div className="space-y-4">
              {research.length === 0 ? (
                <p className="text-slate-600">No research summaries yet.</p>
              ) : (
                research.map((item) => (
                  <Card key={item.id} padding="md">
                    <CardTitle className="text-base">{item.title}</CardTitle>
                    <CardMeta>{item.source} · {item.date}</CardMeta>
                    <CardDescription className="mt-1">{item.summary}</CardDescription>
                    <CardAction>
                      <a href={item.url} target="_blank" rel="noopener noreferrer">
                        <Button variant="link">Read paper</Button>
                      </a>
                    </CardAction>
                  </Card>
                ))
              )}
            </div>
          </Section>
        </div>
      )}
    </div>
  )
}
