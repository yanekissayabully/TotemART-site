"use client"

import { motion } from "framer-motion"

interface QuoteBlockProps {
  quote: string
  author?: string
  className?: string
}

export function QuoteBlock({ quote, author, className = "" }: QuoteBlockProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`relative ${className}`}
    >
      <blockquote className="text-2xl lg:text-4xl font-light leading-relaxed text-balance text-foreground">
        <span className="text-secondary text-6xl lg:text-8xl absolute -top-4 -left-2 lg:-left-4 opacity-20">"</span>
        <p className="relative z-10">{quote}</p>
      </blockquote>
      {author && <p className="mt-6 text-sm lg:text-base font-light text-muted-foreground">— {author}</p>}
    </motion.div>
  )
}
