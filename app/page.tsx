"use client"

import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { GalleryPreview } from "@/components/gallery-preview"
import { OrderSection } from "@/components/order-section"
import { ContactSection } from "@/components/contact-section"

export default function HomePage() {
  return (
    <div className="relative">
      <HeroSection />
      <AboutSection />
      <GalleryPreview />
      <OrderSection />
      <ContactSection />
    </div>
  )
}
