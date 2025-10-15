"use client"

import { useState } from "react"
import { FilterBar } from "@/components/filter-bar"
import { GalleryCard } from "@/components/gallery-card"
import { motion, AnimatePresence } from "framer-motion"
import { artworks, type ArtworkStatus } from "@/lib/artworks"

export function GalleryGrid() {
  const [filter, setFilter] = useState<ArtworkStatus | "all">("all")

  const filteredArtworks = filter === "all" ? artworks : artworks.filter((artwork) => artwork.status === filter)

  return (
    <div className="space-y-8 lg:space-y-12">
      <FilterBar currentFilter={filter} onFilterChange={setFilter} />

      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {filteredArtworks.map((artwork, index) => (
            <GalleryCard key={artwork.id} artwork={artwork} index={index} />
          ))}
        </motion.div>
      </AnimatePresence>

      {filteredArtworks.length === 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-16">
          <p className="text-lg text-muted-foreground">Работы не найдены</p>
        </motion.div>
      )}
    </div>
  )
}
