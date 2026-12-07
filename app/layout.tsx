import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'
import './site.scss'
import { Header } from '@/components/site/header'
import { Footer } from '@/components/site/footer'
import { BookingDialogs } from '@/components/site/booking-dialogs'
import { getResorts } from '@/lib/resorts'

export const metadata: Metadata = {
  title: { default: 'VitaResort — время жить в своём ритме', template: '%s | VitaResort' },
  description: 'Сеть санаторно-курортных учреждений VitaResort. Найдите свой курорт для отдыха и восстановления сил.',
  generator: 'Next.js',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#fbfaf6',
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const resorts = await getResorts()
  return (
    <html lang="ru">
      <body className="antialiased">
        <a href="#main-content" className="sr-only focus:not-sr-only">Перейти к содержанию</a>
        <BookingDialogs resorts={resorts}>
          <Header />
          <div id="main-content">{children}</div>
          <Footer />
        </BookingDialogs>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
