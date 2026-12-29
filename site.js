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
