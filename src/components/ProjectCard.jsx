import { motion } from 'framer-motion'
import { Check, Github } from 'lucide-react'

/**
 * Reusable project card. All cards share identical dimensions so the four
 * projects read as a single, uniform collection.
 */
export default function ProjectCard({ project, index = 0 }) {
  const { name, category, image, imageAlt, description, tech, features, repo } = project

  return (
    <motion.article
      className="card"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="card__media">
        <img src={image} alt={imageAlt} loading="lazy" />
      </div>

      <div className="card__body">
        <div className="card__head">
          <p className="card__label">{category}</p>
          <h3 className="card__title">{name}</h3>
        </div>

        <p className="card__desc">{description}</p>

        <ul className="card__features">
          {features.map((feature) => (
            <li key={feature}>
              <Check size={15} aria-hidden="true" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="card__tags">
          {tech.map((tool) => (
            <span key={tool} className="badge">
              {tool}
            </span>
          ))}
        </div>
      </div>

      <div className="card__footer">
        <a
          href={repo}
          className="btn btn--ghost btn--sm"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${name} on GitHub (opens in a new tab)`}
        >
          <Github size={16} />
          View on GitHub
        </a>
      </div>
    </motion.article>
  )
}
