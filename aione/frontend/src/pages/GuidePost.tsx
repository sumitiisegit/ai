import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { getGuideBySlug } from '../config/guides'
import { fetchGuideMarkdown } from '../services/guides'
import { Button } from '../components/ui'

export default function GuidePost() {
  const { slug } = useParams<{ slug: string }>()
  const [markdown, setMarkdown] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const meta = slug ? getGuideBySlug(slug) : undefined

  useEffect(() => {
    if (!slug) return
    fetchGuideMarkdown(slug)
      .then(setMarkdown)
      .catch((e) => setError(e instanceof Error ? e.message : 'Failed to load guide'))
  }, [slug])

  if (!slug || !meta) {
    return (
      <div className="space-y-4">
        <p className="text-slate-600">Guide not found.</p>
        <Link to="/guides">
          <Button variant="secondary">Back to guides</Button>
        </Link>
      </div>
    )
  }

  if (error) {
    return (
      <div className="space-y-4">
        <div className="rounded-lg bg-red-50 border border-red-200 p-4 text-red-800">{error}</div>
        <Link to="/guides">
          <Button variant="secondary">Back to guides</Button>
        </Link>
      </div>
    )
  }

  return (
    <article className="max-w-3xl">
      <Link to="/guides" className="text-sm text-indigo-600 hover:underline mb-4 inline-block">
        ← Back to guides
      </Link>
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">{meta.title}</h1>
        <p className="mt-2 text-slate-600">{meta.description}</p>
      </header>
      {markdown === null ? (
        <div className="text-slate-500 py-8">Loading…</div>
      ) : (
        <div className="guide-content text-slate-700 space-y-4 [&_h1]:text-2xl [&_h1]:font-bold [&_h1]:text-slate-900 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-slate-900 [&_h2]:mt-8 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:mt-6 [&_p]:leading-relaxed [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:my-1 [&_a]:text-indigo-600 [&_a:hover]:underline [&_code]:bg-slate-100 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-sm [&_pre]:bg-slate-100 [&_pre]:p-4 [&_pre]:rounded-lg [&_pre]:overflow-x-auto [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_hr]:border-slate-200 [&_strong]:font-semibold">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{markdown}</ReactMarkdown>
        </div>
      )}
    </article>
  )
}
