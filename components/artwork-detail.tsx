"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ShoppingCart, Download, Share2, Heart } from "lucide-react"
import Link from "next/link"
import type { Artwork } from "@/lib/artworks"
import { useState } from "react"

interface ArtworkDetailProps {
  artwork: Artwork
  relatedArtworks: Artwork[]
}

export function ArtworkDetail({ artwork, relatedArtworks }: ArtworkDetailProps) {
  const [isLiked, setIsLiked] = useState(false)

  const statusLabels = {
    available: "Доступна для покупки",
    private: "В частной коллекции",
    custom: "Доступна на заказ",
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Back button */}
      <div className="container-custom py-6 lg:py-8">
        <Button variant="ghost" asChild className="group -ml-4">
          <Link href="/#gallery" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            Вернуться в галерею
          </Link>
        </Button>
      </div>

      {/* Main content */}
      <div className="container-custom pb-16 lg:pb-24">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <div className="aspect-[3/4] rounded-lg overflow-hidden bg-card shadow-2xl">
              <img
                src={artwork.image || "/placeholder.svg"}
                alt={artwork.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Action buttons */}
            <div className="flex gap-3">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setIsLiked(!isLiked)}
                className={isLiked ? "text-accent border-accent" : ""}
              >
                <Heart className={`h-4 w-4 ${isLiked ? "fill-current" : ""}`} />
              </Button>
              <Button variant="outline" size="icon">
                <Share2 className="h-4 w-4" />
              </Button>
              {artwork.status === "available" && (
                <Button variant="outline" size="icon">
                  <Download className="h-4 w-4" />
                </Button>
              )}
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Header */}
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-light text-secondary mb-2">{artwork.category}</p>
                  <h1 className="text-4xl lg:text-5xl font-light text-balance mb-3">{artwork.title}</h1>
                  <p className="text-lg text-muted-foreground">{artwork.year}</p>
                </div>
                {artwork.price && (
                  <p className="text-3xl font-light text-secondary whitespace-nowrap">{artwork.price}</p>
                )}
              </div>

              <div className="inline-block px-4 py-2 rounded-full bg-card border border-border">
                <p className="text-sm font-light">{statusLabels[artwork.status]}</p>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-4 py-6 border-y border-border">
              <p className="text-lg leading-relaxed text-pretty">{artwork.fullDescription}</p>
            </div>

            {/* Specifications */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Размер</p>
                <p className="text-lg font-light">{artwork.size}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Техника</p>
                <p className="text-lg font-light">{artwork.technique}</p>
              </div>
            </div>

            {/* Materials */}
            <div>
              <p className="text-sm text-muted-foreground mb-3">Материалы</p>
              <div className="flex flex-wrap gap-2">
                {artwork.materials.map((material, index) => (
                  <span key={index} className="px-3 py-1 rounded-full bg-muted text-sm font-light">
                    {material}
                  </span>
                ))}
              </div>
            </div>

            {/* Inspiration */}
            {artwork.inspiration && (
              <div className="p-6 rounded-lg bg-card border border-border">
                <p className="text-sm text-muted-foreground mb-2">Вдохновение</p>
                <p className="text-base leading-relaxed italic">{artwork.inspiration}</p>
              </div>
            )}

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              {artwork.status === "available" && (
                <>
                  <Button size="lg" className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Купить работу
                  </Button>
                  <Button size="lg" variant="outline" className="flex-1 bg-transparent" asChild>
                    <Link href="/#contact">Задать вопрос</Link>
                  </Button>
                </>
              )}
              {artwork.status === "custom" && (
                <Button
                  size="lg"
                  className="flex-1 bg-secondary text-secondary-foreground hover:bg-secondary/90"
                  asChild
                >
                  <Link href="/#order">Заказать похожую</Link>
                </Button>
              )}
              {artwork.status === "private" && (
                <Button size="lg" variant="outline" className="flex-1 bg-transparent" asChild>
                  <Link href="/#contact">Связаться со мной</Link>
                </Button>
              )}
            </div>
          </motion.div>
        </div>

        {/* Related artworks */}
        {relatedArtworks.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-16 lg:mt-24"
          >
            <h2 className="text-2xl lg:text-3xl font-light mb-8 text-center">Похожие работы</h2>
            <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
              {relatedArtworks.map((related) => (
                <Link key={related.id} href={`/artwork/${related.id}`} className="group">
                  <div className="bg-card rounded-lg overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300">
                    <div className="aspect-[3/4] overflow-hidden">
                      <img
                        src={related.image || "/placeholder.svg"}
                        alt={related.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6">
                      <p className="text-sm font-light text-secondary mb-2">{related.category}</p>
                      <h3 className="text-xl font-light group-hover:text-secondary transition-colors">
                        {related.title}
                      </h3>
                      {related.price && (
                        <p className="text-lg font-light text-muted-foreground mt-2">{related.price}</p>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
