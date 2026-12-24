import { useEffect, useRef } from 'react'

const TAU = Math.PI * 2
const mod = (n, m) => ((n % m) + m) % m

/**
 * The continuous cosmic environment behind the whole site.
 *
 * Canvas 2D, four depth layers, scroll + pointer parallax, twinkle, a faint
 * nebula and the occasional meteor. Everything is normalised so a resize only
 * changes the projection, never the character of the field.
 */
export function CosmicSky() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return undefined

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let reduce = motionQuery.matches

    let w = 0
    let h = 0
    let dpr = 1
    let stars = []
    let nebula = null
    let home = null
    let env = null
    let envCtx = null
    let envScroll = -Infinity
    let raf = 0
    let running = false
    let last = 0
    let time = 0
    let smoothScroll = window.scrollY
    let shoot = null
    let nextShoot = 4
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 }
    const glow = {}

    /* A fixed seed keeps the sky recognisable between reloads. */
    let seed = 0x9e3779b9
    const rand = () => {
      seed |= 0
      seed = (seed + 0x6d2b79f5) | 0
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296
    }

    function glowSprite(rgb) {
      const size = 64
      const c = document.createElement('canvas')
      c.width = c.height = size
      const g = c.getContext('2d')
      const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
      grad.addColorStop(0, `rgba(${rgb}, 1)`)
      grad.addColorStop(0.18, `rgba(${rgb}, 0.72)`)
      grad.addColorStop(0.45, `rgba(${rgb}, 0.16)`)
      grad.addColorStop(1, `rgba(${rgb}, 0)`)
      g.fillStyle = grad
      g.fillRect(0, 0, size, size)
      return c
    }
    glow.white = glowSprite('255, 255, 255')
    glow.blue = glowSprite('143, 202, 255')
    glow.warm = glowSprite('255, 217, 184')

    function buildStars() {
      const small = w < 760
      const total = small ? 360 : 760
      const layers = [
        { depth: 0.1, share: 0.4, size: [0.35, 0.85], alpha: [0.12, 0.44], glow: false },
        { depth: 0.28, share: 0.29, size: [0.5, 1.15], alpha: [0.2, 0.64], glow: false },
        { depth: 0.55, share: 0.2, size: [0.7, 1.55], alpha: [0.3, 0.85], glow: false },
        { depth: 0.95, share: 0.11, size: [0.9, 2.1], alpha: [0.45, 1], glow: true },
      ]

      stars = []
      layers.forEach((layer) => {
        const count = Math.round(total * layer.share)
        for (let i = 0; i < count; i += 1) {
          let x = rand()
          let y = rand()

          // A weak diagonal band gives the field a galaxy-like grain without
          // turning it into a wallpaper.
          if (rand() < 0.16) {
            const t = rand()
            x = t * 1.08 - 0.04
            y = 0.88 - t * 0.74 + (rand() - 0.5) * 0.1
          }

          const roll = rand()
          const tint = roll > 0.9 ? 'warm' : roll > 0.78 ? 'blue' : 'white'
          stars.push({
            x,
            y,
            depth: layer.depth * (0.85 + rand() * 0.3),
            size: layer.size[0] + rand() * (layer.size[1] - layer.size[0]),
            alpha: layer.alpha[0] + rand() * (layer.alpha[1] - layer.alpha[0]),
            speed: 0.35 + rand() * 1.5,
            phase: rand() * TAU,
            twinkle: rand() < 0.55 ? 1 : 0.3,
            glow: layer.glow,
            tint,
          })
        }
      })
    }

    function buildNebula() {
      const nw = Math.max(320, Math.round(w / 2))
      const nh = Math.max(240, Math.round(h / 2))
      nebula = document.createElement('canvas')
      nebula.width = nw
      nebula.height = nh
      const nctx = nebula.getContext('2d')
      const blobs = [
        [0.2, 0.8, 0.52, 'rgba(59, 134, 255, 0.12)'],
        [0.8, 0.26, 0.44, 'rgba(124, 92, 255, 0.08)'],
        [0.62, 0.94, 0.5, 'rgba(47, 111, 224, 0.1)'],
        [0.12, 0.24, 0.32, 'rgba(143, 202, 255, 0.04)'],
      ]
      blobs.forEach(([x, y, r, color]) => {
        const g = nctx.createRadialGradient(
          x * nw,
          y * nh,
          0,
          x * nw,
          y * nh,
          r * Math.max(nw, nh),
        )
        g.addColorStop(0, color)
        g.addColorStop(1, 'rgba(0, 0, 0, 0)')
        nctx.fillStyle = g
        nctx.fillRect(0, 0, nw, nh)
      })
    }

    /* The home world's limb, pre-rendered at half resolution. It sits low in
       the first viewport and recedes as the page moves outward. */
    function buildHome() {
      const hw = Math.max(1, Math.round(w / 2))
      const hh = Math.max(1, Math.round(h / 2))
      home = document.createElement('canvas')
      home.width = hw
      home.height = hh
      const g = home.getContext('2d')
      const radius = Math.max(hw * 0.82, hh * 1.05)
      const cx = hw / 2
      const cy = hh * 0.72 + radius

      g.save()
      g.beginPath()
      g.arc(cx, cy, radius, 0, TAU)
      g.clip()
      const body = g.createLinearGradient(0, cy - radius, 0, hh)
      body.addColorStop(0, '#245fa8')
      body.addColorStop(0.28, '#123565')
      body.addColorStop(0.7, '#081731')
      body.addColorStop(1, '#03060e')
      g.fillStyle = body
      g.fillRect(0, 0, hw, hh)

      // faint cloud bands hugging the limb
      for (let i = 0; i < 7; i += 1) {
        const y = cy - radius + 14 + i * 15
        const band = g.createLinearGradient(0, y, hw, y + 8)
        band.addColorStop(0, 'rgba(143, 202, 255, 0)')
        band.addColorStop(0.5, `rgba(160, 210, 255, ${0.05 - i * 0.005})`)
        band.addColorStop(1, 'rgba(143, 202, 255, 0)')
        g.fillStyle = band
        g.beginPath()
        g.ellipse(cx + Math.sin(i * 1.7) * hw * 0.18, y, hw * 0.55, 5 + i * 1.4, 0, 0, TAU)
        g.fill()
      }
      g.restore()

      const rim = g.createRadialGradient(cx, cy, radius * 0.965, cx, cy, radius + 42)
      rim.addColorStop(0, 'rgba(143, 202, 255, 0)')
      rim.addColorStop(0.42, 'rgba(143, 202, 255, 0.26)')
      rim.addColorStop(0.52, 'rgba(198, 231, 255, 0.72)')
      rim.addColorStop(0.66, 'rgba(59, 134, 255, 0.12)')
      rim.addColorStop(1, 'rgba(59, 134, 255, 0)')
      g.fillStyle = rim
      g.fillRect(0, 0, hw, hh)

      g.beginPath()
      g.arc(cx, cy, radius - 0.5, Math.PI, Math.PI * 2)
      g.strokeStyle = 'rgba(205, 232, 255, 0.5)'
      g.lineWidth = 1
      g.stroke()
    }


    function resize() {
      w = window.innerWidth
      h = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, w < 760 ? 1.5 : 2)
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      smoothScroll = window.scrollY
      buildNebula()
      buildHome()
      env = document.createElement('canvas')
      env.width = w
      env.height = h
      envCtx = env.getContext('2d')
      envScroll = -Infinity
      if (reduce) drawStatic()
    }

    /* The slow-moving environment (nebula, horizon, home world) is composed
       into its own canvas only when the scroll position actually changes. At
       rest the frame is one blit plus the stars. */
    function paintEnv() {
      if (!envCtx) return
      const g = envCtx
      g.globalAlpha = 1
      g.fillStyle = '#04060e'
      g.fillRect(0, 0, w, h)

      if (nebula) {
        const ox = Math.sin(smoothScroll * 0.0006) * 26
        const oy = Math.cos(smoothScroll * 0.0004) * 16
        g.globalAlpha = 0.45
        g.drawImage(nebula, -40 + ox, -40 + oy, w + 80, h + 80)
      }

      const horizon = g.createRadialGradient(
        w * 0.5,
        h * 1.06,
        0,
        w * 0.5,
        h * 1.06,
        Math.max(w, h) * 0.8,
      )
      horizon.addColorStop(0, 'rgba(43, 84, 168, 0.2)')
      horizon.addColorStop(0.45, 'rgba(20, 42, 94, 0.07)')
      horizon.addColorStop(1, 'rgba(5, 7, 15, 0)')
      g.globalAlpha = 0.34
      g.fillStyle = horizon
      g.fillRect(0, 0, w, h)

      if (home) {
        const fade = Math.max(0, Math.min(1, 1 - (smoothScroll - h * 0.25) / (h * 3)))
        if (fade > 0.01) {
          g.globalAlpha = fade
          g.drawImage(home, 0, smoothScroll * 0.1, w, h)
        }
      }

      g.globalAlpha = 1
      envScroll = smoothScroll
    }

    function drawBackground(force = false) {
      if (!env) return
      if (force || Math.abs(smoothScroll - envScroll) > 1.2) paintEnv()
      ctx.globalAlpha = 1
      ctx.drawImage(env, 0, 0, w, h)
    }

    function drawStars(animated) {
      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i]
        const ox = (animated ? smoothScroll * s.depth * 0.16 + mouse.x * s.depth * 22 : 0)
        const oy = (animated ? smoothScroll * s.depth * 0.22 + mouse.y * s.depth * 14 : 0)
        const x = mod(s.x * w - ox, w)
        const y = mod(s.y * h - oy, h)
        const twinkle = animated
          ? 0.72 + Math.sin(time * s.speed + s.phase) * 0.28 * s.twinkle
          : 1
        const alpha = s.alpha * twinkle
        if (alpha < 0.02) continue

        ctx.globalAlpha = Math.min(1, alpha)
        if (s.glow) {
          const sprite = glow[s.tint]
          const size = s.size * 11
          ctx.drawImage(sprite, x - size / 2, y - size / 2, size, size)
        } else {
          ctx.fillStyle = s.tint === 'blue' ? '#8fcaff' : s.tint === 'warm' ? '#ffd9b8' : '#ffffff'
          ctx.fillRect(x, y, s.size, s.size)
        }
      }
    }

    function drawShoot(dt) {
      if (reduce) return
      if (!shoot && time > nextShoot) {
        const fromX = w * (0.25 + rand() * 0.65)
        const speed = 420 + rand() * 260
        shoot = {
          x: fromX,
          y: h * (0.08 + rand() * 0.3),
          vx: -speed,
          vy: speed * 0.42,
          life: 1.05,
          max: 1.05,
        }
      }
      if (!shoot) return

      shoot.life -= dt
      shoot.x += shoot.vx * dt
      shoot.y += shoot.vy * dt
      const fade = Math.max(0, Math.sin((shoot.life / shoot.max) * Math.PI))
      const tailX = shoot.x - shoot.vx * 0.16
      const tailY = shoot.y - shoot.vy * 0.16
      const grad = ctx.createLinearGradient(shoot.x, shoot.y, tailX, tailY)
      grad.addColorStop(0, `rgba(255, 255, 255, ${0.85 * fade})`)
      grad.addColorStop(0.35, `rgba(143, 202, 255, ${0.4 * fade})`)
      grad.addColorStop(1, 'rgba(143, 202, 255, 0)')
      ctx.globalAlpha = 1
      ctx.strokeStyle = grad
      ctx.lineWidth = 1.2
      ctx.beginPath()
      ctx.moveTo(shoot.x, shoot.y)
      ctx.lineTo(tailX, tailY)
      ctx.stroke()

      // a bright head on the leading end
      ctx.globalAlpha = fade
      ctx.drawImage(glow.white, shoot.x - 5, shoot.y - 5, 10, 10)

      if (shoot.life <= 0) {
        shoot = null
        nextShoot = time + 5 + rand() * 12
      }
    }

    function drawStatic() {
      drawBackground(true)
      drawStars(false)
      ctx.globalAlpha = 1
    }

    function frame(now) {
      if (!running) return
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016)
      last = now
      time += dt

      smoothScroll += (window.scrollY - smoothScroll) * 0.08
      mouse.x += (mouse.tx - mouse.x) * 0.045
      mouse.y += (mouse.ty - mouse.y) * 0.045

      drawBackground()
      drawStars(true)
      drawShoot(dt)
      ctx.globalAlpha = 1

      raf = requestAnimationFrame(frame)
    }

    function start() {
      if (running || reduce) return
      running = true
      last = performance.now()
      raf = requestAnimationFrame(frame)
    }

    function stop() {
      running = false
      cancelAnimationFrame(raf)
    }

    let resizeRaf = 0
    const onResize = () => {
      if (resizeRaf) return
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = 0
        resize()
      })
    }
    const onPointer = (event) => {
      if (event.pointerType !== 'mouse') return
      mouse.tx = (event.clientX / w) * 2 - 1
      mouse.ty = (event.clientY / h) * 2 - 1
    }
    const onVisibility = () => {
      if (document.hidden) stop()
      else start()
    }
    const onMotionChange = () => {
      reduce = motionQuery.matches
      if (reduce) {
        stop()
        drawStatic()
      } else {
        start()
      }
    }

    // Seed the star count from the real viewport before the first resize.
    w = window.innerWidth
    h = window.innerHeight
    buildStars()
    resize()
    if (reduce) drawStatic()
    else start()

    window.addEventListener('resize', onResize, { passive: true })
    window.addEventListener('pointermove', onPointer, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)
    motionQuery.addEventListener?.('change', onMotionChange)

    return () => {
      stop()
      cancelAnimationFrame(resizeRaf)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onPointer)
      document.removeEventListener('visibilitychange', onVisibility)
      motionQuery.removeEventListener?.('change', onMotionChange)
    }
  }, [])

  return <canvas ref={canvasRef} id="sky-canvas" aria-hidden="true" />
}
