import { Layers3 } from 'lucide-react'
import { skills } from '../data/skills'
import { SectionHeading } from './Shared'

function SkillItem({ label, Icon }) {
  return <li className="skill"><Icon size={29} aria-hidden="true" /><span>{label}</span></li>
}

export function Skills({ copy }) {
  return (
    <section className="container section" id="competencias" tabIndex="-1" aria-labelledby="skills-title">
      <SectionHeading id="skills-title" title={copy.skills} Icon={Layers3} description={copy.skillSummary} />
      <ul className="skills-grid">
        {skills.map(([name, Icon]) => <SkillItem key={name} label={name === 'rest' ? copy.rest : name} Icon={Icon} />)}
      </ul>
    </section>
  )
}
