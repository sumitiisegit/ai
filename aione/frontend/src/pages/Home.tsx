import { useEffect, useState } from 'react'
import {
  Button,
  Card,
  CardTitle,
  CardDescription,
  CardMeta,
  CardAction,
  Section,
} from '../components/ui'
import { Link } from 'react-router-dom'
import { getWhatIsAiCards, getTools, getNews } from '../services/content'
import type { WhatIsAiCard, Tool, NewsItem } from '../types/content'
import { GUIDES } from '../config/guides'

export default function Home() {
  const [whatIsAi, setWhatIsAi] = useState<WhatIsAiCard[]>([])
  const [tools, setTools] = useState<Tool[]>([])
  const [news, setNews] = useState<NewsItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    Promise.all([getWhatIsAiCards(), getTools(), getNews()])
      .then(([wai, t, n]) => {
        setWhatIsAi(wai)
        setTools(t.slice(0, 6))
        setNews(n.slice(0, 5))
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
    <div className="space-y-8">
      {/* Hero – SaaS-style: left copy + 2 buttons, right illustration/gradient */}
      <section className="relative overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[320px] lg:min-h-[380px]">
          {/* Left: title + description + 2 buttons */}
          <div className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:py-14 lg:px-12">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Your one-stop AI platform
            </h1>
            <p className="mt-4 text-lg text-slate-600 max-w-lg">
              Understand, learn, and use AI—curated for you. Take a short quiz and get a personalized dashboard with the right tools and content.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button>Take the quiz</Button>
              <Button variant="secondary">Learn more</Button>
            </div>
          </div>
          {/* Right: gradient + simple illustration block */}
          <div className="relative flex items-center justify-center bg-gradient-to-br from-indigo-500 via-indigo-600 to-violet-700 p-8 lg:p-12">
            <div className="absolute inset-0 opacity-20">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_white_1px,_transparent_1px)] bg-[size:24px_24px]" />
            </div>
            <div className="relative flex h-full w-full max-w-sm items-center justify-center">
              <div className="h-48 w-48 rounded-3xl bg-white/10 backdrop-blur-sm sm:h-56 sm:w-56 lg:h-64 lg:w-64" />
              <div className="absolute h-32 w-32 rounded-2xl border-2 border-white/30 sm:h-40 sm:w-40 lg:h-44 lg:w-44" style={{ transform: 'translate(20%, -15%) rotate(-12deg)' }} />
              <div className="absolute h-24 w-24 rounded-xl bg-white/20 sm:h-28 sm:w-28 lg:h-32 lg:w-32" style={{ transform: 'translate(-40%, 20%) rotate(6deg)' }} />
            </div>
          </div>
        </div>
      </section>

      {loading ? (
        <div className="text-slate-500 py-8">Loading…</div>
      ) : (
        <>
          {/* 2-col on desktop: left = What is AI + Tools, right = News */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <Section title="What is AI?">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {whatIsAi.map((card) => (
                    <Card key={card.id} padding="md">
                      <CardTitle className="text-base">{card.title}</CardTitle>
                      <CardDescription>{card.description}</CardDescription>
                    </Card>
                  ))}
                </div>
              </Section>

              <Section title="Top AI tools this week">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {tools.map((tool) => (
                    <Card key={tool.id} padding="md" className="flex flex-col">
                      <CardTitle className="text-base">{tool.name}</CardTitle>
                      <CardDescription className="flex-1">{tool.description}</CardDescription>
                      <CardAction>
                        <a href={tool.url} target="_blank" rel="noopener noreferrer">
                          <Button variant="link">Open</Button>
                        </a>
                      </CardAction>
                    </Card>
                  ))}
                </div>
              </Section>
            </div>

            <div>
              <Section title="Latest AI news">
                <div className="space-y-4">
                  {news.map((item) => (
                    <Card key={item.id} padding="md">
                      <CardTitle className="text-base">{item.title}</CardTitle>
                      <CardMeta>{item.source} · {item.date}</CardMeta>
                      <CardDescription className="mt-1">{item.summary}</CardDescription>
                      <CardAction>
                        <a href={item.url} target="_blank" rel="noopener noreferrer">
                          <Button variant="link">Read more</Button>
                        </a>
                      </CardAction>
                    </Card>
                  ))}
                </div>
              </Section>
            </div>
          </div>

          {/* Guides – Markdown-based how-to */}
          <Section title="Guides">
            <p className="text-slate-600 mb-4">Practical guides to get started with AI—for developers and parents.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {GUIDES.map((guide) => (
                <Card key={guide.slug} padding="md" className="flex flex-col">
                  <CardTitle className="text-base">{guide.title}</CardTitle>
                  <CardDescription className="flex-1">{guide.description}</CardDescription>
                  <CardAction>
                    <Link to={`/guides/${guide.slug}`}>
                      <Button variant="link">Read guide</Button>
                    </Link>
                  </CardAction>
                </Card>
              ))}
            </div>
            <div className="mt-4">
              <Link to="/guides">
                <Button variant="secondary">See all guides</Button>
              </Link>
            </div>
          </Section>

          {/* For you – full width */}
          <Section title="For you">
            <p className="text-slate-600 mb-4">Personalized sections will appear here based on your quiz answers.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {['Learn AI', 'Practical AI', 'AI games', 'Business AI'].map((label, i) => (
                <Card key={i} padding="md">
                  <CardTitle className="text-base">{label}</CardTitle>
                  <CardAction>
                    <Button variant="link">See all</Button>
                  </CardAction>
                </Card>
              ))}
            </div>
          </Section>
        </>
      )}
    </div>
  )
}
