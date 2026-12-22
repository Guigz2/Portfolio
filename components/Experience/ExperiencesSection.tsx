import experiences from '@/content/experiencepro'
import ExperienceCard from '@/components/Experience/ExperienceCard'
import SplitSection from '@/components/SplitSection'
import Reveal from '@/components/Reveal'

export default function ExperiencesSection() {
  return (
    <SplitSection id="experiences" title="Expériences" side="left">
      {experiences.map((e) => (
        <Reveal key={e.slug}>
          <ExperienceCard experience={e} />
        </Reveal>
      ))}
    </SplitSection>
  )
}
