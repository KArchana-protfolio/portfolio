import { StrictMode, type MouseEvent } from 'react'
import { createRoot } from 'react-dom/client'
import '../theme.css'
import Landing from '../Landing'
import Petals from '../components/Petals'
import branchImage from '../assets/landing/branch.jpg'

// Island SVGs are inlined as data URIs so the page works as one file.
const islands = import.meta.glob('../../public/assets/islands/*.svg', { eager: true, query: '?inline', import: 'default' }) as Record<string, string>
const assetUrl = (path: string) => islands[`../../public${path}`] ?? path
const stay = (event: MouseEvent<HTMLAnchorElement>) => event.preventDefault()
const nav = ['Home', 'About', 'Projects', 'Skills', 'Experience', 'Résumé', 'Contact']

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <div className="site-shell is-landing">
      <img className="blossom-branch" src={branchImage} alt="" aria-hidden="true" />
      <Petals count={60} />
      <header className="site-header wrap">
        <a className="brand" href="#" onClick={stay}><strong>K. Archana</strong><b aria-hidden="true">✦</b><span className="brand-role">UI/UX Designer &amp; Frontend Developer</span></a>
        <nav className="main-nav" aria-label="Main navigation">{nav.map((title) => <a key={title} className={title === 'Home' ? 'is-active' : ''} href="#" onClick={stay}>{title}</a>)}</nav>
      </header>
      <Landing navigate={(event) => stay(event)} assetUrl={assetUrl} />
    </div>
  </StrictMode>,
)
