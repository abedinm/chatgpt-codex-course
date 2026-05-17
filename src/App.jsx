import { useEffect, useState } from 'react'
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Bot,
  Brain,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Compass,
  FileText,
  Flame,
  GraduationCap,
  Layers3,
  Lock,
  MessageSquareText,
  MonitorSmartphone,
  Play,
  RefreshCcw,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  TerminalSquare,
  Trophy,
  WandSparkles,
  X,
} from 'lucide-react'
import heroImage from './assets/course-hero.png'
import './App.css'

const STORAGE_KEY = 'ai-course-progress-v1'

const lessons = [
  {
    id: 'orientation',
    title: 'AI Command Center',
    track: 'ChatGPT',
    minutes: 8,
    icon: Brain,
    mission: 'Learn what ChatGPT is good at, what to verify, and how to steer it.',
    concept:
      'ChatGPT is strongest when you give it role, goal, context, constraints, and examples. Treat it like a capable collaborator that still needs direction and verification.',
    playbook: [
      'Use ChatGPT for drafting, analysis, planning, tutoring, ideation, and tool-assisted work.',
      'Give context before asking for output: audience, format, source material, and success criteria.',
      'Ask it to expose assumptions, compare options, and produce a next action instead of vague advice.',
      'Verify facts, dates, citations, calculations, code behavior, and any high-stakes recommendation.',
    ],
    challenge: {
      type: 'quiz',
      prompt: 'Which prompt is the strongest starting point?',
      options: [
        'Write about marketing.',
        'Act as a B2B SaaS marketer. Draft a 6-email onboarding sequence for trial users, friendly but concise, with one metric goal per email.',
        'Make this better.',
      ],
      answer: 1,
      explain: 'The best prompt gives a role, domain, deliverable, audience, tone, and measurable constraints.',
    },
  },
  {
    id: 'prompting',
    title: 'Prompt Forge',
    track: 'ChatGPT',
    minutes: 11,
    icon: WandSparkles,
    mission: 'Build prompts that survive real-world ambiguity.',
    concept:
      'Reliable prompts are not magic words. They are small specs. The more expensive the task, the more the prompt should define inputs, boundaries, examples, and review criteria.',
    playbook: [
      'Start with the outcome: "Create", "compare", "debug", "summarize", or "turn this into".',
      'Add context and source priority. Tell ChatGPT what to ignore when sources conflict.',
      'Request a format: table, checklist, JSON, email, decision memo, test plan, or code patch.',
      'Iterate with deltas: "keep the structure, make it shorter, add edge cases, remove hype".',
    ],
    challenge: {
      type: 'builder',
      prompt: 'Assemble a battle-tested prompt and score it.',
      starter: {
        role: 'You are a practical AI tutor.',
        task: 'Teach me how to use ChatGPT for a real weekly workflow.',
        context: 'I am busy, I learn by doing, and I want examples I can reuse.',
        format: 'Use a 20-minute lesson plan with drills, mistakes to avoid, and a final task.',
        constraints: 'Keep it clear, verify claims, and ask one question only if required.',
      },
    },
  },
  {
    id: 'workflows',
    title: 'Everyday Workflow Lab',
    track: 'ChatGPT',
    minutes: 12,
    icon: MessageSquareText,
    mission: 'Turn ChatGPT into a daily operating system for thinking and doing.',
    concept:
      'The best workflows chain small moves: capture messy input, extract structure, generate options, critique, and convert the result into a next artifact.',
    playbook: [
      'Meeting to action plan: paste notes, ask for decisions, owners, risks, and follow-up messages.',
      'Learning sprint: ask for a diagnostic, then drills, then a rubric for self-checking.',
      'Research prep: define what counts as evidence before asking for a synthesis.',
      'Creative work: ask for many options first, then narrow by constraints and audience.',
    ],
    challenge: {
      type: 'sequence',
      prompt: 'Put the workflow moves in the strongest order.',
      items: ['Critique gaps', 'Capture raw material', 'Create final artifact', 'Extract structure'],
      answer: ['Capture raw material', 'Extract structure', 'Critique gaps', 'Create final artifact'],
    },
  },
  {
    id: 'files',
    title: 'Files, Images, Voice',
    track: 'ChatGPT',
    minutes: 10,
    icon: FileText,
    mission: 'Use multimodal features without losing rigor.',
    concept:
      'Modern ChatGPT workflows can involve files, images, voice, memory, deep research, custom GPTs, and agents depending on plan and availability. The rule stays the same: define the task, inspect outputs, and protect sensitive data.',
    playbook: [
      'For documents, ask for extraction first, then transformation. Do not skip the inspection step.',
      'For images, specify whether you need description, comparison, critique, or generation.',
      'For voice, use it for brainstorming, rehearsal, and fast feedback, then save the important decisions.',
      'For private or regulated work, check your organization settings before uploading material.',
    ],
    challenge: {
      type: 'quiz',
      prompt: 'You upload a 40-page report and need a client-ready summary. What should you ask first?',
      options: [
        'Summarize the report perfectly.',
        'Extract the report structure, main claims, data tables, unresolved questions, and anything that looks uncertain.',
        'Rewrite it as a poem.',
      ],
      answer: 1,
      explain: 'Extraction first gives you a reviewable map before transformation.',
    },
  },
  {
    id: 'codex',
    title: 'Codex Mission Control',
    track: 'Codex',
    minutes: 14,
    icon: Code2,
    mission: 'Delegate coding work safely across local and cloud workflows.',
    concept:
      'Codex is OpenAI coding agent for writing, reviewing, debugging, and shipping code. Official OpenAI guidance describes Codex as available with ChatGPT Plus, Pro, Business, and Enterprise/Edu plans, with Free and Go access currently limited-time.',
    playbook: [
      'Give Codex a concrete task, the affected files or feature area, and the expected verification.',
      'Ask for a plan when the risk is high, but let it implement when the request is clear.',
      'Keep secrets out of prompts and use approvals or sandbox settings deliberately.',
      'For larger work, split tasks by ownership so multiple agents can run without editing the same files.',
    ],
    challenge: {
      type: 'mission',
      prompt: 'Choose the best Codex delegation brief for a bug fix.',
      options: [
        {
          title: 'Vague',
          body: 'Fix the app. Make it good.',
          score: 20,
        },
        {
          title: 'Useful',
          body: 'Investigate why checkout totals are wrong when coupons and tax both apply. Read the pricing tests, patch only the checkout calculation path, add or update focused tests, and summarize verification.',
          score: 100,
        },
        {
          title: 'Risky',
          body: 'Rewrite the whole codebase and disable failing tests if needed.',
          score: 5,
        },
      ],
      answer: 1,
    },
  },
  {
    id: 'plans',
    title: 'Plus vs Pro Strategy',
    track: 'Plus Pro',
    minutes: 9,
    icon: Layers3,
    mission: 'Pick the right tier for workload, not status.',
    concept:
      'Plus is a strong individual upgrade for lighter advanced use. Current OpenAI Help Center guidance positions Pro for people who rely on AI for high-stakes, complex work, with much higher allowances for advanced tools such as Deep Research and Codex.',
    playbook: [
      'Choose Plus when you want regular access to advanced ChatGPT capabilities for selected projects.',
      'Choose Pro when AI is part of your daily production workflow and limits are a real blocker.',
      'Heavy parallel Codex, deep research, agent, voice, and generation workflows are where Pro makes the most sense.',
      'Plan details change, so confirm pricing and exact limits on the official pricing page before buying.',
    ],
    challenge: {
      type: 'advisor',
      prompt: 'Tune the workload and get a plan recommendation.',
    },
  },
  {
    id: 'capstone',
    title: 'Final Boss: AI Work OS',
    track: 'Mastery',
    minutes: 16,
    icon: Rocket,
    mission: 'Design your personal ChatGPT plus Codex operating loop.',
    concept:
      'Mastery is a loop: ask clearly, inspect skeptically, delegate precisely, preserve context, and turn every good result into a reusable workflow.',
    playbook: [
      'Create a reusable prompt library for recurring tasks.',
      'Use ChatGPT for strategy and artifacts, Codex for code changes and verification.',
      'Schedule reviews for stale workflows: plans, capabilities, limits, and models evolve.',
      'Measure outcomes: saved time, defects caught, better decisions, and shipped work.',
    ],
    challenge: {
      type: 'capstone',
      prompt: 'Create a 7-day AI operating loop.',
    },
  },
]

const sources = [
  {
    label: 'Using Codex with your ChatGPT plan',
    url: 'https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan',
    note: 'Codex plan access and overview.',
  },
  {
    label: 'About ChatGPT Pro tiers',
    url: 'https://help.openai.com/en/articles/9793128-what-is-chatgpt-pro',
    note: 'Pro positioning, higher allowances, and Plus/Pro comparison guidance.',
  },
  {
    label: 'OpenAI Codex',
    url: 'https://openai.com/codex',
    note: 'Codex product capabilities and multi-agent workflow framing.',
  },
]

const badges = [
  ['orientation', 'Context Captain'],
  ['prompting', 'Prompt Smith'],
  ['workflows', 'Workflow Pilot'],
  ['files', 'Multimodal Scout'],
  ['codex', 'Codex Operator'],
  ['plans', 'Plan Strategist'],
  ['capstone', 'AI Work OS Builder'],
]

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}
  } catch {
    return {}
  }
}

function saveProgress(progress) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
}

function classNames(...names) {
  return names.filter(Boolean).join(' ')
}

function App() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [progress, setProgress] = useState(loadProgress)
  const [showSources, setShowSources] = useState(false)

  useEffect(() => {
    saveProgress(progress)
  }, [progress])

  const activeLesson = lessons[activeIndex]
  const completedCount = lessons.filter((lesson) => progress[lesson.id]?.done).length
  const xp = Object.values(progress).reduce((sum, item) => sum + (item.xp || 0), 0)
  const percent = Math.round((completedCount / lessons.length) * 100)

  const markComplete = (lessonId, xpValue = 100) => {
    setProgress((current) => ({
      ...current,
      [lessonId]: {
        ...(current[lessonId] || {}),
        done: true,
        xp: Math.max(current[lessonId]?.xp || 0, xpValue),
      },
    }))
  }

  const resetCourse = () => {
    setProgress({})
    setActiveIndex(0)
  }

  return (
    <main className="app-shell">
      <section className="hero-panel">
        <img src={heroImage} alt="" className="hero-art" />
        <div className="hero-overlay">
          <div className="hero-copy">
            <span className="eyebrow">
              <GraduationCap size={16} /> Interactive AI Course
            </span>
            <h1>Master ChatGPT, Codex, and Plus Pro workflows.</h1>
            <p>
              A hands-on course with missions, quizzes, prompt building, Codex delegation drills,
              plan strategy, badges, and persistent progress across desktop, tablet, and phone.
            </p>
            <div className="hero-actions">
              <button className="primary-btn" onClick={() => setActiveIndex(0)}>
                <Play size={18} /> Start course
              </button>
              <button className="ghost-btn" onClick={() => setShowSources(true)}>
                <ShieldCheck size={18} /> Official sources
              </button>
            </div>
          </div>
          <div className="score-console" aria-label="Course progress">
            <div>
              <span className="score-label">Level</span>
              <strong>{completedCount + 1}</strong>
            </div>
            <div>
              <span className="score-label">XP</span>
              <strong>{xp}</strong>
            </div>
            <div>
              <span className="score-label">Complete</span>
              <strong>{percent}%</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="course-grid">
        <aside className="course-nav" aria-label="Course lessons">
          <div className="nav-head">
            <div>
              <span className="eyebrow compact">Course Map</span>
              <h2>Seven missions</h2>
            </div>
            <button className="icon-btn" onClick={resetCourse} aria-label="Reset progress" title="Reset progress">
              <RefreshCcw size={18} />
            </button>
          </div>
          <div className="progress-rail">
            <span style={{ width: `${percent}%` }} />
          </div>
          <div className="lesson-list">
            {lessons.map((lesson, index) => {
              const LessonIcon = lesson.icon
              const done = progress[lesson.id]?.done
              const active = index === activeIndex
              return (
                <button
                  key={lesson.id}
                  className={classNames('lesson-tab', active && 'active', done && 'done')}
                  onClick={() => setActiveIndex(index)}
                >
                  <span className="tab-icon">{done ? <Check size={18} /> : <LessonIcon size={18} />}</span>
                  <span>
                    <strong>{lesson.title}</strong>
                    <small>{lesson.track} - {lesson.minutes} min</small>
                  </span>
                </button>
              )
            })}
          </div>
        </aside>

        <article className="lesson-stage">
          <LessonView
            lesson={activeLesson}
            progress={progress[activeLesson.id]}
            onComplete={markComplete}
          />
          <div className="stage-controls">
            <button
              className="ghost-btn"
              disabled={activeIndex === 0}
              onClick={() => setActiveIndex((index) => Math.max(0, index - 1))}
            >
              <ChevronLeft size={18} /> Previous
            </button>
            <button
              className="primary-btn"
              disabled={activeIndex === lessons.length - 1}
              onClick={() => setActiveIndex((index) => Math.min(lessons.length - 1, index + 1))}
            >
              Next mission <ChevronRight size={18} />
            </button>
          </div>
        </article>
      </section>

      <section className="badges-band">
        <div>
          <span className="eyebrow compact">Badges</span>
          <h2>Proof of practice</h2>
        </div>
        <div className="badge-grid">
          {badges.map(([lessonId, label]) => {
            const earned = progress[lessonId]?.done
            return (
              <div key={lessonId} className={classNames('badge-card', earned && 'earned')}>
                {earned ? <Trophy size={20} /> : <Lock size={20} />}
                <span>{label}</span>
              </div>
            )
          })}
        </div>
      </section>

      {showSources && <SourcesModal onClose={() => setShowSources(false)} />}
    </main>
  )
}

function LessonView({ lesson, progress, onComplete }) {
  const LessonIcon = lesson.icon

  return (
    <div>
      <div className="lesson-hero">
        <span className="big-icon"><LessonIcon size={28} /></span>
        <div>
          <span className="eyebrow compact">{lesson.track} - {lesson.minutes} minutes</span>
          <h2>{lesson.title}</h2>
          <p>{lesson.mission}</p>
        </div>
        {progress?.done && <span className="complete-pill"><BadgeCheck size={16} /> Complete</span>}
      </div>

      <div className="lesson-content">
        <section className="concept-panel">
          <h3><BookOpen size={18} /> Core idea</h3>
          <p>{lesson.concept}</p>
        </section>
        <section className="playbook-panel">
          <h3><Compass size={18} /> Playbook</h3>
          <div className="playbook-list">
            {lesson.playbook.map((item) => (
              <div className="playbook-item" key={item}>
                <Star size={16} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <Challenge lesson={lesson} onComplete={onComplete} progress={progress} />
    </div>
  )
}

function Challenge({ lesson, onComplete, progress }) {
  const challenge = lesson.challenge

  if (challenge.type === 'quiz') {
    return <QuizChallenge lesson={lesson} onComplete={onComplete} progress={progress} />
  }
  if (challenge.type === 'builder') {
    return <PromptBuilder lesson={lesson} onComplete={onComplete} />
  }
  if (challenge.type === 'sequence') {
    return <SequenceChallenge lesson={lesson} onComplete={onComplete} />
  }
  if (challenge.type === 'mission') {
    return <MissionChallenge lesson={lesson} onComplete={onComplete} />
  }
  if (challenge.type === 'advisor') {
    return <PlanAdvisor lesson={lesson} onComplete={onComplete} />
  }
  return <Capstone lesson={lesson} onComplete={onComplete} />
}

function QuizChallenge({ lesson, onComplete, progress }) {
  const [selected, setSelected] = useState(null)
  const correct = selected === lesson.challenge.answer

  return (
    <section className="challenge-card">
      <ChallengeHeader title="Checkpoint" prompt={lesson.challenge.prompt} />
      <div className="option-stack">
        {lesson.challenge.options.map((option, index) => (
          <button
            key={option}
            className={classNames(
              'answer-option',
              selected === index && 'selected',
              selected !== null && index === lesson.challenge.answer && 'correct',
              selected === index && !correct && 'wrong',
            )}
            onClick={() => setSelected(index)}
          >
            <span>{String.fromCharCode(65 + index)}</span>
            {option}
          </button>
        ))}
      </div>
      {selected !== null && (
        <div className={classNames('feedback', correct ? 'good' : 'try')}>
          {correct ? <Check size={18} /> : <X size={18} />}
          <p>{correct ? lesson.challenge.explain : 'Close, but the stronger answer has clearer context and reviewability.'}</p>
        </div>
      )}
      <CompleteButton disabled={!correct && !progress?.done} onClick={() => onComplete(lesson.id, 120)} />
    </section>
  )
}

function PromptBuilder({ lesson, onComplete }) {
  const fields = lesson.challenge.starter
  const [values, setValues] = useState(fields)
  const score = Object.values(values).reduce((sum, value) => sum + Math.min(20, Math.floor(value.length / 6)), 0)
  const prompt = Object.values(values).join('\n')

  return (
    <section className="challenge-card">
      <ChallengeHeader title="Prompt forge" prompt={lesson.challenge.prompt} />
      <div className="builder-grid">
        {Object.entries(values).map(([key, value]) => (
          <label key={key} className="field">
            <span>{key}</span>
            <textarea value={value} onChange={(event) => setValues({ ...values, [key]: event.target.value })} />
          </label>
        ))}
      </div>
      <div className="prompt-output">
        <div>
          <span className="score-label">Prompt score</span>
          <strong>{Math.min(100, score)}%</strong>
        </div>
        <pre>{prompt}</pre>
      </div>
      <CompleteButton disabled={score < 55} onClick={() => onComplete(lesson.id, 150)} />
    </section>
  )
}

function SequenceChallenge({ lesson, onComplete }) {
  const [items, setItems] = useState(lesson.challenge.items)
  const done = JSON.stringify(items) === JSON.stringify(lesson.challenge.answer)

  const move = (index, direction) => {
    const next = [...items]
    const target = index + direction
    if (target < 0 || target >= next.length) return
    ;[next[index], next[target]] = [next[target], next[index]]
    setItems(next)
  }

  return (
    <section className="challenge-card">
      <ChallengeHeader title="Workflow sort" prompt={lesson.challenge.prompt} />
      <div className="sort-list">
        {items.map((item, index) => (
          <div className="sort-row" key={item}>
            <span>{index + 1}</span>
            <strong>{item}</strong>
            <div>
              <button className="icon-btn" onClick={() => move(index, -1)} aria-label="Move up">↑</button>
              <button className="icon-btn" onClick={() => move(index, 1)} aria-label="Move down">↓</button>
            </div>
          </div>
        ))}
      </div>
      {done && <div className="feedback good"><Check size={18} /><p>That loop creates reviewable progress before final output.</p></div>}
      <CompleteButton disabled={!done} onClick={() => onComplete(lesson.id, 130)} />
    </section>
  )
}

function MissionChallenge({ lesson, onComplete }) {
  const [choice, setChoice] = useState(null)
  const selected = choice !== null ? lesson.challenge.options[choice] : null

  return (
    <section className="challenge-card">
      <ChallengeHeader title="Delegation drill" prompt={lesson.challenge.prompt} />
      <div className="mission-grid">
        {lesson.challenge.options.map((option, index) => (
          <button
            key={option.title}
            className={classNames('mission-card', choice === index && 'selected')}
            onClick={() => setChoice(index)}
          >
            <TerminalSquare size={22} />
            <strong>{option.title}</strong>
            <p>{option.body}</p>
          </button>
        ))}
      </div>
      {selected && (
        <div className={classNames('feedback', choice === lesson.challenge.answer ? 'good' : 'try')}>
          <Flame size={18} />
          <p>Delegation quality: {selected.score}/100</p>
        </div>
      )}
      <CompleteButton disabled={choice !== lesson.challenge.answer} onClick={() => onComplete(lesson.id, 160)} />
    </section>
  )
}

function PlanAdvisor({ lesson, onComplete }) {
  const [hours, setHours] = useState(8)
  const [risk, setRisk] = useState(2)
  const [codex, setCodex] = useState(2)
  const score = hours * 4 + risk * 18 + codex * 20
  const recommendation = score > 105 ? 'Pro' : score > 62 ? 'Plus now, Pro if limits block you' : 'Free or Plus trial path'

  return (
    <section className="challenge-card">
      <ChallengeHeader title="Plan advisor" prompt={lesson.challenge.prompt} />
      <div className="slider-grid">
        <Slider label="AI hours per week" value={hours} max={25} onChange={setHours} />
        <Slider label="Work stakes" value={risk} max={5} onChange={setRisk} />
        <Slider label="Codex intensity" value={codex} max={5} onChange={setCodex} />
      </div>
      <div className="advisor-result">
        <Sparkles size={22} />
        <div>
          <span className="score-label">Recommendation</span>
          <strong>{recommendation}</strong>
          <p>Confirm exact current pricing, limits, and availability on the official pricing page before purchasing.</p>
        </div>
      </div>
      <CompleteButton onClick={() => onComplete(lesson.id, 140)} />
    </section>
  )
}

function Capstone({ lesson, onComplete }) {
  const [checks, setChecks] = useState({
    prompt: false,
    workflow: false,
    codex: false,
    review: false,
  })
  const complete = Object.values(checks).every(Boolean)

  return (
    <section className="challenge-card">
      <ChallengeHeader title="Capstone board" prompt={lesson.challenge.prompt} />
      <div className="capstone-grid">
        {[
          ['prompt', 'Write three reusable prompts'],
          ['workflow', 'Choose one weekly ChatGPT workflow'],
          ['codex', 'Define one Codex task with tests'],
          ['review', 'Schedule a 15-minute output review'],
        ].map(([key, label]) => (
          <button
            key={key}
            className={classNames('check-tile', checks[key] && 'checked')}
            onClick={() => setChecks({ ...checks, [key]: !checks[key] })}
          >
            {checks[key] ? <Check size={20} /> : <Rocket size={20} />}
            {label}
          </button>
        ))}
      </div>
      {complete && <div className="feedback good"><Trophy size={18} /><p>Your AI operating loop is ready to run for a week.</p></div>}
      <CompleteButton disabled={!complete} onClick={() => onComplete(lesson.id, 200)} />
    </section>
  )
}

function ChallengeHeader({ title, prompt }) {
  return (
    <div className="challenge-head">
      <span><Bot size={18} /> {title}</span>
      <h3>{prompt}</h3>
    </div>
  )
}

function CompleteButton({ disabled = false, onClick }) {
  return (
    <button className="complete-btn" disabled={disabled} onClick={onClick}>
      Claim XP <ArrowRight size={18} />
    </button>
  )
}

function Slider({ label, value, max, onChange }) {
  return (
    <label className="slider-field">
      <span>{label}</span>
      <div>
        <input type="range" min="0" max={max} value={value} onChange={(event) => onChange(Number(event.target.value))} />
        <strong>{value}</strong>
      </div>
    </label>
  )
}

function SourcesModal({ onClose }) {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Official sources">
      <div className="sources-modal">
        <div className="modal-head">
          <h2>Official Sources</h2>
          <button className="icon-btn" onClick={onClose} aria-label="Close sources">
            <X size={20} />
          </button>
        </div>
        <p>
          Course facts about plans and Codex are anchored to official OpenAI pages checked on May 17, 2026.
        </p>
        <div className="source-list">
          {sources.map((source) => (
            <a key={source.url} href={source.url} target="_blank" rel="noreferrer">
              <MonitorSmartphone size={18} />
              <span>
                <strong>{source.label}</strong>
                <small>{source.note}</small>
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App
