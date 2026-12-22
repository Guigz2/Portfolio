import PixelChart from '@/components/pixels/PixelChart'
import VisionScene from '@/components/pixels/VisionScene'
import type { CaseStudy } from '@/content/projects'

export default function Cover({ cover, className = 'aspect-[3/2]' }: { cover: CaseStudy['cover']; className?: string }) {
  return cover === 'vision' ? <VisionScene className={className} /> : <PixelChart name={cover} className={className} />
}
