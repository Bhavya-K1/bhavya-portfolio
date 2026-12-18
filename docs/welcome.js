// Shared by the interactive entrance and the small offline GIF preview.
// Frames 0–25 lift the arm, 25–44 turn the wrist and 45–48 open the smile.
const welcome = (() => {
  const duration = 2120
  function ease(t) {
    return .5 - .5 * Math.cos(Math.PI * Math.min(1, Math.max(0, t)))
  }

  function pose(ms) {
    const lift = ease(ms/480) * ease((duration-ms)/480)
    const wave = (ms-480)/1160
    const arm = wave < 0 || wave > 1 ? 25*lift : 25 + 9.5*(1-Math.cos(4*Math.PI*wave))
    const smile = ease((ms-335)/180) * ease((1340-ms)/420)
    const show = ease((ms-320)/210), hide = ease((ms-1490)/260)
    const scale = .68 + .32*show + .08*Math.sin(show*Math.PI) - .08*hide
    return {arm, smile, opacity:show*(1-hide), scale}
  }

  function draw(ctx, atlas, hi, ms) {
    const {arm, smile, opacity, scale} = pose(ms)
    ctx.clearRect(0,0,672,672)
    function cell(n, alpha) {
      if (!alpha) return
      ctx.globalAlpha = alpha
      ctx.drawImage(atlas, n%7*384, Math.floor(n/7)*512, 384,512, 0,160,384,512)
    }
    // Interpolate the wrist on a transparent layer. During the faster lift
    // use the nearest pose so the silhouette of the fingers stays crisp.
    ctx.globalCompositeOperation = 'lighter'
    if (arm < 25) cell(Math.round(arm), 1)
    else {
      const i = Math.floor(arm)
      cell(i, 1-(arm-i))
      cell(i+1, arm-i)
    }
    if (smile > 0) {
      const n = 4*smile, i = Math.floor(n)
      if (i) cell(44+i, 1-(n-i))
      cell(45+i, n-i)
    }
    ctx.globalCompositeOperation = 'source-over'
    if (opacity > 0) {
      ctx.globalAlpha = opacity
      ctx.drawImage(hi, 517-30*scale, 188-112*scale, 180*scale, 140*scale)
    }
    ctx.globalAlpha = 1
  }

  function play(avatar, poster, done) {
    const atlas = new Image(), hi = new Image()
    atlas.src = 'welcome.png'
    hi.src = 'hi.png'
    const layer = document.createElement('canvas')
    layer.width = layer.height = 672
    layer.setAttribute('aria-hidden', 'true')
    const ctx = layer.getContext('2d')
    let frame, start, cancelled = false

    function stop() {
      cancelled = true
      cancelAnimationFrame(frame)
      layer.remove()
    }
    function finish() {
      if (cancelled) return
      stop()
      done()
    }
    function step(now) {
      if (cancelled) return
      if (start === undefined) start = now
      if (now-start >= duration) return finish()
      draw(ctx, atlas, hi, now-start)
      frame = requestAnimationFrame(step)
    }
    Promise.all([poster.decode(),atlas.decode(),hi.decode()]).then(() => {
      if (cancelled) return
      avatar.append(layer)
      frame = requestAnimationFrame(step)
    }).catch(finish)
    return stop
  }
  return {play, pose, draw, duration}
})()
