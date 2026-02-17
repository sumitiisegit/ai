import { useEffect, useState } from 'react'
import {
  Button,
  Card,
  CardTitle,
  CardDescription,
  PageHeader,
  Section,
  Tabs,
} from '../components/ui'
import { getCourses, COURSE_SUBSECTION_ORDER, COURSE_SUBSECTION_LABELS } from '../services/content'
import type { Course, CourseSubsection } from '../types/content'

const TABS = COURSE_SUBSECTION_ORDER.map((key) => COURSE_SUBSECTION_LABELS[key])

const INTRO: Record<CourseSubsection, string> = {
  ai_basics: 'For everyday users and beginners. Short, simple courses and learning paths.',
  practical_developers: 'For Java, .NET, and other developers. Short, applied tutorials and recipes: code generation, tests, documentation, prompt examples.',
  advanced_research: 'For AI professionals. Advanced courses, labs, and research-oriented content.',
}

export default function LearnAI() {
  const [activeTab, setActiveTab] = useState(0)
  const [courses, setCourses] = useState<Course[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    getCourses()
      .then(setCourses)
      .catch((e) => setError(e instanceof Error ? e.message : 'Failed to load courses'))
      .finally(() => setLoading(false))
  }, [])

  const subsection = COURSE_SUBSECTION_ORDER[activeTab]
  const filtered = courses.filter((c) => c.subsection === subsection)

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
        title="Learn AI"
        description="Courses and learning paths at the right level for you."
      />

      <Tabs tabs={TABS} activeIndex={activeTab} onSelect={setActiveTab} />

      {loading ? (
        <div className="text-slate-500 py-8">Loading…</div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card padding="lg">
            <CardTitle className="text-lg">{COURSE_SUBSECTION_LABELS[subsection]}</CardTitle>
            <CardDescription className="mt-2 mb-4">
              {INTRO[subsection]}
            </CardDescription>
            <div className="flex flex-wrap gap-2">
              <span className="text-xs px-2 py-1 bg-slate-100 rounded text-slate-600">Level: All</span>
              <span className="text-xs px-2 py-1 bg-slate-100 rounded text-slate-600">Time: varies</span>
            </div>
          </Card>

          <Card padding="lg">
            <CardTitle className="text-lg mb-3">Learning paths</CardTitle>
            <div className="space-y-3">
              {filtered.length === 0 ? (
                <p className="text-slate-600">No courses in this section yet.</p>
              ) : (
                filtered.map((course) => (
                  <div key={course.id} className="border-b border-slate-100 pb-3 last:border-0 last:pb-0">
                    <a href={course.url} target="_blank" rel="noopener noreferrer" className="font-medium text-slate-900 hover:text-indigo-600">
                      {course.title}
                    </a>
                    <p className="text-sm text-slate-600 mt-0.5">{course.description}</p>
                    <div className="flex gap-2 mt-1">
                      <span className="text-xs px-2 py-0.5 bg-slate-100 rounded text-slate-600">{course.level}</span>
                      <span className="text-xs px-2 py-0.5 bg-slate-100 rounded text-slate-600">{course.timeCommitment}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
