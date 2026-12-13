import { motion } from 'framer-motion'
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'

export default function Projects() {
  return (
    <section id="projects" className="section section--bordered">
      <div className="container">
        <motion.div
          className="projects__head"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow">Projects</p>
          <h2 className="section-title">
            Backend systems built end to end.
          </h2>
          <p className="lead" style={{ marginTop: '1.25rem' }}>
            Four Django &amp; Django REST Framework applications — each covering
            data modelling, API design, and where relevant, AI integration.
          </p>
        </motion.div>

        <div className="projects__grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
