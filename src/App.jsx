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
// all 18 lessons in one combined list.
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

    // Old format: standard lessons were indexes 0-13,
    // Unreal lessons were indexes 14-17.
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
        STANDARD_LESSONS.length - 1
      )

      unreal.cur = 0

      return { standard, unreal }
    }
  } catch (error) {
    console.error('Could not load progress:', error)
  }

  return empty
}

export default function App() {
  const [mode, setMode] = useState('standard')
  const [progress, setProgress] = useState(loadProgress)

  const [res, setRes] = useState(null)
  const [msg, setMsg] = useState('')
  const [out, setOut] = useState('')
  const [running, setRunning] = useState(false)

  const L = LESSON_SETS[mode]
  const st = progress[mode]

  const i = Math.min(st.cur, L.length - 1)
  const les = L[i]

  const code =
    st.code[i] !== undefined
      ? st.code[i]
      : les.start

  const dn = Object.keys(st.done).length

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
  }

  const check = () => {
    const missing = les.chk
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
    edit(les.start)
    setRes(null)
    setOut('')
  }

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
            : lesson.start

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
        // Also allow importing an older progress ZIP.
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
      setMsg('Progress restored successfully.')
    } catch (error) {
      console.error(error)
      setMsg('Could not read that ZIP. Use one exported from this site.')
    }

    event.target.value = ''
  }

  return (
    <>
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
                width: `${dn / L.length * 100}%`
              }}
            />
          </div>
        </div>
      </header>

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

      <div className="grid">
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

        <main className="card fade" key={`${mode}-${i}`}>
          <div className="lv" style={{ margin: 0 }}>
            {les.lv} · Lesson {i + 1} of {L.length}

            {st.done[i] && (
              <span className="tag"> ✓ completed</span>
            )}
          </div>

          <h2>{les.t}</h2>

          <p>{les.txt}</p>

          <b>Example</b>

          <pre>{les.ex}</pre>

          <b>Your task:</b> {les.task}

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

          {out && <pre>{out}</pre>}
        </main>
      </div>
    </>
  )
}
