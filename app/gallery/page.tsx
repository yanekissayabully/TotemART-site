import { GalleryGrid } from "@/components/gallery-grid"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Галерея | Художник",
  description: "Коллекция работ художника. Готовые к покупке, в частных коллекциях и на заказ.",
}

export default function GalleryPage() {
  return (
    <div className="py-16 lg:py-24">
      <div className="container-custom">
        <div className="mb-12 lg:mb-16">
          <h1 className="text-4xl lg:text-6xl font-light mb-4 text-balance">Галерея работ</h1>
          <p className="text-lg lg:text-xl font-light text-muted-foreground leading-relaxed max-w-2xl">
            Каждая работа — это диалог между художником и зрителем. Найдите то, что откликается вашей душе.
          </p>
        </div>

        <GalleryGrid />
      </div>
    </div>
  )
}
