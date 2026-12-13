import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  const prefersReduced = useReducedMotion()
  const heroRef = useRef(null)

  // Subtle scroll-linked parallax on the profile / API stack.
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const asideY = useTransform(scrollYProgress, [0, 1], [0, -36])

  return (
    <section id="home" className="section hero" ref={heroRef}>
      <div className="container hero__inner">
        <motion.div
          className="hero__content"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.p className="eyebrow" variants={item}>
            Backend Developer | Python &amp; Django
          </motion.p>

          <motion.h1 className="hero__title" variants={item}>
            I build backend systems that turn ideas into{' '}
            <em>working software</em>.
          </motion.h1>

          <motion.p className="lead hero__lead" variants={item}>
            I&apos;m Vishnu, a Python Backend Developer focused on Django, REST
            API development, database architecture, and AI integration. I enjoy
            solving practical problems through thoughtful engineering and
            continuously expanding my technical capabilities.
          </motion.p>

          <motion.div className="hero__actions" variants={item}>
            <a
              href="#projects"
              className="btn btn--primary"
              onClick={(e) => {
                e.preventDefault()
                document
                  .getElementById('projects')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              Explore My Projects
              <ArrowRight size={17} />
            </a>
            <a
              href="#contact"
              className="btn btn--ghost"
              onClick={(e) => {
                e.preventDefault()
                document
                  .getElementById('contact')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              Get In Touch
            </a>
          </motion.div>

          <motion.div className="hero__social" variants={item}>
            <span className="hero__social-label">Find me</span>
            <a
              href="https://github.com/iamVishnuP"
              className="icon-btn"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              title="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/vishnu-p-s-dev"
              className="icon-btn"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              title="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="mailto:officialvishnups@gmail.com"
              className="icon-btn"
              aria-label="Send an email"
              title="Email"
            >
              <Mail size={18} />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero__aside"
          style={prefersReduced ? undefined : { y: asideY }}
        >
          <motion.div
            className="hero__avatar"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src="/profile_image/profile.jpg"
              alt="Portrait of Vishnu P."
              width="480"
              height="480"
            />
          </motion.div>

          <motion.div
            className="hero__code"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="code-card" aria-hidden="true">
              <div className="code-card__bar">
                <span className="code-card__dots">
                  <span className="code-card__dot" />
                  <span className="code-card__dot" />
                  <span className="code-card__dot" />
                </span>
                <span className="code-card__path">GET /api/v1/profile/</span>
              </div>
              <div className="code-card__body">
                <div className="code-card__line">{'{'}</div>
                <div className="code-card__line">
                  {'  '}
                  <span className="t-key">&quot;role&quot;</span>:{' '}
                  <span className="t-str">&quot;backend_developer&quot;</span>,
                </div>
                <div className="code-card__line">
                  {'  '}
                  <span className="t-key">&quot;stack&quot;</span>: [
                  <span className="t-str">&quot;python&quot;</span>,{' '}
                  <span className="t-str">&quot;django&quot;</span>,{' '}
                  <span className="t-str">&quot;drf&quot;</span>],
                </div>
                <div className="code-card__line">
                  {'  '}
                  <span className="t-key">&quot;focus&quot;</span>:{' '}
                  <span className="t-str">&quot;rest_apis, ai_integration&quot;</span>,
                </div>
                <div className="code-card__line">
                  {'  '}
                  <span className="t-key">&quot;status&quot;</span>:{' '}
                  <span className="t-num">200</span>
                  <span className="code-card__caret" />
                </div>
                <div className="code-card__line">{'}'}</div>
              </div>
            </div>
            <p className="hero__code-caption">
              Illustrative API example — a representative response shape.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
