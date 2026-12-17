import { portfolio } from './portfolio'

type ResumeLine = {
  text: string
  kind: 'name' | 'role' | 'contact' | 'section' | 'subhead' | 'meta' | 'body' | 'bullet' | 'space'
}

function printableText(value: string) {
  return value
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u00b7/g, '|')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/[^\x20-\x7e]/g, '')
}

function escapePdfText(value: string) {
  return printableText(value).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)')
}

function wrapText(value: string, limit: number) {
  const words = printableText(value).split(/\s+/).filter(Boolean)
  const lines: string[] = []
  let current = ''

  words.forEach((word) => {
    const candidate = current ? `${current} ${word}` : word
    if (candidate.length > limit && current) {
      lines.push(current)
      current = word
    } else {
      current = candidate
    }
  })

  if (current) lines.push(current)
  return lines
}

export function createResumePdf() {
  const lines: ResumeLine[] = []
  const add = (text: string, kind: ResumeLine['kind'], limit = 98) => {
    wrapText(text, limit).forEach((line) => lines.push({ text: line, kind }))
  }
  const section = (title: string) => {
    lines.push({ text: '', kind: 'space' })
    add(title.toUpperCase(), 'section', 76)
  }

  add(portfolio.name, 'name', 48)
  add(portfolio.title, 'role', 74)
  add(`${portfolio.location} | ${portfolio.phone} | ${portfolio.email}`, 'contact', 100)
  section('Professional Summary')
  add(portfolio.introduction, 'body')
  section('Professional Experience')

  portfolio.experience.forEach((item) => {
    add(item.title, 'subhead')
    add(`${item.organization} | ${item.location} | ${item.period}`, 'meta')
    item.contributions.forEach((contribution) => add(`- ${contribution}`, 'bullet'))
    lines.push({ text: '', kind: 'space' })
  })

  section('Education')
  portfolio.education.forEach((item) => {
    add(item.title, 'subhead')
    add(`${item.organization} | ${item.location} | ${item.period}${item.status ? ` | ${item.status}` : ''}`, 'meta')
  })

  section('Skills')
  portfolio.skills.forEach((group) => {
    add(group.category, 'subhead')
    add(group.items.join(' | '), 'body')
  })

  section('Selected Projects')
  portfolio.projects.forEach((project) => {
    add(`${project.title} | ${project.category}`, 'subhead')
    add(project.description, 'body')
    add(`Role: ${project.role}`, 'meta')
    project.contributions.forEach((contribution) => add(`- ${contribution}`, 'bullet'))
    add(`Tools: ${project.technologies.join(', ')}`, 'meta')
    lines.push({ text: '', kind: 'space' })
  })

  const pages: string[][] = [[]]
  let verticalPosition = 792
  const lineStyles: Record<Exclude<ResumeLine['kind'], 'space'>, { font: string; size: number; leading: number; x: number; color: string }> = {
    name: { font: 'F2', size: 23, leading: 30, x: 48, color: '0.20 0.15 0.11' },
    role: { font: 'F2', size: 12, leading: 19, x: 48, color: '0.70 0.38 0.46' },
    contact: { font: 'F1', size: 9, leading: 17, x: 48, color: '0.35 0.31 0.27' },
    section: { font: 'F2', size: 11, leading: 22, x: 48, color: '0.35 0.43 0.34' },
    subhead: { font: 'F2', size: 9.5, leading: 14, x: 48, color: '0.20 0.15 0.11' },
    meta: { font: 'F1', size: 8.5, leading: 13, x: 48, color: '0.50 0.43 0.34' },
    body: { font: 'F1', size: 9, leading: 13, x: 48, color: '0.28 0.25 0.21' },
    bullet: { font: 'F1', size: 8.5, leading: 12, x: 58, color: '0.28 0.25 0.21' },
  }

  lines.forEach((line) => {
    if (line.kind === 'space') {
      verticalPosition -= 5
      return
    }

    const style = lineStyles[line.kind]
    if (verticalPosition - style.leading < 52) {
      pages.push([])
      verticalPosition = 792
    }

    if (line.kind === 'section') {
      pages[pages.length - 1].push(`0.66 0.60 0.39 RG 48 ${verticalPosition - 5} m 547 ${verticalPosition - 5} l S`)
    }

    pages[pages.length - 1].push(`BT /${style.font} ${style.size} Tf ${style.color} rg 1 0 0 1 ${style.x} ${verticalPosition - style.size} Tm (${escapePdfText(line.text)}) Tj ET`)
    verticalPosition -= style.leading
  })

  const pageCount = pages.length
  const pageObjects = pages.map((commands, pageIndex) => {
    const footer = `BT /F1 8 Tf 0.50 0.43 0.34 rg 1 0 0 1 470 28 Tm (K. Archana | ${pageIndex + 1} / ${pageCount}) Tj ET`
    return `${commands.join('\n')}\n${footer}`
  })

  const objects: string[] = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    `<< /Type /Pages /Kids [${pages.map((_, index) => `${5 + index * 2} 0 R`).join(' ')}] /Count ${pageCount} >>`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>',
  ]

  pageObjects.forEach((content) => {
    const contentObjectId = objects.length + 2
    objects.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentObjectId} 0 R >>`)
    objects.push(`<< /Length ${content.length} >>\nstream\n${content}\nendstream`)
  })

  let document = '%PDF-1.4\n'
  const offsets = [0]
  objects.forEach((object, index) => {
    offsets.push(document.length)
    document += `${index + 1} 0 obj\n${object}\nendobj\n`
  })

  const xrefOffset = document.length
  document += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`
  offsets.slice(1).forEach((offset) => { document += `${String(offset).padStart(10, '0')} 00000 n \n` })
  document += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`

  return new Blob([document], { type: 'application/pdf' })
}