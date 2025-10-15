import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Обо мне | Художник",
  description: "История художника, подход к творчеству и вдохновение.",
}

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
