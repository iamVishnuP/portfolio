import { motion } from 'framer-motion'
import { Github, Linkedin, Mail } from 'lucide-react'

export default function Contact() {
  return (
    <section id="contact" className="section section--bordered contact">
      <div className="container">
        <motion.div
          className="contact__inner"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow" style={{ justifyContent: 'center' }}>
            Contact
          </p>
          <h2 className="contact__title">Let&apos;s Build Something Meaningful.</h2>
          <p className="contact__text">
            I&apos;m open to opportunities where I can contribute to backend
            development, build practical applications, and continue growing as a
            developer.
          </p>

          <div className="contact__actions">
            <a
              href="mailto:officialvishnups@gmail.com"
              className="btn btn--primary"
            >
              <Mail size={17} />
              Email Me
            </a>
            <a
              href="https://www.linkedin.com/in/vishnu-p-s-dev"
              className="btn btn--ghost"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={17} />
              LinkedIn
            </a>
            <a
              href="https://github.com/iamVishnuP"
              className="btn btn--ghost"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={17} />
              GitHub
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
