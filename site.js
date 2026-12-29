document.documentElement.classList.add('js')

// The thread follows the reader down the four stations.
const journey = document.querySelector('#journey')
const stations = [...document.querySelectorAll('.station')]
let ticking = false

function updateThread() {
  ticking = false
  const line = window.innerHeight * 0.62
  const rect = journey.getBoundingClientRect()
  const progress = Math.min(1, Math.max(0, (line - rect.top) / rect.height))
  journey.style.setProperty('--progress', progress.toFixed(4))
  stations.forEach(station => {
    station.classList.toggle('is-reached', station.getBoundingClientRect().top < line)
  })
}

function requestUpdate() {
  if (!ticking) {
    ticking = true
    requestAnimationFrame(updateThread)
  }
}

if (journey) {
  window.addEventListener('scroll', requestUpdate, { passive: true })
  window.addEventListener('resize', requestUpdate)
  updateThread()
}

// WhatsApp message composer.
const composer = document.querySelector('#composer')
const bubble = document.querySelector('#bubble')
const message = document.querySelector('#message')
const week = document.querySelector('#week')
const opening = 'היי בת-חן, אשמח לקבל פרטים.'

function composeMessage() {
  const lines = [...composer.querySelectorAll('.chip input:checked')].map(input => input.dataset.line)
  const weekNumber = Number(week.value)
  if (week.value && weekNumber >= 4 && weekNumber <= 42) {
    lines.push(`אני בשבוע ${weekNumber}.`)
  }
  const text = [opening, ...lines].join(' ')
  bubble.textContent = text
  message.value = text
}

if (composer) {
  composer.addEventListener('input', composeMessage)
  composer.addEventListener('submit', composeMessage)
  composeMessage()
}

// Week dial: the ring around the portrait fills to the visitor's week
// and suggests the service that fits that stage.
const dialRange = document.querySelector('#dial-range')
const ringProgress = document.querySelector('#ring-progress')
const ringKnob = document.querySelector('#ring-knob')
const dialStage = document.querySelector('#dial-stage')
const dialText = document.querySelector('#dial-text')
const heroFigure = document.querySelector('.hero-figure')
let autoChip = null

const stages = [
  { upTo: 13, name: 'תחילת הדרך', service: 'pregnancy', text: 'מתאים עכשיו: ליווי הריון. מקום לשאלות הראשונות ולמה שמעסיק אותך.' },
  { upTo: 27, name: 'אמצע ההריון', service: 'pregnancy', text: 'מתאים עכשיו: ליווי הריון, לקראת הבדיקות והביקורות של השלב הזה.' },
  { upTo: 36, name: 'מתקרבים', service: 'prep', text: 'מתאים עכשיו: הכנה לקראת הלידה, לך ולמי שילווה אותך.' },
  { upTo: 40, name: 'ממש לפני', service: 'solo', text: 'עוד אפשר: מפגש בודד של הכנה לקראת הלידה.' },
  { upTo: 41, name: 'אחרי הלידה', service: 'after', text: 'מתאים עכשיו: ליווי אחרי הלידה, ועיבוד לידה כשתרצי.' }
]

function updateDial() {
  const value = Number(dialRange.value)
  const after = value > 40
  const stage = stages.find(item => value <= item.upTo)
  const fraction = after ? 1 : value / 40
  const angle = fraction * Math.PI * 2

  heroFigure.classList.add('is-active')
  heroFigure.classList.toggle('is-after', after)
  ringProgress.style.strokeDashoffset = String(1 - fraction)
  ringKnob.setAttribute('cx', (200 + 192 * Math.sin(angle)).toFixed(1))
  ringKnob.setAttribute('cy', (200 - 192 * Math.cos(angle)).toFixed(1))

  const label = after ? stage.name : `שבוע ${value}, ${stage.name}`
  dialRange.setAttribute('aria-valuetext', after ? stage.name : `שבוע ${value}`)
  dialStage.textContent = label
  dialText.textContent = `${stage.text} הבחירה נשמרה לטופס התיאום שבסוף העמוד.`

  // Carry the choice into the WhatsApp composer at the end of the page.
  if (composer) {
    week.value = after ? '' : String(value)
    const chip = composer.querySelector(`[data-service="${stage.service}"]`)
    if (autoChip && autoChip !== chip) autoChip.checked = false
    if (chip) chip.checked = true
    autoChip = chip
    composeMessage()
  }
}

if (dialRange && ringProgress) {
  dialRange.addEventListener('input', updateDial)
}
