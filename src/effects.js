// Anti-gravity particles (float up, flee the cursor) and confetti.
export function startParticles(c) {
  const x = c.getContext('2d'); let W, H, raf; const M = { x: -999, y: -999 }
  const rs = () => { W = c.width = innerWidth; H = c.height = innerHeight }; rs()
  const P = Array.from({ length: 90 }, () => ({ x: Math.random() * W, y: Math.random() * H, r: 2 + Math.random() * 5, v: .15 + Math.random() * .5, p: Math.random() * 6 }))
  const mv = e => { M.x = e.clientX; M.y = e.clientY }
  addEventListener('resize', rs); addEventListener('pointermove', mv)
  const f = t => {
    x.clearRect(0, 0, W, H)
    P.forEach(q => {
      q.y -= q.v
      const dx = q.x - M.x, dy = q.y - M.y, d = Math.hypot(dx, dy) || 1
      if (d < 130) { q.x += dx / d * 3; q.y += dy / d * 3 }
      if (q.y < -10) { q.y = H + 10; q.x = Math.random() * W }
      x.beginPath(); x.arc(q.x + Math.sin(t / 1500 + q.p) * 14, q.y, q.r, 0, 7)
      x.shadowBlur = 18; x.shadowColor = '#8b7bff'; x.fillStyle = 'rgba(150,130,255,.35)'; x.fill()
    })
    raf = requestAnimationFrame(f)
  }
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches) raf = requestAnimationFrame(f)
  return () => { cancelAnimationFrame(raf); removeEventListener('resize', rs); removeEventListener('pointermove', mv) }
}
export function burst() {
  const c = document.createElement('canvas'); c.style.cssText = 'position:fixed;inset:0;z-index:9;pointer-events:none'
  c.width = innerWidth; c.height = innerHeight; document.body.appendChild(c)
  const g = c.getContext('2d'); let n = 0
  const a = Array.from({ length: 120 }, () => ({ x: innerWidth / 2, y: innerHeight / 3, vx: (Math.random() - .5) * 14, vy: -Math.random() * 12 - 2, c: `hsl(${Math.random() * 360},90%,60%)`, s: 4 + Math.random() * 5 }))
  const f = () => {
    g.clearRect(0, 0, c.width, c.height)
    a.forEach(p => { p.vy += .25; p.x += p.vx; p.y += p.vy; g.fillStyle = p.c; g.fillRect(p.x, p.y, p.s, p.s) })
    if (++n < 110) requestAnimationFrame(f); else c.remove()
  }
  f()
}
