"use client"

import { motion } from "framer-motion"
import type { ArtworkStatus } from "@/components/gallery-grid"
import { cn } from "@/lib/utils"

interface FilterBarProps {
  currentFilter: ArtworkStatus | "all"
  onFilterChange: (filter: ArtworkStatus | "all") => void
}

const filters = [
  { value: "all" as const, label: "Все работы" },
  { value: "available" as const, label: "Готовые к покупке" },
  { value: "private" as const, label: "В частных коллекциях" },
  { value: "custom" as const, label: "На заказ" },
]

export function FilterBar({ currentFilter, onFilterChange }: FilterBarProps) {
  return (
    <div className="flex flex-wrap gap-3">
      {filters.map((filter) => (
        <motion.button
          key={filter.value}
          onClick={() => onFilterChange(filter.value)}
          className={cn(
            "px-6 py-3 rounded-full text-sm font-light tracking-wide transition-all duration-300 relative overflow-hidden",
            currentFilter === filter.value
              ? "bg-primary text-primary-foreground shadow-lg"
              : "bg-card text-foreground hover:bg-secondary hover:text-secondary-foreground border border-border",
          )}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {filter.label}
          {currentFilter === filter.value && (
            <motion.div
              layoutId="activeFilter"
              className="absolute inset-0 bg-primary -z-10"
              transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
            />
          )}
        </motion.button>
      ))}
    </div>
  )
}
