import './globals.css'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export const metadata = {
  title: 'La Pâtisserie - لوکس‌ترین فروشگاه کیک و شیرینی',
  description: 'فروشگاه آنلاین کیک و شیرینی خانگی، سفارش آنلاین و ارسال در تهران'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <Navbar />
        <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
