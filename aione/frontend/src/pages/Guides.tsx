import { Link } from 'react-router-dom'
import { Card, CardTitle, CardDescription, CardAction, PageHeader, Button } from '../components/ui'
import { GUIDES } from '../config/guides'

export default function Guides() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Guides"
        description="Markdown-based guides to get you started with AI—for developers, parents, and learners."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {GUIDES.map((guide) => (
          <Card key={guide.slug} padding="md" className="flex flex-col">
            <CardTitle className="text-lg">{guide.title}</CardTitle>
            <CardDescription className="mt-1 flex-1">{guide.description}</CardDescription>
            <CardAction>
              <Link to={`/guides/${guide.slug}`}>
                <Button variant="link">Read guide</Button>
              </Link>
            </CardAction>
          </Card>
        ))}
      </div>
    </div>
  )
}
