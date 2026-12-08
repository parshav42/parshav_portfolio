import { useState } from 'react'
import { ArrowDown, ArrowDownToLine, Braces, Check, Database, GitBranch, MessageSquareText, ScanText } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { handleDownloadResume } from '../utils/emailActions'

const workflow = [
  {
    name: 'Retrieve',
    detail: 'Find relevant context',
    output: 'Find documents relevant to the question.',
    icon: Database,
  },
  {
    name: 'Reason',
    detail: 'Use the retrieved evidence',
    output: 'Compare the retrieved passages and check what they support.',
    icon: ScanText,
  },
  {
    name: 'Respond',
    detail: 'Return a grounded answer',
    output: 'Answer the question and cite the supporting passages.',
    icon: MessageSquareText,
  },
]

function AgentWorkflow() {
  const [activeStep, setActiveStep] = useState(0)
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      className="agent-console"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: shouldReduceMotion ? 0 : 0.16, ease: 'easeOut' }}
    >
      <div className="agent-console-header">
        <div className="agent-console-title"><GitBranch size={17} aria-hidden="true" /> Agent workflow</div>
        <span className="agent-console-label"><span aria-hidden="true" /> RAG PIPELINE</span>
      </div>

      <div className="agent-console-body">
        <ol className="agent-steps" aria-label="Retrieval-augmented generation stages">
          {workflow.map(({ name, detail, icon: Icon }, index) => (
            <li key={name}>
              <button
                type="button"
                className="agent-step"
                aria-pressed={activeStep === index}
                aria-controls="agent-workflow-output"
                onClick={() => setActiveStep(index)}
              >
                <span className="agent-step-icon"><Icon size={19} strokeWidth={1.7} aria-hidden="true" /></span>
                <span className="agent-step-copy"><strong>{name}</strong><span>{detail}</span></span>
                <span className="agent-step-index" aria-hidden="true">{activeStep === index ? <Check size={15} /> : `0${index + 1}`}</span>
              </button>
            </li>
          ))}
        </ol>

        <div className="agent-output" id="agent-workflow-output" aria-live="polite">
          <Braces size={16} aria-hidden="true" />
          <p key={activeStep}>{workflow[activeStep].output}</p>
        </div>
      </div>
    </motion.div>
  )
}

export default function Hero() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="top" className="hero-shell" aria-labelledby="hero-name">
      <div className="hero-backdrop" aria-hidden="true" />
      <div className="portfolio-container portfolio-hero">
        <motion.div
          className="hero-copy"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <p className="hero-identity">
            <img src="/parshav-avatar.webp" alt="" width="38" height="38" />
            <span>Machine learning &amp; AI</span>
          </p>
          <h1 id="hero-name">Parshav S.<br /><span>Khoche</span></h1>
          <p className="hero-intro">I build retrieval-powered AI agents and machine learning systems for real-world workflows.</p>
          <div className="hero-actions">
            <a href="#projects" className="cta-button">
              View my work <ArrowDown size={17} aria-hidden="true" />
            </a>
            <button type="button" className="cta-button cta-button-secondary" onClick={handleDownloadResume}>
              Résumé <ArrowDownToLine size={17} aria-hidden="true" />
            </button>
          </div>
        </motion.div>
        <AgentWorkflow />
      </div>
    </section>
  )
}
