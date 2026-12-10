import { useState } from 'react'
import { ArrowUpRight, Bitcoin, CodeXml, FileBadge, Workflow } from 'lucide-react'
import { FaTelegramPlane } from 'react-icons/fa'
import { asset } from '../data/content'
import { projects } from '../data/projects'
import { ExternalLink, SectionHeading } from './Shared'

function WorkflowArt({ alt, caption }) {
  const nodes = [['CoinGecko', Bitcoin], ['n8n', Workflow], ['Telegram', FaTelegramPlane]]
  return (
    <div className="workflow-art" role="img" aria-label={alt}>
      <div className="workflow-nodes" aria-hidden="true">
        {nodes.map(([label, Icon]) => (
          <div className="workflow-node" key={label}><span><Icon size={23} /></span>{label}</div>
        ))}
      </div>
      <span className="workflow-caption" aria-hidden="true">{caption}</span>
    </div>
  )
}

function ProjectGallery({ images, alts, captions }) {
  const [active, setActive] = useState(0)
  return (
    <div className="project-gallery">
      <div className="project-visual">
        {images.map((path, index) => (
          <img key={path} src={asset(path)} hidden={index !== active} alt={alts[index]} width="1280" height="720" loading="lazy" />
        ))}
      </div>
      <div className="gallery-controls">
        {captions.map((caption, index) => (
          <button key={caption} type="button" aria-pressed={index === active} onClick={() => setActive(index)}>{caption}</button>
        ))}
      </div>
    </div>
  )
}

function ProjectCard({ project, locale, copy }) {
  const { title, category, description, alt, alts, captions, tags } = project[locale]
  return (
    <article className="project-card">
      {project.images ? <ProjectGallery images={project.images} alts={alts} captions={captions} /> : <div className="project-visual">
        {project.image
          ? <img src={asset(project.image)} alt={alt} width="960" height="540" loading="lazy" />
          : <WorkflowArt alt={alt} caption={copy.illustration} />}
      </div>}
      <div className="project-body">
        <p className="project-category">{category}</p>
        <h3>{title}</h3>
        <p className="project-description">{description}</p>
        <ul className="tags" aria-label={copy.skills}>
          {tags.map(tag => <li key={tag}>{tag}</li>)}
        </ul>
        {(project.demo || project.repository || project.certificate) && <div className="project-links">
          {project.certificate && <ExternalLink href={asset(project.certificate)}><FileBadge size={16} aria-hidden="true" />{copy.viewCertificate}</ExternalLink>}
          {project.demo && <ExternalLink href={project.demo}>{copy.demo}<ArrowUpRight size={15} aria-hidden="true" /></ExternalLink>}
          {project.repository && <ExternalLink href={project.repository}>{copy.repo}<ArrowUpRight size={15} aria-hidden="true" /></ExternalLink>}
        </div>}
      </div>
    </article>
  )
}

export function Projects({ copy, locale }) {
  return (
    <section className="container section" id="projetos" tabIndex="-1" aria-labelledby="projects-title">
      <SectionHeading id="projects-title" title={copy.projects} Icon={CodeXml} />
      <div className="project-grid">{projects.map(project => <ProjectCard key={project.id} project={project} locale={locale} copy={copy} />)}</div>
    </section>
  )
}
