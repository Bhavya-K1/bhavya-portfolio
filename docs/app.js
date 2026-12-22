'use strict'
const $ = selector => document.querySelector(selector)
const dialog = $('dialog')
const article = $('article')
function create(parent, tag, text, className) {
  const element = document.createElement(tag)
  if (text) element.textContent = text
  if (className) element.className = className
  parent.append(element)
  return element
}
const symbols = {
  heart: '<path d="M20.8 5.8a5.2 5.2 0 0 0-7.4 0L12 7.2l-1.4-1.4a5.2 5.2 0 0 0-7.4 7.4l8.8 8 8.8-8a5.2 5.2 0 0 0 0-7.4Z"/>',
  layers: '<path d="m12 3 10 5-10 5L2 8Z M2 12l10 5 10-5 M2 16l10 5 10-5"/>',
  bars: '<path d="M5 19v-5m7 5V5m7 14V9"/>',
  voice: '<path d="M3 13v-2m4 6V7m5 14V3m5 14V7m4 6v-2"/>',
  star: '<circle cx="12" cy="12" r="9"/><path d="m16.5 7.5-3 6-6 3 3-6Z"/>',
  cursor: '<path d="m4 3 15 8-7 1.5L9 19Z M13 13l7 7"/>'
}
function artwork(parent, key, icon = key) {
  const badge = create(parent, 'span', '', 'symbol ' + key)
  badge.setAttribute('aria-hidden','true')
  badge.innerHTML = '<svg class="icon" viewBox="0 0 24 24">' + symbols[icon] + '</svg>'
}
function miniature(parent, key) {
  const art = create(parent, 'span', '', 'mock ' + key)
  art.setAttribute('aria-hidden', 'true')
  if (key === 'voice') {
    artwork(art, key)
    create(art,'b','Sehat AI')
    create(art,'span','Listening…')
    const bars = create(art,'span','','bars')
    for (const n of [7,12,21,12,8,15,35,46,24,17,32,50,32,19,27,14,6,13,24,15,6]) {
      const bar=create(bars,'i')
      bar.style.height=n+'px'
    }
  } else if (key === 'star') {
    create(art,'span','FOR YOU  /  TODAY')
    create(art,'b','Daily Discovery')
    for (const [title,tag] of [['Product design meetup','Bengaluru'],['AI fellowship','Online']]){
      const line=create(art,'span','','listing')
      create(line,'strong',title)
      create(line,'span',tag+'   ↗')
    }
  } else {
    const top = create(art,'span','','tool-title')
    artwork(top,key)
    create(top,'b','Apply Assist')
    create(art,'span','Ready for your review')
    create(art,'span','✓   Full name','field')
    create(art,'span','✓   Email address','field')
    create(art,'span','Review answers   →','review')
  }
}

function arrow(parent) {
  parent.append($('.contact .icon').cloneNode(true))
}

document.title = profile.name + ' | Product Owner at Oracle Health'
document.querySelectorAll('[data-name]').forEach(node => node.textContent = profile.name)
$('[data-initial]').textContent = Array.from(profile.name.trim())[0] || 'B'
$('#intro').textContent = profile.intro
$('#seeking').textContent = profile.seeking || ''
$('#seeking').hidden = !profile.seeking
$('#location').textContent = profile.location
profile.about.forEach(text => create($('#bio'), 'p', text))
for (const education of profile.education) {
  const entry = create($('#credentials'), 'li')
  const meta = create(entry, 'div', '', 'job-meta')
  create(meta, 'span', education.institution, 'company')
  create(meta, 'span', education.period, 'period')
  create(entry, 'h4', education.qualification)
}
for (const item of profile.impact) {
  const stat = create($('.impact'), 'li')
  create(stat, 'strong', item.value)
  create(stat, 'span', item.label)
}
for (const job of profile.career) {
  const entry = create($(job.internship ? '#internships' : '#timeline'), 'li')
  const meta = create(entry, 'div', '', 'job-meta')
  create(meta, 'span', job.company, 'company')
  create(meta, 'span', job.period, 'period')
  create(entry, 'h3', job.role)
  create(entry, 'p', job.summary)
}
$('#early-career').hidden = !$('#internships').children.length

function theme(dark) {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  $('#theme use').setAttribute('href', dark ? '#sun' : '#moon')
  $('#theme').setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme')
}
theme(document.documentElement.dataset.theme === 'dark')
$('#theme').onclick = () => {
  theme(document.documentElement.dataset.theme !== 'dark')
  try { localStorage.setItem('bhavya-theme', document.documentElement.dataset.theme) } catch {}
}

function heading(title) {
  create(article, 'h2', title).id = 'dialog-title'
}
function show() {
  dialog.showModal()
  dialog.scrollTop = 0
  article.scrollTop = 0
}
$('#close').onclick = () => dialog.close()
dialog.onclick = event => {
  if (event.target === dialog) dialog.close()
}
document.querySelectorAll('.contact').forEach(button => button.onclick = () => {
  article.replaceChildren()
  heading('Let’s talk')
  create(article, 'p', 'Have a product role in mind or a question about a project? I’d love to hear from you.')
  create(article, 'a', profile.email).href = 'mailto:' + profile.email
  show()
})

function renderSkills(parent, skills, headingTag) {
  if (!skills?.length) return
  const section = create(parent, 'div', '', 'skills')
  create(section, headingTag, 'Key skills')
  const list = create(section, 'ul')
  list.setAttribute('aria-label', 'Key skills')
  const extra = skills.map(skill => create(list, 'li', skill)).slice(5)
  if (!extra.length) return

  const toggle = create(section, 'button', '', 'skill-toggle')
  toggle.type = 'button'
  function setExpanded(expanded) {
    for (const tag of extra) tag.hidden = !expanded
    toggle.textContent = expanded ? 'Show fewer skills' : 'Show all ' + skills.length + ' skills'
    toggle.setAttribute('aria-expanded', String(expanded))
  }
  setExpanded(false)
  toggle.onclick = () => setExpanded(extra[0].hidden)
}

for (const project of profile.companyProjects) {
  const entry = create($('#company-projects'), 'details')
  entry.open = Boolean(project.ownership)
  const row = create(entry, 'summary')
  create(row, 'strong', project.name)
  create(row, 'span', project.summary, 'purpose')
  create(row, 'span', project.period, 'period')
  const body = create(entry, 'div', '', 'project-body')
  create(body, 'p', project.detail)
  if (project.contributions?.length) {
    create(body, 'h4', project.ownership ? 'What I prioritised and why' : 'My contribution')
    const items = create(body, 'ul', '', 'contributions')
    for (const item of project.contributions) create(items, 'li', item)
  }
  if (project.leadership) {
    create(body, 'h4', 'How I led release planning')
    create(body, 'p', project.leadership)
  }
  if (project.measure) {
    create(body, 'h4', 'How I’d measure success')
    create(body, 'p', project.measure)
  }
  renderSkills(body, project.skills, 'h4')
}

function openProject(project, key) {
  article.replaceChildren()
  artwork(article, key)
  create(article, 'small', [project.stage, project.period].filter(Boolean).join(' · '))
  heading(project.name)
  create(article, 'p', project.problem)
  if (project.discovery) {
    create(article, 'h3', 'What I learned from interviews')
    create(article, 'p', project.discovery)
  }
  create(article, 'h3', project.question)
  const choices = create(article, 'div')
  const response = create(article, 'p')
  response.id = 'response'
  response.setAttribute('aria-live', 'polite')
  for (const [label, explanation] of project.options) {
    const choice = create(choices, 'button', label, 'choice')
    choice.setAttribute('aria-pressed', 'false')
    choice.onclick = () => {
      for (const button of choices.children) button.setAttribute('aria-pressed', String(button === choice))
      response.textContent = explanation
    }
  }
  create(article, 'h3', 'My approach')
  create(article, 'p', project.decision)
  for (const [title, text] of project.sections || []) {
    if (title) create(article, 'h3', title)
    if (text) create(article, 'p', text)
  }
  create(article, 'h3', 'What I’d measure')
  create(article, 'p', project.measure)
  renderSkills(article, project.skills, 'h3')
  show()
}

profile.projects.forEach(project => {
  const key = ['voice', 'star', 'cursor'].includes(project.art) ? project.art : 'star'
  const card = create($('#projects'), 'button', '', 'card')
  const visual = create(card, 'span', '', 'card-art ' + key)
  miniature(visual, key)
  arrow(visual)
  create(card, 'small', project.stage)
  create(card, 'strong', project.name)
  create(card, 'span', project.brief, 'brief')
  card.onclick = () => openProject(project, key)
})

profile.thinking.forEach((idea, i) => {
  const [tone, icon] = [['voice','heart'], ['star','layers'], ['cursor','bars']][i]
  const button = create($('#shortcuts'), 'button', '', 'shortcut')
  button.setAttribute('aria-haspopup','dialog')
  artwork(button, tone, icon)
  const label = create(button, 'span')
  create(label, 'strong', idea.title)
  create(label, 'small', idea.question)
  arrow(button)
  button.onclick = () => {
    article.replaceChildren()
    artwork(article, tone, icon)
    create(article, 'small', idea.title)
    heading(idea.question)
    create(article, 'p', idea.example)
    show()
  }
})

// Keep just the navigation in view. Track the reading position even when
// visitors scroll without using a section link.
const header = $('header')
const links = Array.from(document.querySelectorAll('nav a'))
const sections = links.map(link => $(link.hash))
let currentSection = -1
function syncNavigation() {
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
  const marker = Math.min(180, window.innerHeight * .3)
  let active = -1
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= marker || atEnd) active = i
  })
  header.classList.toggle('floating', window.scrollY > 24)
  if (currentSection === active) return
  currentSection = active
  links.forEach((link, i) => {
    if (active === i) link.setAttribute('aria-current','location')
    else link.removeAttribute('aria-current')
  })
}
window.addEventListener('scroll',syncNavigation,{passive:true})
window.addEventListener('resize',syncNavigation)
window.addEventListener('pageshow',syncNavigation)
syncNavigation()
