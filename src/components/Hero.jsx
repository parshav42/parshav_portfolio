import { useState } from 'react'
import { ArrowDown, ArrowDownToLine, Braces, Check, Database, FileCode2, GitBranch, MessageSquareText, ScanText } from 'lucide-react'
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

const workspaceTabs = [
  { id: 'interview', label: 'interview.py', icon: FileCode2 },
  { id: 'workflow', label: 'RAG workflow', icon: GitBranch },
]

function InterviewCode() {
  return (
    <div className="workspace-code" id="workspace-interview-panel" role="tabpanel" aria-labelledby="workspace-interview-tab" tabIndex={0}>
      <pre><code>
        <span className="code-comment"># InterviewAI, simplified</span>{'\n\n'}
        <span className="code-keyword">def</span>{' '}
        <span className="code-function">practice</span>{'(resume, role, answers):\n'}
        {'    context = '}<span className="code-function">prepare</span>{'(resume, role)\n'}
        {'    question = '}<span className="code-function">ask</span>{'(context, answers)\n'}
        {'    feedback = '}<span className="code-function">review</span>{'(answers)\n\n'}
        {'    '}<span className="code-keyword">return</span>{' question, feedback'}
      </code></pre>
      <a href="#projects" className="workspace-project-link">Explore InterviewAI <ArrowDown size={15} aria-hidden="true" /></a>
    </div>
  )
}

function AgentWorkflow() {
  const [activeStep, setActiveStep] = useState(0)

  return (
    <div className="agent-console-body" id="workspace-workflow-panel" role="tabpanel" aria-labelledby="workspace-workflow-tab">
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
              {activeStep === index && <Check className="agent-step-check" size={15} aria-hidden="true" />}
            </button>
          </li>
        ))}
      </ol>

      <div className="agent-output" id="agent-workflow-output" aria-live="polite">
        <Braces size={16} aria-hidden="true" />
        <p key={activeStep}>{workflow[activeStep].output}</p>
      </div>
    </div>
  )
}

function Workspace() {
  const [activeTab, setActiveTab] = useState(0)
  const shouldReduceMotion = useReducedMotion()

  const handleTabKeyDown = (event) => {
    const tabCount = workspaceTabs.length
    const tabForKey = {
      ArrowLeft: (activeTab - 1 + tabCount) % tabCount,
      ArrowRight: (activeTab + 1) % tabCount,
      Home: 0,
      End: tabCount - 1,
    }
    const nextTab = tabForKey[event.key]
    if (typeof nextTab !== 'number') return
    event.preventDefault()
    setActiveTab(nextTab)
    event.currentTarget.querySelectorAll('[role="tab"]')[nextTab].focus()
  }

  return (
    <motion.div
      className="agent-console"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: shouldReduceMotion ? 0 : 0.16, ease: 'easeOut' }}
    >
      <div className="workspace-tabs" role="tablist" aria-label="Engineering examples" onKeyDown={handleTabKeyDown}>
        {workspaceTabs.map(({ id, label, icon: Icon }, index) => (
          <button
            key={id}
            id={`workspace-${id}-tab`}
            type="button"
            role="tab"
            aria-controls={`workspace-${id}-panel`}
            aria-selected={activeTab === index}
            tabIndex={activeTab === index ? 0 : -1}
            onClick={() => setActiveTab(index)}
          >
            <Icon size={15} aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>
      <div hidden={activeTab !== 0}><InterviewCode /></div>
      <div hidden={activeTab !== 1}><AgentWorkflow /></div>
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
          {/* <p className="hero-identity">
            <img src="/parshav-avatar.webp" alt="" width="38" height="38" />
            <span>Machine learning &amp; AI</span>
          </p> */}
          <h1 id="hero-name">
            <span style={{ letterSpacing: '3px' }}>Parshav</span><br />
             <span style={{ letterSpacing: '3px' }}>Khoche</span><br />
          </h1>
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
        <Workspace />
      </div>
    </section>
  )
}
