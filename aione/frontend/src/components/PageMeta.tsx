import { useEffect } from 'react'

export interface OpenGraphProps {
  title?: string
  description?: string
  image?: string
  url?: string
  type?: string
}

interface PageMetaProps {
  title: string
  description: string
  openGraph?: OpenGraphProps
}

function setOrCreateMeta(attribute: 'name' | 'property', key: string, value: string) {
  const selector = attribute === 'name' ? `meta[name="${key}"]` : `meta[property="${key}"]`
  let el = document.querySelector(selector) as HTMLMetaElement | null
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attribute, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', value)
}

export function PageMeta({ title, description, openGraph }: PageMetaProps) {
  useEffect(() => {
    document.title = title
    setOrCreateMeta('name', 'description', description)

    setOrCreateMeta('property', 'og:title', openGraph?.title ?? title)
    setOrCreateMeta('property', 'og:description', openGraph?.description ?? description)
    setOrCreateMeta('property', 'og:type', openGraph?.type ?? 'website')
    if (openGraph?.url) setOrCreateMeta('property', 'og:url', openGraph.url)
    if (openGraph?.image) setOrCreateMeta('property', 'og:image', openGraph.image)
  }, [title, description, openGraph?.title, openGraph?.description, openGraph?.url, openGraph?.image, openGraph?.type])

  return null
}
