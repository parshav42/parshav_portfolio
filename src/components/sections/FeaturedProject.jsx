import { useState } from 'react'
import { ArrowUpRight, AudioLines, Bot, Github } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'

const previewContent = {
  question: {
    label: 'Sample question',
    text: 'How would you detect model drift after deploying a classifier?',
  },
  feedback: {
    label: 'Sample feedback',
    text: 'Explain which metric you’d monitor and what threshold would trigger a review.',
  },
}

const waveform = [8, 12, 20, 14, 28, 38, 26, 18, 31, 44, 32, 20, 36, 48, 28, 38, 30, 17, 26, 32, 20, 13, 18, 10, 7]

function InterviewPreview() {
  const [view, setView] = useState('question')

  return (
    <div className="interview-visual">
      <div className="interview-preview">
        <div className="interview-preview-header">
          <span className="interview-preview-icon"><Bot size={19} aria-hidden="true" /></span>
          <div>
            <p>Mock interview</p>
            <span>Machine Learning Engineer</span>
          </div>
          <span className="interview-preview-mode" aria-hidden="true"><AudioLines size={16} /></span>
        </div>

        <div className="interview-waveform" aria-hidden="true">
          {waveform.map((height, index) => (
            <span key={index} style={{ '--bar-height': `${height}px`, '--bar-delay': `${80 + 32 * index}ms` }} />
          ))}
        </div>

        <div className="interview-preview-body" id="interview-preview-content" aria-live="polite">
          <div key={view}>
            <p className="interview-preview-label">{previewContent[view].label}</p>
            <p className="interview-preview-text">{previewContent[view].text}</p>
          </div>
        </div>

        <div className="interview-preview-options" role="group" aria-label="Preview a question or feedback">
          {Object.keys(previewContent).map((option) => (
            <button key={option} type="button" aria-pressed={view === option} aria-controls="interview-preview-content" onClick={() => setView(option)}>
              {option === 'question' ? 'Question' : 'Feedback'}
            </button>
          ))}
        </div>
      </div>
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
              <a className="cta-button" href="https://interviewai-backend-0hni.onrender.com/" target="_blank" rel="noreferrer">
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
