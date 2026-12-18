// Forty equal intervals of yaw plus a half blink, full blink and wink.
// Playback sleeps at rest. The still image stays visible until a frame decodes.
;(() => {
  const avatar = document.querySelector('#avatar')
  const canvas = avatar.querySelector('canvas')
  const poster = avatar.querySelector('img')
  const ctx = canvas.getContext('2d')
  const media = matchMedia('(prefers-reduced-motion: reduce)')
  const center = 20
  const tile = 400, left = 136, top = 32, cols = 8
  let sheet = null
  let firstVisit = !media.matches, cancelWelcome = null, pendingAim = null
  let visible = !('IntersectionObserver' in window), started = false, last = 0, raf = 0
  let pos = 0, speed = 0, target = 0, returning = true
  let idle, blink, expression = null, winkPending = false, shown = -1
  const active = () => !media.matches && visible && !document.hidden
  const clamp = x => Math.min(1, Math.max(-1, x))

  function drawCell(index, opacity) {
    const x = (index % cols) * tile
    const y = Math.floor(index / cols) * tile
    ctx.globalAlpha = opacity
    ctx.drawImage(sheet, x, y, tile, tile, left, top, tile, tile)
  }

  function paint() {
    if (!sheet) return
    const position = expression ?? (center + center * clamp(pos))
    if (shown === position) return
    const lower = Math.floor(position)
    const fraction = position - lower
    // Interpolate adjacent angles with premultiplied alpha. Leave the lower
    // part of the portrait, including the entire laptop, untouched.
    ctx.clearRect(left, top, tile, tile)
    ctx.globalCompositeOperation = 'lighter'
    drawCell(lower, 1 - fraction)
    if (fraction > 0) drawCell(lower + 1, fraction)
    ctx.globalCompositeOperation = 'source-over'
    ctx.globalAlpha = 1
    shown = position
  }

  async function preload() {
    if (started) return
    started = true
    const color = new Image(), alpha = new Image()
    color.src = 'turns.jpg'
    alpha.src = 'alpha.png'
    try {
      await Promise.all([poster.decode(), color.decode(), alpha.decode()])
      const buffer = document.createElement('canvas')
      buffer.width = cols * tile
      buffer.height = 6 * tile
      const layer = buffer.getContext('2d')
      layer.drawImage(color, 0, 0)
      layer.globalCompositeOperation = 'destination-in'
      layer.drawImage(alpha, 0, 0)
      layer.globalCompositeOperation = 'source-over'
      ctx.drawImage(poster, 0, 0)
      sheet = buffer
      paint()
      poster.style.visibility = 'hidden'
    } catch {
      started = false
      poster.style.visibility = 'visible'
    }
  }

  function stopWelcome() {
    cancelWelcome?.()
    cancelWelcome = null
    pendingAim = null
  }
  function finishWelcome() {
    cancelWelcome = null
    const saved = pendingAim
    pendingAim = null
    if (!active()) return
    if (saved !== null) aim(saved)
    else scheduleBlink()
  }
  function clearExpression() {
    clearTimeout(blink)
    winkPending = false
    expression = null
  }
  function scheduleBlink() {
    clearTimeout(blink)
    if (!active() || !returning || cancelWelcome) return
    blink = setTimeout(() => animateExpression(false), 2900 + Math.random()*2300)
  }
  function animateExpression(wink) {
    clearExpression()
    const steps = wink ? [[43,255]] : [[41,42],[42,68],[41,57]]
    function next() {
      if (!active()) return
      const step = steps.shift()
      expression = step ? step[0] : null
      paint()
      if (step) blink = setTimeout(next, step[1])
      else scheduleBlink()
    }
    next()
  }
  function wake() {
    if (!raf && active()) raf = requestAnimationFrame(tick)
  }
  function tick(now) {
    raf = 0
    if (!active()) return
    const dt = last ? Math.min(.05, (now-last)/1000) : 1/60
    last = now
    // Exact solution to a critically damped spring keeps the same response
    // at 60 and 120 Hz. The return to the camera is deliberately slower.
    const omega = returning && !winkPending ? 8.2 : 15.4
    const error = pos - target
    const c = speed + omega * error
    const damping = Math.exp(-omega * dt)
    pos = target + (error + c * dt) * damping
    speed = (speed - omega * c * dt) * damping
    if (Math.abs(pos - target) < .002 && Math.abs(speed) < .025) {
      pos = target
      speed = last = 0
      if (winkPending) animateExpression(true)
    } else wake()
    paint()
  }
  function reset(wink = false) {
    if (!active()) return
    if (cancelWelcome && !wink) {
      pendingAim = null
      return
    }
    if (wink) stopWelcome()
    clearTimeout(idle)
    clearExpression()
    returning = true
    target = 0
    winkPending = wink
    if (!wink) scheduleBlink()
    wake()
  }
  function aim(value) {
    if (!active() || document.querySelector('dialog').open) return
    if (cancelWelcome) {
      pendingAim = value
      return
    }
    clearTimeout(idle)
    clearExpression()
    returning = false
    target = Math.sin(clamp(value)*Math.PI/2)
    idle = setTimeout(() => reset(), 2100)
    wake()
  }
  let startX = 0, dragged = false, sideTap = false
  function point(event) {
    const rect = avatar.getBoundingClientRect()
    const x = event.clientX - rect.left - rect.width/2
    const range = event.pointerType === 'touch' ? rect.width*.46 : innerWidth*.45
    aim(x/range)
  }
  window.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch' && !avatar.contains(event.target)) return
    if (event.buttons && Math.abs(startX-event.clientX)>8) dragged = true
    point(event)
  }, {passive:true})
  avatar.addEventListener('pointerdown', event => {
    stopWelcome()
    startX = event.clientX
    const bounds = avatar.getBoundingClientRect()
    const offset = (startX - bounds.left) / bounds.width - .5
    sideTap = event.pointerType === 'touch' && Math.abs(offset) > .16
    dragged = false
    point(event)
  })
  avatar.addEventListener('click', event => { if (!event.detail || (!dragged && !sideTap)) reset(true) })
  avatar.addEventListener('keydown', event => {
    if (['ArrowLeft','ArrowRight','Home'].includes(event.key)) {
      event.preventDefault()
      stopWelcome()
      if (event.key === 'Home') reset()
      else aim(event.key === 'ArrowLeft' ? -1 : 1)
    }
  })
  document.documentElement.addEventListener('pointerleave', () => reset())
  window.addEventListener('blur', () => reset())
  function sync() {
    stopWelcome()
    if (media.matches) firstVisit = false
    clearTimeout(idle)
    clearExpression()
    cancelAnimationFrame(raf)
    last = raf = target = pos = speed = 0
    returning = true
    paint()
    avatar.disabled = media.matches
    if (active()) {
      if (firstVisit && typeof welcome !== 'undefined') {
        firstVisit = false
        cancelWelcome = welcome.play(avatar, poster, finishWelcome)
      } else scheduleBlink()
      preload()
    }
  }
  media.addEventListener('change', sync)
  document.addEventListener('visibilitychange', sync)
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      if (visible === entry.isIntersecting) return
      visible = entry.isIntersecting
      sync()
    }).observe(avatar)
  }
  sync()
})()
