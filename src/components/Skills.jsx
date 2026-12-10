import { Layers3 } from 'lucide-react'
import { skillCategories } from '../data/skills'
import { SectionHeading } from './Shared'

function SkillItem({ label, Icon }) {
  return <li className="skill" tabIndex={0}><Icon size={27} aria-hidden="true" /><span>{label}</span></li>
}

function SkillCategory({ category, language, copy }) {
  const titleId = `skills-${category.id}`
  return (
    <div className="skill-category">
      <header>
        <h3 id={titleId}>{category.titles[language]}</h3>
        {category.descriptions && <p>{category.descriptions[language]}</p>}
      </header>
      <ul className="skills-grid" aria-labelledby={titleId}>
        {category.items.map(([name, Icon]) => <SkillItem key={name} label={name === 'rest' ? copy.rest : name} Icon={Icon} />)}
      </ul>
    </div>
  )
}

export function Skills({ copy, locale }) {
  return (
    <section className="container section" id="competencias" tabIndex="-1" aria-labelledby="skills-title">
      <SectionHeading id="skills-title" title={copy.skills} Icon={Layers3} description={copy.skillSummary} />
      <div className="skills-categories">
        {skillCategories.map(category => <SkillCategory key={category.id} category={category} language={locale === 'en' ? 1 : 0} copy={copy} />)}
      </div>
    </section>
  )
}
