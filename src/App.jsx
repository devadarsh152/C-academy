import React, { useState, useEffect, useMemo } from 'react'
import JSZip from 'jszip'

import {
  STANDARD_LESSONS,
  UNREAL_LESSONS
} from './lessons.js'

import { compileCpp } from './compiler.js'
import { startParticles, burst } from './effects.js'

const KEY = 'cppUnrealAcademy'

const LESSON_SETS = {
  standard: STANDARD_LESSONS,
  unreal: UNREAL_LESSONS
}

const pad = n => String(n + 1).padStart(2, '0')

const slug = s =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '')

const emptyProgress = () => ({
  cur: 0,
  code: {},
  done: {}
})

// Migrate progress from the previous version, which stored
// all lessons in one combined list.
function loadProgress() {
  const empty = {
    standard: emptyProgress(),
    unreal: emptyProgress()
  }

  try {
    const saved = JSON.parse(localStorage.getItem(KEY))

    if (!saved) return empty

    // New format
    if (saved.standard && saved.unreal) {
      return {
        standard: {
          ...emptyProgress(),
          ...saved.standard
        },
        unreal: {
          ...emptyProgress(),
          ...saved.unreal
        }
      }
    }

    // Old format
    if (saved.code && saved.done) {
      const standard = emptyProgress()
      const unreal = emptyProgress()

      for (let n = 0; n < STANDARD_LESSONS.length; n++) {
        if (saved.code[n] !== undefined) {
          standard.code[n] = saved.code[n]
        }

        if (saved.done[n]) {
          standard.done[n] = true
        }
      }

      for (let n = 0; n < UNREAL_LESSONS.length; n++) {
        const oldIndex = n + STANDARD_LESSONS.length

        if (saved.code[oldIndex] !== undefined) {
          unreal.code[n] = saved.code[oldIndex]
        }

        if (saved.done[oldIndex]) {
          unreal.done[n] = true
        }
      }

      standard.cur = Math.min(
        saved.cur || 0,
        Math.max(0, STANDARD_LESSONS.length - 1)
      )

      unreal.cur = 0

      return { standard, unreal }
    }
  } catch (error) {
    console.error('Could not load progress:', error)
  }

  return empty
}

// Supports quiz answers stored either as an option index
// or as the actual answer text.
function isCorrectAnswer(question, selectedIndex) {
  if (typeof question.answer === 'number') {
    return selectedIndex === question.answer
  }

  if (typeof question.answer === 'string') {
    return question.options[selectedIndex] === question.answer
  }

  return false
}

export default function App() {
  const [mode, setMode] = useState('standard')
  const [progress, setProgress] = useState(loadProgress)

  const [res, setRes] = useState(null)
  const [msg, setMsg] = useState('')
  const [out, setOut] = useState('')
  const [running, setRunning] = useState(false)

  // Stores quiz answers for the currently selected lesson.
  const [quizAnswers, setQuizAnswers] = useState({})

  const L = LESSON_SETS[mode]
  const st = progress[mode]

  const i = Math.min(st.cur, Math.max(0, L.length - 1))
  const les = L[i]

  const code = les
    ? st.code[i] !== undefined
      ? st.code[i]
      : les.start || ''
    : ''

  const dn = Object.keys(st.done).filter(
    key => st.done[key]
  ).length

  useEffect(() => {
    startParticles(document.getElementById('ag'))
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(progress))
    } catch (error) {
      console.error('Could not save progress:', error)
    }
  }, [progress])

  // Group lessons by level.
  const levels = useMemo(() => {
    const groups = []

    L.forEach((lesson, index) => {
      if (!groups.length || groups.at(-1).lv !== lesson.lv) {
        groups.push({
          lv: lesson.lv,
          items: []
        })
      }

      groups.at(-1).items.push(index)
    })

    return groups
  }, [L])

  const updateModeProgress = updater => {
    setProgress(previous => ({
      ...previous,
      [mode]: updater(previous[mode])
    }))
  }

  const go = n => {
    setRes(null)
    setOut('')
    setQuizAnswers({})

    updateModeProgress(previous => ({
      ...previous,
      cur: n
    }))
  }

  const edit = value => {
    updateModeProgress(previous => ({
      ...previous,
      code: {
        ...previous.code,
        [i]: value
      }
    }))
  }

  const switchMode = nextMode => {
    setMode(nextMode)
    setRes(null)
    setOut('')
    setMsg('')
    setQuizAnswers({})
  }

  // Validate the user's code against the lesson requirements.
  const check = () => {
    const missing = (les.chk || [])
      .filter(([pattern]) => !pattern.test(code))
      .map(([, hint]) => hint)

    if (missing.length === 0) {
      updateModeProgress(previous => ({
        ...previous,
        done: {
          ...previous.done,
          [i]: true
        }
      }))

      burst()

      setRes({
        ok: true,
        m: ['All checks passed. Lesson complete!']
      })
    } else {
      setRes({
        ok: false,
        m: missing
      })
    }
  }

  // Allow Tab key indentation in the editor.
  const onKey = event => {
    if (event.key !== 'Tab') return

    event.preventDefault()

    const textarea = event.target
    const start = textarea.selectionStart
    const end = textarea.selectionEnd

    edit(
      code.slice(0, start) +
      '    ' +
      code.slice(end)
    )

    requestAnimationFrame(() => {
      textarea.selectionStart = textarea.selectionEnd = start + 4
    })
  }

  // Compile and run standard C++.
  const run = async () => {
    setRes(null)
    setOut('')

    if (mode === 'unreal') {
      setOut(
        'Unreal Engine C++ cannot be compiled directly in this browser.\n\n' +
        'Use "Check my code" to validate this lesson, then compile the code ' +
        'inside your Unreal Engine C++ project using Unreal Build Tool.'
      )
      return
    }

    if (!/\bmain\s*\(/.test(code)) {
      setOut('Add an int main() function before compiling.')
      return
    }

    setRunning(true)
    setOut('Submitting code to the online C++ compiler...')

    try {
      const result = await compileCpp(code)

      setOut(
        `[${result.status}]\n\n${result.output}`
      )
    } catch (error) {
      setOut(
        'Compiler error:\n' +
        (error.message || 'Something went wrong.') +
        '\n\nCheck your internet connection and try again.'
      )
    } finally {
      setRunning(false)
    }
  }

  const reset = () => {
    edit(les.start || '')
    setRes(null)
    setOut('')
  }

  // Export progress and code as a ZIP file.
  const exportZip = async () => {
    const zip = new JSZip()

    zip.file(
      'progress.json',
      JSON.stringify(progress, null, 2)
    )

    for (const currentMode of ['standard', 'unreal']) {
      const lessons = LESSON_SETS[currentMode]
      const saved = progress[currentMode]

      lessons.forEach((lesson, index) => {
        const source =
          saved.code[index] !== undefined
            ? saved.code[index]
            : lesson.start || ''

        zip.file(
          `${currentMode}/${pad(index)}_${slug(lesson.t)}.cpp`,
          `// ${lesson.t}${saved.done[index] ? ' [COMPLETED]' : ''}\n${source}`
        )
      })
    }

    const blob = await zip.generateAsync({
      type: 'blob'
    })

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = 'cpp-unreal-academy-progress.zip'
    link.click()

    URL.revokeObjectURL(url)

    setMsg('Progress ZIP downloaded.')
  }

  // Import previously exported progress.
  const importZip = async event => {
    const file = event.target.files[0]

    if (!file) return

    try {
      const zip = await JSZip.loadAsync(file)

      if (!zip.file('progress.json')) {
        throw new Error('Missing progress file')
      }

      const imported = JSON.parse(
        await zip.file('progress.json').async('string')
      )

      let restored

      if (imported.standard && imported.unreal) {
        restored = imported
      } else if (imported.code && imported.done) {
        localStorage.setItem(KEY, JSON.stringify(imported))
        restored = loadProgress()
      } else {
        throw new Error('Invalid progress format')
      }

      setProgress({
        standard: {
          ...emptyProgress(),
          ...restored.standard
        },
        unreal: {
          ...emptyProgress(),
          ...restored.unreal
        }
      })

      setRes(null)
      setOut('')
      setQuizAnswers({})
      setMsg('Progress restored successfully.')
    } catch (error) {
      console.error(error)
      setMsg('Could not read that ZIP. Use one exported from this site.')
    }

    event.target.value = ''
  }

  // Select an answer in a quiz.
  const selectQuizAnswer = (questionIndex, optionIndex) => {
    setQuizAnswers(previous => ({
      ...previous,
      [questionIndex]: optionIndex
    }))
  }

  // -----------------------------------------
  // Detailed lesson renderer
  // -----------------------------------------

  const renderList = (items, className = '') => {
    if (!Array.isArray(items) || items.length === 0) return null

    return (
      <ul className={className}>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    )
  }

  const renderDetailedLesson = () => {
    const objectives = les.objectives || []
    const prerequisites = les.prerequisites || []
    const sections = les.sections || []
    const explanations = les.codeExplanation || []
    const mistakes = les.commonMistakes || []
    const practice = les.practice || []
    const quiz = les.quiz || []
    const summary = les.summary || []

    return (
      <>
        {/* Lesson heading */}
        <div className="lv" style={{ margin: 0 }}>
          {les.lv} · Lesson {i + 1} of {L.length}

          {st.done[i] && (
            <span className="tag"> ✓ completed</span>
          )}
        </div>

        <h2>{les.t}</h2>

        {/* Introduction */}
        <section className="lesson-section">
          <h3>Introduction</h3>

          <p>
            {les.introduction || les.txt}
          </p>
        </section>

        {/* Learning objectives */}
        {objectives.length > 0 && (
          <section className="lesson-section">
            <h3>What you will learn</h3>

            {renderList(objectives)}
          </section>
        )}

        {/* Prerequisites */}
        {prerequisites.length > 0 && (
          <section className="lesson-section">
            <h3>Before you begin</h3>

            {renderList(prerequisites)}
          </section>
        )}

        {/* Detailed lesson sections */}
        {sections.map((section, index) => (
          <section className="lesson-section" key={index}>
            <h3>{section.heading}</h3>

            <p>{section.content}</p>

            {section.code && (
              <pre>
                <code>{section.code}</code>
              </pre>
            )}
          </section>
        ))}

        {/* Full example */}
        <section className="lesson-section">
          <h3>Complete example</h3>

          <p>
            Study the following example and pay attention to how
            the different parts work together.
          </p>

          <pre>
            <code>{les.fullExample || les.ex}</code>
          </pre>
        </section>

        {/* Explanation of code */}
        {explanations.length > 0 && (
          <section className="lesson-section">
            <h3>Understanding the code</h3>

            {explanations.map((item, index) => (
              <div className="code-explanation" key={index}>
                <pre>
                  <code>{item.code}</code>
                </pre>

                <p>{item.explanation}</p>
              </div>
            ))}
          </section>
        )}

        {/* Real-world application */}
        {les.realWorldExample && (
          <section className="lesson-section">
            <h3>How this is used in game development</h3>

            <p>{les.realWorldExample}</p>
          </section>
        )}

        {/* Common mistakes */}
        {mistakes.length > 0 && (
          <section className="lesson-section">
            <h3>Common mistakes to avoid</h3>

            {renderList(mistakes)}
          </section>
        )}

        {/* Practice questions */}
        {practice.length > 0 && (
          <section className="lesson-section">
            <h3>Practice questions</h3>

            <p>
              Try answering these questions before looking at
              the hints.
            </p>

            {practice.map((item, index) => (
              <div className="practice-item" key={index}>
                <p>
                  <strong>
                    {index + 1}. {item.question}
                  </strong>
                </p>

                {item.hint && (
                  <details>
                    <summary>Show hint</summary>
                    <p>{item.hint}</p>
                  </details>
                )}
              </div>
            ))}
          </section>
        )}

        {/* Interactive quiz */}
        {quiz.length > 0 && (
          <section className="lesson-section">
            <h3>Test your understanding</h3>

            {quiz.map((question, questionIndex) => {
              const selected = quizAnswers[questionIndex]

              const answered = selected !== undefined

              const correct = answered
                ? isCorrectAnswer(question, selected)
                : false

              return (
                <div className="quiz-item" key={questionIndex}>
                  <p>
                    <strong>
                      {questionIndex + 1}. {question.question}
                    </strong>
                  </p>

                  <div className="quiz-options">
                    {question.options.map((option, optionIndex) => (
                      <button
                        type="button"
                        key={optionIndex}
                        className={
                          'quiz-option' +
                          (selected === optionIndex ? ' selected' : '')
                        }
                        onClick={() =>
                          selectQuizAnswer(questionIndex, optionIndex)
                        }
                      >
                        {String.fromCharCode(65 + optionIndex)}. {option}
                      </button>
                    ))}
                  </div>

                  {answered && (
                    <p className={correct ? 'quiz-correct' : 'quiz-incorrect'}>
                      {correct
                        ? 'Correct! Well done.'
                        : 'Not quite. Try again.'}
                    </p>
                  )}

                  {answered && !correct && question.explanation && (
                    <p>{question.explanation}</p>
                  )}
                </div>
              )
            })}

            <p>
              Score: {
                quiz.filter((question, index) =>
                  quizAnswers[index] !== undefined &&
                  isCorrectAnswer(question, quizAnswers[index])
                ).length
              } / {quiz.length}
            </p>
          </section>
        )}

        {/* Lesson summary */}
        {summary.length > 0 && (
          <section className="lesson-section">
            <h3>Lesson summary</h3>

            {renderList(summary)}
          </section>
        )}

        {/* Task and editor */}
        <section className="lesson-section">
          <h3>Your task</h3>

          <p>{les.task}</p>

          <p>
            Write your solution in the editor below. When you are
            ready, click <strong>Check my code</strong>.
          </p>

          <textarea
            spellCheck="false"
            value={code}
            onChange={event => edit(event.target.value)}
            onKeyDown={onKey}
            aria-label="C++ code editor"
          />

          <div className="row">
            <button className="btn" onClick={check}>
              Check my code
            </button>

            <button
              className="btn"
              style={{ background: '#16a34a' }}
              onClick={run}
              disabled={running}
            >
              {running ? 'Compiling...' : '▶ Compile & Run'}
            </button>

            <button className="btn g" onClick={reset}>
              Reset
            </button>

            <span style={{ flex: 1 }} />

            <button
              className="btn g"
              disabled={i === 0}
              onClick={() => go(i - 1)}
            >
              ← Prev
            </button>

            <button
              className="btn g"
              disabled={i === L.length - 1}
              onClick={() => go(i + 1)}
            >
              Next →
            </button>
          </div>

          {/* Code validation result */}
          {res && (
            <div className={'res ' + (res.ok ? 'ok' : '')}>
              {!res.ok && 'Not quite yet. Missing:'}

              <ul style={{ margin: '4px 0 0' }}>
                {res.m.map((message, index) => (
                  <li key={index}>{message}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Compiler output */}
          {out && <pre>{out}</pre>}
        </section>
      </>
    )
  }

  // -----------------------------------------
  // Main application UI
  // -----------------------------------------

  return (
    <>
      {/* Mode selection */}
      <div className="mode-selector">
        <button
          className={mode === 'standard' ? 'active' : ''}
          onClick={() => switchMode('standard')}
        >
          Standard C++
        </button>

        <button
          className={mode === 'unreal' ? 'active' : ''}
          onClick={() => switchMode('unreal')}
        >
          Unreal Engine C++
        </button>
      </div>

      {/* Header */}
      <header>
        <div>
          <h1>C++ for Unreal Engine Academy</h1>

          <div className="mu">
            {mode === 'standard'
              ? 'Learn standard C++ fundamentals and practise with an online compiler.'
              : 'Learn how C++ is used inside Unreal Engine.'}
          </div>
        </div>

        <div>
          <div className="mu">
            {dn}/{L.length} lessons completed
          </div>

          <div className="bar">
            <i
              style={{
                width: `${L.length ? (dn / L.length) * 100 : 0}%`
              }}
            />
          </div>
        </div>
      </header>

      {/* Import and export controls */}
      <div className="row" style={{ marginBottom: 12 }}>
        <button className="btn" onClick={exportZip}>
          Save progress as ZIP
        </button>

        <label className="btn g" style={{ cursor: 'pointer' }}>
          Import progress

          <input
            type="file"
            accept=".zip"
            onChange={importZip}
            style={{ display: 'none' }}
          />
        </label>

        <span className="mu">{msg}</span>
      </div>

      {/* Main layout */}
      <div className="grid">
        {/* Lesson navigation */}
        <nav className="card side">
          {levels.map(group => (
            <div key={group.lv}>
              <div className="lv">{group.lv}</div>

              {group.items.map(index => (
                <button
                  key={index}
                  className={index === i ? 'on' : ''}
                  onClick={() => go(index)}
                >
                  {pad(index)}. {L[index].t}
                  {st.done[index] ? ' ✓' : ''}
                </button>
              ))}
            </div>
          ))}
        </nav>

        {/* Lesson content */}
        <main className="card fade" key={`${mode}-${i}`}>
          {les
            ? renderDetailedLesson()
            : <p>No lessons are available in this mode yet.</p>}
        </main>
      </div>
    </>
  )
}
