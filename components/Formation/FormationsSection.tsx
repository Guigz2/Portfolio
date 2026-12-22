import formations from '@/content/formations'
import FormationCard from '@/components/Formation/FormationCard'
import SplitSection from '@/components/SplitSection'
import Reveal from '@/components/Reveal'

export default function FormationsSection() {
  return (
    <SplitSection id="formations" title="Formations" side="right">
      {formations.map((f) => (
        <Reveal key={f.slug}>
          <FormationCard formation={f} />
        </Reveal>
      ))}
    </SplitSection>
  )
}
