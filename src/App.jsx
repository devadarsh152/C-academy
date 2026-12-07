import React, { useState, useEffect, useMemo } from 'react'
import JSZip from 'jszip'
import JSCPP from 'JSCPP'
import { LESSONS as L } from './lessons.js'
import { startParticles, burst } from './effects.js'

const KEY = 'cppUnrealAcademy'
// Code using these can only be built by Unreal Build Tool, so we only structure-check it.
const UE = /UCLASS|GENERATED_BODY|UPROPERTY|UFUNCTION|AActor|FVector|DeltaTime|CreateDefaultSubobject|TArray|FTimerHandle|GetWorld\(|AddMovementInput|UE_LOG/
const pad = n => String(n + 1).padStart(2, '0')
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '')
const load = () => { try { const s = localStorage.getItem(KEY); if (s) return JSON.parse(s) } catch {} return { cur: 0, code: {}, done: {} } }

export default function App() {
  const [mode, setMode] = useState('standard')
  const [st, setSt] = useState(load)
  const [res, setRes] = useState(null)
  const [msg, setMsg] = useState('')
  const [out, setOut] = useState('')
  useEffect(() => startParticles(document.getElementById('ag')), [])
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(st)) } catch {} }, [st])

  const i = st.cur, les = L[i]
  const code = st.code[i] !== undefined ? st.code[i] : les.start
  const dn = Object.keys(st.done).length
  const levels = useMemo(() => {
    const g = []; L.forEach((l, n) => { if (!g.length || g.at(-1).lv !== l.lv) g.push({ lv: l.lv, items: [] }); g.at(-1).items.push(n) }); return g
  }, [])

  const go = n => { setRes(null); setOut(''); setSt({ ...st, cur: n }) }
  const edit = v => setSt({ ...st, code: { ...st.code, [i]: v } })
  const check = () => {
    const miss = les.chk.filter(c => !c[0].test(code)).map(c => c[1])
    if (!miss.length) { setSt({ ...st, done: { ...st.done, [i]: true } }); burst(); setRes({ ok: true, m: ['All checks passed. Lesson complete!'] }) }
    else setRes({ ok: false, m: miss })
  }
  const onKey = e => {
    if (e.key !== 'Tab') return
    e.preventDefault(); const t = e.target, a = t.selectionStart
    edit(code.slice(0, a) + '    ' + code.slice(t.selectionEnd))
    setTimeout(() => { t.selectionStart = t.selectionEnd = a + 4 })
  }
  const run = async () => {
    if (UE.test(code)) return setOut('Unreal-specific code can only be built by Unreal Build Tool. Use "Check my code", then compile it in your UE project.')
    if (!/\bmain\s*\(/.test(code)) return setOut('Add an int main() to run this code.')
    setOut('Compiling...')
    try { // 1) real g++ through server.js
      const r = await fetch('/compile', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code }) })
      const j = await r.json(); return setOut((j.ok ? '[real g++ build]\n' : '[g++ errors]\n') + j.output)
    } catch {}
    try { // 2) fallback: basic in-browser interpreter
      let o = ''; JSCPP.run(code, '', { stdio: { write: t => { o += t } } }); setOut('[in-browser interpreter]\n' + o)
    } catch (e) { setOut('Error: ' + (e.message || e) + '\n(Start server.js for real g++ compiling.)') }
  }
  const exportZip = async () => {
    const z = new JSZip(); z.file('progress.json', JSON.stringify(st, null, 2))
    L.forEach((l, n) => z.file(`lessons/${pad(n)}_${slug(l.t)}.cpp`, `// ${l.t}${st.done[n] ? ' [COMPLETED]' : ''}\n` + (st.code[n] ?? l.start)))
    const blob = await z.generateAsync({ type: 'blob' })
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'cpp-unreal-progress.zip'; a.click()
    setMsg('Progress zip downloaded.')
  }
  const importZip = async e => {
    const f = e.target.files[0]; if (!f) return
    try {
      const z = await JSZip.loadAsync(f), o = JSON.parse(await z.file('progress.json').async('string'))
      if (typeof o.cur !== 'number' || !o.code || !o.done) throw 0
      setSt(o); setRes(null); setMsg('Progress restored.')
    } catch { setMsg('Could not read that zip. Use one exported from this site.') }
    e.target.value = ''
  }

  return (
    <div className="mode-selector">

  <button
    className={mode === 'standard' ? 'active' : ''}
    onClick={() => setMode('standard')}
  >
    Standard C++
  </button>

  <button
    className={mode === 'unreal' ? 'active' : ''}
    onClick={() => setMode('unreal')}
  >
    Unreal Engine C++
  </button>

</div>
    <div>
      <header>
        <div><h1>C++ for Unreal Engine Academy</h1><div className="mu">Learn by reading, then typing real code. Progress auto-saves in this browser.</div></div>
        <div><div className="mu">{dn}/{L.length} lessons done</div><div className="bar"><i style={{ width: dn / L.length * 100 + '%' }} /></div></div>
      </header>
      <div className="row" style={{ marginBottom: 12 }}>
        <button className="btn" onClick={exportZip}>Save progress as ZIP</button>
        <label className="btn g" style={{ cursor: 'pointer' }}>Import progress<input type="file" accept=".zip" onChange={importZip} style={{ display: 'none' }} /></label>
        <span className="mu">{msg}</span>
      </div>
      <div className="grid">
        <nav className="card side">
          {levels.map(g => (
            <div key={g.lv}><div className="lv">{g.lv}</div>
              {g.items.map(n => <button key={n} className={n === i ? 'on' : ''} onClick={() => go(n)}>{pad(n)}. {L[n].t}{st.done[n] ? ' ✓' : ''}</button>)}
            </div>
          ))}
        </nav>
        <main className="card fade" key={i}>
          <div className="lv" style={{ margin: 0 }}>{les.lv} · Lesson {i + 1} of {L.length} {st.done[i] && <span className="tag">✓ completed</span>}</div>
          <h2>{les.t}</h2><p>{les.txt}</p>
          <b>Example</b><pre>{les.ex}</pre>
          <b>Your task:</b> {les.task}
          <textarea spellCheck="false" value={code} onChange={e => edit(e.target.value)} onKeyDown={onKey} aria-label="C++ code editor" />
          <div className="row">
            <button className="btn" onClick={check}>Check my code</button>
            <button className="btn" style={{ background: '#16a34a' }} onClick={run}>▶ Compile &amp; Run</button>
            <button className="btn g" onClick={() => { edit(les.start); setRes(null); setOut('') }}>Reset</button>
            <span style={{ flex: 1 }} />
            <button className="btn g" disabled={i === 0} onClick={() => go(i - 1)}>← Prev</button>
            <button className="btn g" disabled={i === L.length - 1} onClick={() => go(i + 1)}>Next →</button>
          </div>
          {res && <div className={'res ' + (res.ok ? 'ok' : '')}>{!res.ok && 'Not quite yet. Missing:'}<ul style={{ margin: '4px 0 0' }}>{res.m.map((m, k) => <li key={k}>{m}</li>)}</ul></div>}
          {out && <pre>{out}</pre>}
        </main>
      </div>
    </div>
  )
}
