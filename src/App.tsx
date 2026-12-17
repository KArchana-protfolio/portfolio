import { useEffect, useState, type FormEvent, type MouseEvent } from 'react'
import { portfolio, sections, type PortfolioSection } from './data/portfolio'
import { createResumePdf } from './data/createResumePdf'
import Landing from './Landing'
import Petals from './components/Petals'
import Mountains from './components/Mountains'
import branchImage from './assets/landing/branch.jpg'

const getRoute = () => window.location.hash.slice(1)

function App() {
  const [route, setRoute] = useState(getRoute)
  const [message, setMessage] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const sync = () => setRoute(getRoute())
    window.addEventListener('popstate', sync)
    window.addEventListener('hashchange', sync)
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener('hashchange', sync)
    }
  }, [])

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('[data-reveal]')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }

    const revealVisible = () => {
      const viewportHeight = window.innerHeight
      elements.forEach((element) => {
        const bounds = element.getBoundingClientRect()
        if (bounds.top < viewportHeight - 24 && bounds.bottom > 0) {
          element.classList.add('is-visible')
        }
      })
    }

    let observerRevealedAny = false
    let scrollFrame = 0
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          observerRevealedAny = true
          entry.target.classList.add('is-visible')
          currentObserver.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' })

    const handleScroll = () => {
      if (scrollFrame) return
      scrollFrame = window.requestAnimationFrame(() => {
        scrollFrame = 0
        revealVisible()
      })
    }

    elements.forEach((element) => {
      const bounds = element.getBoundingClientRect()
      if (bounds.top < window.innerHeight - 24 && bounds.bottom > 0) {
        element.classList.add('is-visible')
      } else {
        element.classList.add('reveal-pending')
        observer.observe(element)
      }
    })
    revealVisible()
    const fallbackTimer = window.setTimeout(() => {
      if (!observerRevealedAny) {
        elements.forEach((element) => {
          element.classList.remove('reveal-pending')
          element.classList.add('is-visible')
        })
      }
    }, 1200)
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', revealVisible)
    return () => {
      window.clearTimeout(fallbackTimer)
      if (scrollFrame) window.cancelAnimationFrame(scrollFrame)
      observer.disconnect()
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', revealVisible)
    }
  }, [route])

  const navigate = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault()
    window.history.pushState(null, '', id ? `#${id}` : window.location.pathname)
    setRoute(id)
    setMessage('')
    setMobileMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const downloadResume = () => {
    const fileUrl = URL.createObjectURL(createResumePdf())
    const downloadLink = document.createElement('a')
    downloadLink.href = fileUrl
    downloadLink.download = 'K-Archana-Resume.pdf'
    document.body.append(downloadLink)
    downloadLink.click()
    downloadLink.remove()
    window.setTimeout(() => URL.revokeObjectURL(fileUrl), 1000)
  }

  const submitContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!portfolio.email) {
      setMessage('Add a destination email in src/data/portfolio.ts to enable message delivery.')
      return
    }
    const values = new FormData(event.currentTarget)
    const subject = encodeURIComponent(String(values.get('subject')))
    const body = encodeURIComponent(`${values.get('message')}\n\nFrom: ${values.get('name')} (${values.get('replyTo')})`)
    window.location.href = `mailto:${portfolio.email}?subject=${subject}&body=${body}`
    setMessage('Your email app should open with this message prepared. Review and send it there to complete delivery.')
  }

  const activeSection = sections.find((section) => section.id === route)
  const navItems = [
    { title: 'Home', id: '' },
    { title: 'About', id: 'about' },
    { title: 'Projects', id: 'projects' },
    { title: 'Skills', id: 'skills' },
    { title: 'Experience', id: 'journey' },
    { title: 'Résumé', id: 'resume' },
    { title: 'Contact', id: 'castle' },
  ]

  const isLanding = !activeSection && route !== 'resume'

  return (
    <div className={`site-shell${isLanding ? ' is-landing' : ''}`}>
      <img className="blossom-branch" src={branchImage} alt="" aria-hidden="true" />
      {!isLanding && <Mountains className="page-mountains" />}
      <Petals count={isLanding ? 76 : 42} />
      <header className="site-header wrap">
        <a className="brand" href="#" onClick={(event) => navigate(event, '')} aria-label="K. Archana, UI/UX Designer and Frontend Developer home"><strong>K. Archana</strong><b aria-hidden="true">✦</b><span className="brand-role">UI/UX Designer &amp; Frontend Developer</span></a>
        <button className="nav-toggle" type="button" aria-controls="main-navigation" aria-expanded={mobileMenuOpen} onClick={() => setMobileMenuOpen((open) => !open)}>{mobileMenuOpen ? 'Close' : 'Menu'}</button>
        <nav id="main-navigation" className={`main-nav${mobileMenuOpen ? ' is-open' : ''}`} aria-label="Main navigation">{navItems.map((item) => {
          const isActive = item.id ? route === item.id : !route || route === 'home'
          return <a key={item.title} className={isActive ? 'is-active' : ''} href={item.id ? `#${item.id}` : '#'} onClick={(event) => navigate(event, item.id)} aria-current={isActive ? 'page' : undefined}>{item.title}</a>
        })}</nav>
      </header>

      {activeSection ? <SectionPage key={activeSection.id} section={activeSection} navigate={navigate} submitContact={submitContact} message={message} /> : route === 'resume' ? (
        <ResumePage navigate={navigate} downloadResume={downloadResume} />
      ) : (
        <Landing navigate={navigate} />
      )}
    </div>
  )
}

function SectionPage({ section, navigate, submitContact, message }: { section: PortfolioSection; navigate: (event: MouseEvent<HTMLAnchorElement>, id: string) => void; submitContact: (event: FormEvent<HTMLFormElement>) => void; message: string }) {
  const sectionIndex = sections.findIndex((item) => item.id === section.id)
  const previousSection = sections[sectionIndex - 1]
  const nextSection = sections[sectionIndex + 1]

  return <main className="section-page wrap">
    <div className="section-topline" data-reveal><a className="back-link" href="#" onClick={(event) => navigate(event, '')}>← Portfolio</a><span>{section.number} / 06</span></div>
    <div className="section-hero" data-reveal><div className="section-art"><img src={section.asset} alt="" aria-hidden="true" /></div><div className="section-heading"><p className="eyebrow"><i /> {section.kicker}</p><h1>{section.pageTitle}</h1><p>{section.lede}</p></div></div>
    <section className={`section-content${section.id === 'skills' ? ' skills-section-content' : ''}`} data-reveal aria-label={`${section.title} details`}>
      {section.id === 'home' && <div className="profile-content"><div className="home-note"><div><p className="content-kicker">PROFILE</p><h2>{portfolio.name}</h2><p className="profile-title">{portfolio.title}</p><p>{portfolio.introduction}</p><p className="profile-location">{portfolio.location}</p></div></div></div>}
      {section.id === 'about' && <About />}
      {section.id === 'projects' && <Projects />}
      {section.id === 'skills' && <Skills />}
      {section.id === 'journey' && <Journey />}
      {section.id === 'castle' && <Contact submitContact={submitContact} message={message} />}
    </section>
    <footer className="section-footer" data-reveal><nav className="section-pagination" aria-label="Section navigation">
      {previousSection ? <a className="back-link" href={`#${previousSection.id}`} onClick={(event) => navigate(event, previousSection.id)}>← Previous: {previousSection.shortTitle}</a> : <a className="back-link" href="#" onClick={(event) => navigate(event, '')}>← World map</a>}
      {nextSection ? <a className="back-link" href={`#${nextSection.id}`} onClick={(event) => navigate(event, nextSection.id)}>Next: {nextSection.shortTitle} →</a> : <a className="back-link" href="#" onClick={(event) => navigate(event, '')}>World map →</a>}
    </nav><span>{portfolio.name || 'Your name here'} · {section.title}</span></footer>
  </main>
}

function ResumePage({ navigate, downloadResume }: { navigate: (event: MouseEvent<HTMLAnchorElement>, id: string) => void; downloadResume: () => void }) {
  return <main className="section-page resume-page wrap">
    <div className="section-topline"><a className="back-link" href="#" onClick={(event) => navigate(event, '')}>← Portfolio</a><button className="resume-download" type="button" onClick={downloadResume}>Download Résumé (PDF) ↓</button></div>
    <header className="resume-heading" data-reveal><p className="eyebrow">CURRICULUM VITAE</p><h1>{portfolio.name}</h1><p>{portfolio.title}</p><div className="resume-contact"><a href={`mailto:${portfolio.email}`}>{portfolio.email}</a><a href={`tel:${portfolio.phone.replaceAll(' ', '')}`}>{portfolio.phone}</a><span>{portfolio.location}</span></div></header>
    <section className="resume-section" data-reveal aria-labelledby="resume-summary"><h2 id="resume-summary">Professional Summary</h2><p>{portfolio.introduction}</p></section>
    <section className="resume-section" data-reveal aria-labelledby="resume-experience"><h2 id="resume-experience">Experience</h2>{portfolio.experience.map((item) => <article className="resume-entry" key={`${item.period}-${item.title}`}><div className="resume-entry-head"><div><h3>{item.title}</h3><p>{item.organization} · {item.location}</p></div><span>{item.period}</span></div><ul>{item.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}</ul></article>)}</section>
    <section className="resume-section" data-reveal aria-labelledby="resume-education"><h2 id="resume-education">Education</h2>{portfolio.education.map((item) => <article className="resume-entry resume-education-entry" key={`${item.period}-${item.title}`}><div className="resume-entry-head"><div><h3>{item.title}</h3><p>{item.organization} · {item.location}</p></div><span>{item.period}</span></div>{item.status && <p className="resume-status">{item.status}</p>}</article>)}</section>
    <section className="resume-section" data-reveal aria-labelledby="resume-skills"><h2 id="resume-skills">Skills</h2><div className="resume-skill-list">{portfolio.skills.map((group) => <p key={group.category}><strong>{group.category}</strong><span>{group.items.join(' · ')}</span></p>)}</div></section>
    <section className="resume-section" data-reveal aria-labelledby="resume-projects"><h2 id="resume-projects">Selected Projects</h2><div className="resume-project-list">{portfolio.projects.map((project) => <article key={project.title}><h3>{project.title}</h3><p className="resume-project-category">{project.category}</p><p>{project.description}</p></article>)}</div></section>
    <footer className="section-footer"><a className="back-link" href="#" onClick={(event) => navigate(event, '')}>← Back to portfolio</a><button className="resume-download" type="button" onClick={downloadResume}>Download Résumé (PDF) ↓</button></footer>
  </main>
}

function Projects() {
  return <div className="projects-content"><div className="content-heading" data-reveal><div><p className="content-kicker">SELECTED WORK</p><h2>Three thoughtful concepts.</h2></div><span>03 CASE STUDIES</span></div><div className="project-list">{portfolio.projects.map((project, index) => <article className="project-row" data-reveal data-reveal-index={index} key={project.title}><div className="project-preview">{project.image.src ? <img src={project.image.src} alt={project.image.alt} loading="lazy" /> : <div className="project-image-placeholder"><span>{project.number} / PROJECT PREVIEW</span><strong>{project.image.placeholder}</strong></div>}</div><div className="project-details"><p className="content-kicker">{project.category}</p><h3>{project.title}</h3><p className="project-summary">{project.description}</p><p className="project-role">{project.role}</p><ul className="contribution-list">{project.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}</ul><div className="tag-list">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div><div className="project-links">{project.github && <a href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a>}{project.prototype && <a href={project.prototype} target="_blank" rel="noreferrer">Prototype ↗</a>}{project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live site ↗</a>}</div></div></article>)}</div></div>
}

function About() {
  const paragraphs = portfolio.about.split('\n\n')
  return <div className="about-content"><div className="about-lead" data-reveal><div><p className="content-kicker">A LITTLE ABOUT ME</p><h2>Designing with people in mind. Building with care.</h2></div><div className="about-copy">{paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></div><section className="philosophy" aria-labelledby="philosophy-title"><p className="content-kicker" data-reveal>HOW I WORK</p><h2 id="philosophy-title" data-reveal>My design philosophy</h2><div className="philosophy-grid">{portfolio.philosophy.map((item, index) => <article className="philosophy-item" data-reveal data-reveal-index={index} key={item.title}><span>0{index + 1}</span><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div></section><section className="highlights" data-reveal aria-labelledby="highlights-title"><div><p className="content-kicker">AREAS OF INTEREST</p><h2 id="highlights-title">What I care about</h2></div><ul>{portfolio.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul></section></div>
}

function Skills() {
  return <div className="skills-content"><p className="content-kicker" data-reveal>SKILLS</p><h2 data-reveal>Design and development tools</h2><div className="skill-groups">{portfolio.skills.map((group, index) => <section className="skill-group" data-reveal data-reveal-index={index} key={group.category}><span className="skill-index">0{index + 1}</span><h3>{group.category === 'Tools & Concepts' ? 'Tools & Others' : group.category}</h3><ul>{group.items.map((skill) => <li key={skill}>{skill}</li>)}</ul></section>)}</div></div>
}

function Journey() {
  return <div className="journey-content"><p className="content-kicker" data-reveal>A FEW MILESTONES</p><h2 data-reveal>Learning, building, growing.</h2><section className="journey-group" data-reveal aria-labelledby="experience-title"><h3 id="experience-title">Professional Experience</h3><ol className="timeline">{portfolio.experience.map((item, index) => <li className={item.current ? 'is-current' : ''} data-reveal data-reveal-index={index} key={`${item.period}-${item.title}`}><span>{item.period}</span><div><h4>{item.title}{item.current && <span className="current-badge">Current</span>}</h4><p className="timeline-meta">{item.organization} · {item.location}</p><ul>{item.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}</ul></div></li>)}</ol></section><section className="journey-group" data-reveal aria-labelledby="education-title"><h3 id="education-title">Education</h3><ol className="timeline education-timeline">{portfolio.education.map((item, index) => <li data-reveal data-reveal-index={index} key={`${item.period}-${item.title}`}><span>{item.period}</span><div><h4>{item.title}{item.status && <span className="current-badge">{item.status}</span>}</h4><p className="timeline-meta">{item.organization} · {item.location}</p></div></li>)}</ol></section></div>
}

function Contact({ submitContact, message }: { submitContact: (event: FormEvent<HTMLFormElement>) => void; message: string }) {
  return <div className="contact-layout"><div data-reveal><p className="content-kicker">CONTACT</p><h2>Get in touch</h2><p>Contact me about professional opportunities or collaboration.</p><div className="contact-links">{[portfolio.email, portfolio.phone, portfolio.linkedinName].map((item, index) => <span className="contact-link-item" data-reveal data-reveal-index={index} key={item}>{index === 0 ? <a href={`mailto:${item}`}>{item}</a> : index === 1 ? <a href={`tel:${portfolio.phone.replaceAll(' ', '')}`}>{item}</a> : <>LinkedIn · {item}<small>Profile URL not supplied</small></>}</span>)}</div><p className="mailto-note">Submitting the form opens a prepared email in your mail app.</p></div><form className="contact-form" data-reveal onSubmit={submitContact}><label>Your name<input name="name" autoComplete="name" required /></label><label>Your email<input name="replyTo" type="email" autoComplete="email" required /></label><label>Subject<input name="subject" required /></label><label>Your message<textarea name="message" rows={4} required /></label><button type="submit">Prepare email</button>{message && <p role="status">{message}</p>}</form></div>
}

export default App
