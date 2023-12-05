import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/navbar/Navbar'
import RegisterModal from '@/components/modals/RegisterModal'
import ToasterProvider from '@/providers/ToasterProvider'
import LogInModal from '@/components/modals/LogInModal'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Best rental home',
  description: 'Best rental home',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ToasterProvider />
       <LogInModal />
       <RegisterModal />
        <Navbar />
        {children}
      </body>
    </html>
  )
}
