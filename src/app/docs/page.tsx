import { Documentation } from '@/components/sections/Documentation'
import { Analytics } from '@/components/sections/Analytics'

export default function DocsPage() {
  return (
    <main className="min-h-screen bg-dark-bg">
      <Documentation />
      <Analytics />
    </main>
  )
}