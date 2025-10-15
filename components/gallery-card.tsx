"use client"

import { cn } from "@/lib/utils"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Eye } from "lucide-react"
import type { Artwork } from "@/lib/artworks"
import Link from "next/link"

interface GalleryCardProps {
  artwork: Artwork
  index: number
}

export function GalleryCard({ artwork, index }: GalleryCardProps) {
  const statusLabels = {
    available: "Доступна",
    private: "В коллекции",
    custom: "На заказ",
  }

  const statusColors = {
    available: "text-primary",
    private: "text-muted-foreground",
    custom: "text-secondary",
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <Link href={`/artwork/${artwork.id}`}>
        <div className="bg-card rounded-lg overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500">
          {/* Image container */}
          <div className="relative aspect-[3/4] overflow-hidden bg-muted">
            <motion.img
              src={artwork.image}
              alt={artwork.title}
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.6 }}
            />

            {/* Overlay on hover */}
            <motion.div
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent flex items-end justify-center p-6"
            >
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="bg-card/80 backdrop-blur-sm hover:bg-accent hover:text-accent-foreground border-border"
                  asChild
                >
                  <Link href={`/artwork/${artwork.id}`}>
                    <Eye className="h-4 w-4 mr-2" />
                    Подробнее
                  </Link>
                </Button>
                {artwork.status === "available" && (
                  <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Купить
                  </Button>
                )}
              </div>
            </motion.div>

            {/* Status badge */}
            <div className="absolute top-4 right-4">
              <span
                className={cn(
                  "px-3 py-1 rounded-full text-xs font-light bg-card/80 backdrop-blur-sm",
                  statusColors[artwork.status],
                )}
              >
                {statusLabels[artwork.status]}
              </span>
            </div>
          </div>

          {/* Card content */}
          <div className="p-6 space-y-3">
            <div>
              <p className="text-sm font-light text-secondary mb-1">{artwork.category}</p>
              <h3 className="text-xl font-light mb-2 group-hover:text-secondary transition-colors">{artwork.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">{artwork.description}</p>
            </div>

            {artwork.price && (
              <div className="pt-3 border-t border-border">
                <p className="text-xl font-light text-secondary">{artwork.price}</p>
              </div>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
