import { buildRssFeed } from '@/lib/feed'

export const dynamic = 'force-static'

export async function GET() {
  return new Response(buildRssFeed(), {
    headers: {
      'Content-Type': 'text/xml',
    },
  })
}
