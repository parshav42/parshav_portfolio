import { ArrowUpRight, Github } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'

const interviewUrl = 'https://interviewai-backend-0hni.onrender.com/'

function InterviewPreview() {
  return (
    <div className="interview-visual">
      <a className="interview-preview" href={interviewUrl} target="_blank" rel="noreferrer" aria-label="Open the live InterviewAI app in a new tab">
        <picture>
          <source media="(max-width: 600px)" srcSet="/interviewai-mobile.webp" width="720" height="1002" />
          <img
            src="/interviewai-desktop.webp"
            width="1200"
            height="864"
            alt="InterviewAI’s welcome and sign-in screen"
            loading="lazy"
            decoding="async"
          />
        </picture>
        <span className="interview-preview-footer">
          <span>App screenshot</span>
          <span>Open live app <ArrowUpRight size={15} aria-hidden="true" /></span>
        </span>
      </a>
    </div>
  )
}

export default function FeaturedProject() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="projects" className="featured-section" aria-labelledby="projects-title">
      <div className="portfolio-container">
        <h2 id="projects-title" className="section-title">Selected work</h2>
        <motion.article
          className="featured-project"
          aria-labelledby="interview-ai-title"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <div className="featured-project-copy">
            <p className="project-recent"><span aria-hidden="true" /> Latest build</p>
            <h3 id="interview-ai-title">InterviewAI</h3>
            <p>Practice for a target role with an AI interviewer that uses your résumé and answers to ask follow-up questions. Answer by voice or text, then review your feedback.</p>
            <ul className="project-stack" aria-label="Technology stack">
              <li>Python</li>
              <li>FastAPI</li>
              <li>Groq</li>
            </ul>
            <div className="project-links">
              <a className="cta-button" href={interviewUrl} target="_blank" rel="noreferrer">
                Try InterviewAI <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a className="project-source-link" href="https://github.com/parshav42/InterviewPrep" target="_blank" rel="noreferrer">
                <Github size={19} aria-hidden="true" /> Source code
              </a>
            </div>
          </div>
          <InterviewPreview />
        </motion.article>
      </div>
    </section>
  )
}
