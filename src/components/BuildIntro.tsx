import { useLayoutEffect, useRef, useState } from 'react'

let played = false // the loading animation plays once per page load

const COLORS = ['#F24822', '#0D99FF', '#14AE5C', '#FFA629', '#9747FF', '#FF6FB5']
const ARROW = '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M3 2l17 8-7 2.4L9.6 20z" fill="currentColor" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/></svg><span class="rp"></span>'

type Task = { sel: string; at: number; text?: boolean; frame?: string }
// Every landing-page component, in the order the cursors "build" it (ms from start).
const TASKS: Task[] = [
  { sel: '.site-header .brand', at: 0 },
  { sel: '.site-header .main-nav', at: 150 },
  { sel: '.hi', at: 500 },
  { sel: '.hero-copy h1', at: 700, text: true },
  { sel: '.hero-role', at: 1000, text: true },
  { sel: '.hero-lede', at: 1250, text: true },
  { sel: '.row-1', at: 1500 },
  { sel: '.hero-cta .btn-primary', at: 1550 },
  { sel: '.hero-cta .btn-ghost', at: 1700 },
  { sel: '.row-2', at: 1750 }, { sel: '.row-3', at: 2000 }, { sel: '.row-4', at: 2250 },
  { sel: '.row-5', at: 2500 }, { sel: '.row-6', at: 2750 },
  { sel: '.landing-scene', at: 3000, frame: '.princess' },
  { sel: '.blossom-branch', at: 3250 },
]
const END = 4100

/**
 * Loading screen: a crew of colored cursors drags a selection frame over each component of the
 * landing page and builds it, one by one, in about 4.5 seconds.
 */
export default function BuildIntro() {
  const [active, setActive] = useState(() => !played && window.innerWidth > 980 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const layer = useRef<HTMLDivElement>(null)
  const fill = useRef<HTMLSpanElement>(null)
  const label = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const root = layer.current
    if (!active || !root) return
    const timers: number[] = []
    const later = (fn: () => void, ms: number) => { timers.push(window.setTimeout(fn, ms)) }
    const touched: HTMLElement[] = []
    const find = (sel: string) => document.querySelector<HTMLElement>(sel)
    const hide = (el: HTMLElement) => { el.classList.add('pre-build'); touched.push(el) }
    const show = (el: HTMLElement) => {
      el.style.transition = 'opacity .45s ease, scale .45s cubic-bezier(.2,.8,.2,1)'
      el.classList.remove('pre-build')
      later(() => { el.style.transition = '' }, 600)
    }
    const rectOf = (task: Task, el: HTMLElement) => {
      if (task.text) { const range = document.createRange(); range.selectNodeContents(el); return range.getBoundingClientRect() }
      return (task.frame ? find(task.frame) ?? el : el).getBoundingClientRect()
    }

    const canvas = find('.petals-canvas')
    if (canvas) hide(canvas)
    const jobs = TASKS.map((task) => ({ task, el: find(task.sel) })).filter((job): job is { task: Task; el: HTMLElement } => !!job.el)
    jobs.forEach((job) => hide(job.el))

    const cursors = COLORS.map((color, i) => {
      const cursor = document.createElement('div')
      cursor.className = 'bc'
      cursor.style.color = color
      cursor.style.transform = `translate(${i % 2 ? window.innerWidth + 40 : -40}px, ${120 + i * 130}px)`
      cursor.innerHTML = ARROW
      root.appendChild(cursor)
      return cursor
    })
    const move = (cursor: HTMLElement, x: number, y: number, seconds: number) => {
      cursor.style.transitionDuration = `${seconds}s`
      cursor.style.transform = `translate(${x}px, ${y}px)`
    }

    let done = 0
    jobs.forEach(({ task, el }, index) => {
      const cursor = cursors[index % cursors.length]
      later(() => {
        const r = rectOf(task, el)
        const frame = document.createElement('div')
        frame.className = 'bf'
        frame.style.color = cursor.style.color
        frame.style.left = `${r.left}px`
        frame.style.top = `${r.top}px`
        frame.innerHTML = '<i class="tl"></i><i class="tr"></i><i class="br"></i><i class="bl"></i>'
        frame.dataset.dim = `${Math.round(r.width)} × ${Math.round(r.height)}`
        root.appendChild(frame)
        move(cursor, r.left, r.top, 0.35)
        later(() => {
          frame.style.width = `${r.width}px`
          frame.style.height = `${r.height}px`
          move(cursor, r.right, r.bottom, 0.45)
        }, 350)
        later(() => {
          show(el)
          frame.style.opacity = '0'
          cursor.querySelector('.rp')?.animate([{ transform: 'scale(.2)', opacity: 0.8 }, { transform: 'scale(1.7)', opacity: 0 }], { duration: 500, easing: 'ease-out' })
          done += 1
          const percent = Math.round((done / jobs.length) * 100)
          if (fill.current) fill.current.style.width = `${percent}%`
          if (label.current) label.current.textContent = `${percent}%`
        }, 800)
        later(() => frame.remove(), 1100)
      }, task.at)
    })

    later(() => {
      if (canvas) show(canvas)
      cursors.forEach((cursor, i) => {
        move(cursor, i % 2 ? window.innerWidth + 60 : -60, 80 + i * 150, 0.7)
        cursor.style.opacity = '0'
      })
    }, END)
    later(() => { played = true; setActive(false) }, END + 800)

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer))
      touched.forEach((el) => { el.classList.remove('pre-build'); el.style.transition = '' })
      root.querySelectorAll('.bc, .bf').forEach((node) => node.remove())
    }
  }, [active])

  if (!active) return null
  return <div className="build-layer" ref={layer} aria-hidden="true">
    <div className="build-progress"><span>Building portfolio</span><b className="bar"><span ref={fill} /></b><span ref={label}>0%</span></div>
  </div>
}
