import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ClientWrapper from '@/components/ClientWrapper'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Mini Coopers Hungary - Közösségi oldal és blog',
  description: 'A Mini Cooper rajongók közösségi oldala Magyarországon. Blog bejegyzések, autó galéria, eladó autók és történelmi tartalmak.',
  keywords: 'Mini Cooper, blog, autó, galéria, eladó, történelem, Magyarország',
  authors: [{ name: 'Mini Coopers Hungary' }],
  openGraph: {
    title: 'Mini Coopers Hungary',
    description: 'A Mini Cooper rajongók közösségi oldala Magyarországon',
    type: 'website',
    locale: 'hu_HU',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="hu">
      <body className={inter.className} suppressHydrationWarning={true}>
        <ClientWrapper>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </ClientWrapper>
      </body>
    </html>
  )
} 