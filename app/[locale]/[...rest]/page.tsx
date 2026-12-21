import { notFound } from 'next/navigation'

// Sends unknown URLs to app/[locale]/not-found.tsx, so they keep the site layout
export default function CatchAllPage() {
  notFound()
}
