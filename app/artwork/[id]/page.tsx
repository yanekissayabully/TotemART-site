import { notFound } from "next/navigation"
import { getArtworkById, getRelatedArtworks } from "@/lib/artworks"
import { ArtworkDetail } from "@/components/artwork-detail"
import type { Metadata } from "next"

interface ArtworkPageProps {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: ArtworkPageProps): Promise<Metadata> {
  const { id } = await params
  const artwork = getArtworkById(id)

  if (!artwork) {
    return {
      title: "Работа не найдена",
    }
  }

  return {
    title: `${artwork.title} | Галерея`,
    description: artwork.description,
  }
}

export default async function ArtworkPage({ params }: ArtworkPageProps) {
  const { id } = await params
  const artwork = getArtworkById(id)

  if (!artwork) {
    notFound()
  }

  const relatedArtworks = getRelatedArtworks(id, artwork.category)

  return <ArtworkDetail artwork={artwork} relatedArtworks={relatedArtworks} />
}
