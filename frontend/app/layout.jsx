import './globals.css'
import { Press_Start_2P, Pixelify_Sans, VT323 } from 'next/font/google'
import { UserProvider } from './contexts/UserContext'

const pressStart = Press_Start_2P({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-press-start',
  display: 'swap',
})

const pixelify = Pixelify_Sans({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-pixelify',
  display: 'swap',
})

const vt323 = VT323({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-vt323',
  display: 'swap',
})

export const metadata = {
  title: 'StudyQuest — Level up your learning journey',
  description: 'Pixel-RPG Decision Support System untuk mahasiswa.',
}

export const viewport = {
  themeColor: '#fcf5e3',
}

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${pressStart.variable} ${pixelify.variable} ${vt323.variable}`}>
      <body className="font-pixel antialiased">
        <UserProvider>{children}</UserProvider>
      </body>
    </html>
  )
}
