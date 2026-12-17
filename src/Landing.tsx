import { useEffect, useRef, type MouseEvent } from 'react'
import { portfolio, sections } from './data/portfolio'
import Mountains from './components/Mountains'
import princessScene from './assets/landing/princess-scene.jpg'

type Navigate = (event: MouseEvent<HTMLAnchorElement>, id: string) => void
type LandingProps = { navigate: Navigate; assetUrl?: (path: string) => string }

export default function Landing({ navigate, assetUrl = (path) => path }: LandingProps) {
  const mapRef = useRef<HTMLElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const [first, ...rest] = portfolio.name.split(' ')

  useEffect(() => {
    const map = mapRef.current
    const path = pathRef.current
    if (!map || !path) return
    const draw = () => {
      const svg = path.ownerSVGElement
      if (!svg || window.innerWidth <= 980) return
      const box = map.getBoundingClientRect()
      const points = Array.from(map.querySelectorAll<HTMLImageElement>('.map-row img')).map((img) => {
        const r = img.getBoundingClientRect()
        return [r.left - box.left + r.width / 2, r.top - box.top + r.height * 0.55]
      })
      svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`)
      path.setAttribute('d', points.map(([x, y], i) => {
        if (i === 0) return `M${x},${y}`
        const [px, py] = points[i - 1]
        const mid = (py + y) / 2
        return `C${px},${mid} ${x},${mid} ${x},${y}`
      }).join(' '))
    }
    draw()
    const observer = new ResizeObserver(draw)
    observer.observe(map)
    window.addEventListener('load', draw)
    document.fonts?.ready.then(draw)
    return () => { observer.disconnect(); window.removeEventListener('load', draw) }
  }, [])

  return <main className="landing">
    <div className="landing-scene" aria-hidden="true">
      <Mountains />
      <div className="princess">
        <img src={princessScene} alt="" />
        <span className="glow" /><span className="lantern-glow" />
        <span className="sparkle" style={{ left: '31%', top: '34%' }}>✦</span>
        <span className="sparkle gold" style={{ left: '12%', top: '46%' }}>✦</span>
        <span className="sparkle blue" style={{ left: '24%', top: '28%' }}>✦</span>
        <span className="sparkle" style={{ left: '44%', top: '58%' }}>✦</span>
        <div className="bubble">Welcome! Take a look around.</div>
      </div>
    </div>
    <div className="wrap landing-grid">
      <section className="hero-copy" aria-labelledby="page-title">
        <span className="hi">Hi, I’m</span>
        <h1 id="page-title"><span className="k">{first}</span> <span>{rest.join(' ')}</span><em aria-hidden="true"></em></h1>
        <p className="hero-role">{portfolio.title}</p>
        <p className="hero-lede">I design user-centered experiences and build them myself as responsive web apps, so what you approve in Figma is what ships.</p>
        <div className="hero-cta">
          <a className="btn btn-primary" href="#projects" onClick={(event) => navigate(event, 'projects')}>Explore my work <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
          <a className="btn btn-ghost" href="#resume" onClick={(event) => navigate(event, 'resume')}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h6" /></svg>View résumé</a>
        </div>
      </section>
      <nav className="landing-map" ref={mapRef} aria-label="Portfolio sections">
        <svg className="map-path" aria-hidden="true"><path ref={pathRef} /></svg>
        {sections.map((section, index) => <a key={section.id} className={`map-row row-${index + 1}`} href={`#${section.id}`} onClick={(event) => navigate(event, section.id)} aria-label={`${section.number}: ${section.title}. ${section.description}`}>
          <img src={assetUrl(section.asset)} alt="" />
          <span className="map-card"><span className="num">{section.number}</span><span><strong>{section.title}</strong><small>{section.description}</small></span></span>
        </a>)}
      </nav>
    </div>
    <footer className="wrap landing-footer"><span>© {new Date().getFullYear()} {portfolio.name}</span></footer>
  </main>
}
