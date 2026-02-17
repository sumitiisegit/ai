import { useEffect, useState } from 'react'
import {
  Button,
  Card,
  CardTitle,
  CardDescription,
  PageHeader,
  Section,
  Tabs,
  Alert,
} from '../components/ui'
import {
  getTools,
  getToolsByCategory,
  TOOL_CATEGORY_ORDER,
  TOOL_CATEGORY_LABELS,
} from '../services/content'
import type { Tool } from '../types/content'

const TABS = TOOL_CATEGORY_ORDER.map((key) => TOOL_CATEGORY_LABELS[key])

export default function ToolsAgents() {
  const [activeTab, setActiveTab] = useState(0)
  const [tools, setTools] = useState<Tool[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    getTools()
      .then(setTools)
      .catch((e) => setError(e instanceof Error ? e.message : 'Failed to load tools'))
      .finally(() => setLoading(false))
  }, [])

  const category = TOOL_CATEGORY_ORDER[activeTab]
  const filtered = getToolsByCategory(tools, category)
  const showStockDisclaimer = category === 'stock_analysis'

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
        title="Tools & Agents"
        description="Curated AI tools for writing, coding, design, business, and more."
      />

      <Tabs tabs={TABS} activeIndex={activeTab} onSelect={setActiveTab} />

      {showStockDisclaimer && (
        <Alert variant="warning">
          <strong>Stock-analysis helpers:</strong> Important: Analysis only. This is not investment advice or a recommendation engine.
        </Alert>
      )}

      <Section title={TOOL_CATEGORY_LABELS[category]}>
        {loading ? (
          <div className="text-slate-500 py-8">Loading…</div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filtered.length === 0 ? (
              <p className="text-slate-600">No tools in this category yet.</p>
            ) : (
              filtered.map((tool) => (
                <Card key={tool.id} padding="md">
                  <CardTitle className="text-base">{tool.name}</CardTitle>
                  <CardDescription>{tool.description}</CardDescription>
                  <div className="flex gap-2 mt-2 flex-wrap">
                    {tool.tags.map((tag) => (
                      <span key={tag} className="text-xs px-2 py-0.5 bg-slate-100 rounded text-slate-600">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-3">
                    <a href={tool.url} target="_blank" rel="noopener noreferrer">
                      <Button variant="link">Open</Button>
                    </a>
                  </div>
                </Card>
              ))
            )}
          </div>
        )}
      </Section>
    </div>
  )
}
