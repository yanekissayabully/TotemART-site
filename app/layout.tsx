import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Suspense } from "react"

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Художник | Портфолио",
  description:
    "Правда не всегда удобна. Но я не для удобства — я для пробуждения. Современное искусство, галерея работ, заказ картин.",
  keywords: ["художник", "искусство", "картины", "галерея", "заказать картину", "современное искусство", "абстракция"],
  authors: [{ name: "Художник" }],
  openGraph: {
    title: "Художник | Портфолио",
    description: "Правда не всегда удобна. Но я не для удобства — я для пробуждения.",
    type: "website",
    locale: "ru_RU",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru" className={inter.variable}>
      <body className="font-sans">
        <Suspense>
          <Header />
        </Suspense>
        <main className="min-h-screen">{children}</main>
        <Suspense>
          <Footer />
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
