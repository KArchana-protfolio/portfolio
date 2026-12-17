import { useEffect, useRef } from 'react'

const BLOSSOMS: [number, number][] = [[0.158,0.091],[0.39,0.26],[0.284,0.276],[0.188,0.338],[0.318,0.372],[0.833,0.372],[0.673,0.468],[0.112,0.442],[0.212,0.448],[0.557,0.468],[0.371,0.548],[0.484,0.61],[0.605,0.56],[0.742,0.651],[0.856,0.693],[0.344,0.743],[0.645,0.755],[0.781,0.767],[0.846,0.77],[0.882,0.817],[0.278,0.888]]

type Palette = Record<string, string>
const PALETTES: Palette[] = [
  { p: '#F7A1BD', h: '#FFD6E3', d: '#DE6F98', y: '#FFD36B' },
  { p: '#FFC3D2', h: '#FFF0F4', d: '#F08FAE', y: '#FFC94D' },
  { p: '#FFBFA3', h: '#FFE9DC', d: '#EE8F86', y: '#FFD36B' },
]
const SHAPES = [
  ['.ppp.', 'hpppp', 'ppppd', 'ppppd', '.pdd.', '..d..'],
  ['.hp.', 'hppp', 'pppd', '.pd.', '.d..'],
  ['..ppp..', '.pphpp.', 'pphhhpp', 'pphyhpp', 'pphhhpp', '.ppdpp.', '..ddd..'],
]

function makeSprite(rows: string[], colors: Palette) {
  const canvas = document.createElement('canvas')
  canvas.width = rows[0].length
  canvas.height = rows.length
  const ctx = canvas.getContext('2d')!
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const color = colors[row[x]]
      if (color) { ctx.fillStyle = color; ctx.fillRect(x, y, 1, 1) }
    }
  })
  return canvas
}

type Petal = {
  sprite: HTMLCanvasElement; scale: number; x: number; y: number; vx: number; vy: number
  phase: number; flutter: number; terminal: number; sway: number; drift: number
  ground: number; rest: number; alpha: number; wait: number; orbitRadius: number; orbitDirection: number
}

/** Pixel-art flowers that drop from the blossom branch with a little physics: gravity with air drag, a shared breeze, flutter, and mouse push. */
export default function Petals({ count = 52 }: { count?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const slow = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.6 : 1
    const sprites = PALETTES.map((palette) => SHAPES.map((shape) => makeSprite(shape, palette)))
    let width = 0, height = 0, dpr = 1, mouseX = -999, mouseY = -999, last = 0, time = 0, frame = 0, vortexEnergy = 0

    const resize = () => {
      dpr = window.devicePixelRatio || 1
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
    }

    const spawn = (petal: Partial<Petal>, midair: boolean): Petal => {
      const branch = document.querySelector('.blossom-branch')?.getBoundingClientRect()
      const blossom = BLOSSOMS[Math.floor(Math.random() * BLOSSOMS.length)]
      const set = sprites[Math.floor(Math.random() * sprites.length)]
      const roll = Math.random()
      const sprite = roll < 0.28 ? set[2] : roll < 0.64 ? set[0] : set[1]
      const bx = branch ? branch.left + blossom[0] * branch.width : width * 0.05
      const by = branch ? Math.max(branch.top + blossom[1] * branch.height, -16) : -16
      return Object.assign(petal, {
        sprite, scale: sprite === set[2] ? 2 : Math.random() < 0.5 ? 2 : 3,
        x: midair ? bx + Math.random() * width * 0.5 : bx,
        y: midair ? Math.random() * height * 0.85 : by,
        vx: 0, vy: 0, phase: Math.random() * 6.28, flutter: 1.2 + Math.random() * 1.6,
        terminal: 24 + Math.random() * 22, sway: 18 + Math.random() * 26, drift: 0.5 + Math.random() * 0.9,
        ground: height - 8 - Math.random() * 60, rest: 0, alpha: midair ? 1 : 0, wait: midair ? 0 : Math.random() * 10,
        orbitRadius: 48 + Math.random() * 54, orbitDirection: Math.random() < 0.5 ? -1 : 1,
      }) as Petal
    }

    resize()
    const petals: Petal[] = Array.from({ length: count }, (_, i) => spawn({}, i < count * 0.55))

    const tick = (stamp: number) => {
      const dt = Math.min(0.05, (stamp - last) / 1000 || 0)
      last = stamp
      time += dt
      const wind = (24 + 16 * Math.sin(time * 0.45) + 9 * Math.sin(time * 1.1 + 1)) * slow
      vortexEnergy = Math.max(0, vortexEnergy - dt * 1.8)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)
      ctx.imageSmoothingEnabled = false
      for (const p of petals) {
        if (p.wait > 0) { p.wait -= dt; continue }
        if (p.y < p.ground) {
          p.phase += p.flutter * dt * slow
          p.vy += (p.terminal * slow * (0.75 + 0.25 * Math.cos(p.phase * 2)) - p.vy) * 1.6 * dt
          p.vx += (wind * p.drift + Math.sin(p.phase) * p.sway * slow - p.vx) * 1.4 * dt
          const dx = p.x - mouseX, dy = p.y - mouseY, dist = Math.hypot(dx, dy)
          const vortexRadius = 150
          if (vortexEnergy > 0 && dist < vortexRadius && dist > 1) {
            const influence = (1 - dist / vortexRadius) * vortexEnergy
            const tangentSpeed = (155 + influence * 45) * p.orbitDirection
            const radialSpeed = (p.orbitRadius - dist) * 3.4
            const targetVx = (-dy / dist) * tangentSpeed + (dx / dist) * radialSpeed
            const targetVy = (dx / dist) * tangentSpeed + (dy / dist) * radialSpeed
            const settle = Math.min(1, dt * 12)
            // Match a stable orbit velocity instead of stacking force every frame.
            // This keeps petals close to the pointer and prevents wobble/escape.
            p.vx += (targetVx - p.vx) * settle
            p.vy += (targetVy - p.vy) * settle
          }
          p.x += p.vx * dt; p.y += p.vy * dt; p.alpha = Math.min(1, p.alpha + dt * 2)
          if (p.x > width + 40 || p.x < -40) { spawn(p, false); continue }
        } else {
          p.rest += dt
          if (p.rest > 2.2) p.alpha -= dt * 0.6
          if (p.alpha <= 0) { spawn(p, false); continue }
        }
        const w = p.sprite.width * p.scale, h = p.sprite.height * p.scale
        const squash = Math.max(0.3, Math.round(Math.abs(Math.cos(p.phase * 1.3)) * 4) / 4)
        const angle = p.y < p.ground ? Math.round((Math.sin(p.phase * 0.7) * 0.9) / 0.7854) * 0.7854 : 0
        ctx.globalAlpha = p.alpha
        ctx.save()
        ctx.translate(Math.round(p.x), Math.round(p.y))
        ctx.rotate(angle)
        ctx.drawImage(p.sprite, (-w * squash) / 2, -h / 2, w * squash, h)
        ctx.restore()
      }
      ctx.globalAlpha = 1
      frame = requestAnimationFrame(tick)
    }

    const onMove = (event: PointerEvent) => { mouseX = event.clientX; mouseY = event.clientY; vortexEnergy = 1 }
    const onLeave = () => { mouseX = mouseY = -999 }
    frame = requestAnimationFrame(tick)
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove)
    document.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [count])

  return <canvas ref={ref} className="petals-canvas" aria-hidden="true" />
}
