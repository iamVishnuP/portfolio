import { Github, Linkedin } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <div className="footer__id">
            <span className="footer__name">Vishnu P.</span>
            <span className="footer__role">Backend Developer</span>
          </div>

          <div className="footer__links">
            <a
              href="https://github.com/iamVishnuP"
              className="footer__link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={16} />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/vishnu-ps-00a650341"
              className="footer__link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={16} />
              LinkedIn
            </a>
          </div>

          <div className="footer__copy">
            <span>© {year} Vishnu P. All rights reserved.</span>
            <span>Building backend systems, REST APIs &amp; AI-powered features.</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
