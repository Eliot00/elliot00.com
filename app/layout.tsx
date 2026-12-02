import { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import Footer from '@/components/Footer'
import AdSense from '@/components/AdSense'
import './globals.css'
import { Header } from '@/components/Header'
import { COMMON_CONTAINER_CLASS_NAME } from '@/lib/constants'
import { lxgw_wenkai_tc } from '@/app/fonts'

export const metadata: Metadata = {
  title: 'Elliot - 致虛極 守靜篤',
  description: "Elliot's personal website.",
  metadataBase: new URL('https://elliot00.com'),
  openGraph: {
    title: 'Elliot - 致虛極 守靜篤',
    description: "Elliot's personal website.",
  },
}

export default function RootLayout({
  // Layouts must accept a children prop.
  // This will be populated with nested layouts or pages
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="zh-CN"
      className={`${lxgw_wenkai_tc.variable} scroll-smooth antialiased`}
    >
      <head>
        <AdSense pid="4587152222007322" />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:border focus:border-line focus:bg-surface focus:px-4 focus:py-2 focus:text-sm"
        >
          跳至正文
        </a>
        <Header />
        <main
          id="main"
          className={`${COMMON_CONTAINER_CLASS_NAME} flex-1 pb-10 sm:pb-16`}
        >
          {children}
        </main>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
