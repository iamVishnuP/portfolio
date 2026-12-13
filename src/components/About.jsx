import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
}

export default function About() {
  return (
    <section id="about" className="section section--bordered">
      <div className="container">
        <motion.div {...reveal}>
          <p className="eyebrow">About</p>
          <h2 className="section-title">
            A backend-focused approach to building software.
          </h2>
        </motion.div>

        <div className="about__grid">
          <motion.div className="about__text" {...reveal}>
            <p>
              I&apos;m Vishnu, a Computer Science and Engineering graduate and
              Backend Developer specializing in Python, Django, and Django REST
              Framework.
            </p>
            <p>
              I enjoy designing robust backend systems, building well-structured
              REST APIs, and developing practical applications with AI-powered
              capabilities. My focus is on writing clean, maintainable code and
              understanding the engineering decisions behind the software I
              build.
            </p>
          </motion.div>

          <motion.aside className="edu-card" {...reveal} transition={{ duration: 0.6, delay: 0.12 }}>
            <p className="edu-card__label">Education</p>
            <h3 className="edu-card__title">
              B.Tech — Computer Science &amp; Engineering
            </h3>
            <p className="edu-card__meta">Thejus Engineering College</p>
            <p className="edu-card__uni">
              <GraduationCap
                size={15}
                style={{ display: 'inline', verticalAlign: '-2px', marginRight: '0.4rem' }}
              />
              APJ Abdul Kalam Technological University
            </p>
          </motion.aside>
        </div>
      </div>
    </section>
  )
}
