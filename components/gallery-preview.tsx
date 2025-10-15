"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { artworks } from "@/lib/artworks"

const featuredArtworks = artworks.slice(0, 3)

export function GalleryPreview() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="gallery" ref={ref} className="py-20 lg:py-32 bg-background">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 lg:mb-20 text-center"
        >
          <h2 className="text-4xl lg:text-6xl font-light mb-6 text-balance">Галерея</h2>
          <p className="text-xl lg:text-2xl font-light text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            Избранные работы из моей коллекции
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-10 mb-16">
          {featuredArtworks.map((artwork, index) => (
            <motion.div
              key={artwork.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="group"
            >
              <Link href={`/artwork/${artwork.id}`}>
                <div className="bg-card rounded-lg overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500">
                  <div className="aspect-[3/4] overflow-hidden">
                    <img
                      src={artwork.image || "/placeholder.svg"}
                      alt={artwork.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-6 space-y-2">
                    <p className="text-sm font-light text-secondary">{artwork.category}</p>
                    <h3 className="text-xl font-light text-foreground group-hover:text-secondary transition-colors">
                      {artwork.title}
                    </h3>
                    {artwork.price && <p className="text-lg font-light text-muted-foreground pt-2">{artwork.price}</p>}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <Button
            asChild
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 group px-8 py-6 text-lg"
          >
            <Link href="/gallery" className="flex items-center gap-2">
              Смотреть всю коллекцию
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
