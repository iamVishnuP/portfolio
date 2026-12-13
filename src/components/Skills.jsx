import { motion } from 'framer-motion'
import { Code2, Database, GitBranch, Server, Sparkles } from 'lucide-react'

const SKILL_GROUPS = [
  {
    title: 'Programming Language',
    icon: Code2,
    skills: [{ name: 'Python', accent: true }],
  },
  {
    title: 'Backend Development',
    icon: Server,
    skills: [
      { name: 'Django', accent: true },
      { name: 'Django REST Framework', accent: true },
    ],
  },
  {
    title: 'Database',
    icon: Database,
    skills: [{ name: 'MySQL' }, { name: 'SQLite' }],
  },
  {
    title: 'Development Tools',
    icon: GitBranch,
    skills: [{ name: 'Git' }, { name: 'GitHub' }],
  },
  {
    title: 'AI Integration',
    icon: Sparkles,
    skills: [{ name: 'Google Gemini API', accent: true }],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="section section--bordered">
      <div className="container">
        <div className="skills__head">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="eyebrow">Skills</p>
            <h2 className="section-title">The tools I build with.</h2>
          </motion.div>
        </div>

        <div className="skills__grid">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = group.icon
            return (
              <motion.div
                key={group.title}
                className="skill-group"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <p className="skill-group__title">
                  <Icon size={15} />
                  {group.title}
                </p>
                <div className="skill-group__items">
                  {group.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className={`skill-pill${skill.accent ? ' skill-pill--accent' : ''}`}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
