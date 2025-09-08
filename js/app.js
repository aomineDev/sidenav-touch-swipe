const button = document.getElementById('toggle-sidenav')
const overlay = document.getElementById('overlay')
const sidenav = document.getElementById('sidenav')

button.addEventListener('click', () => {
  sidenav.classList.add('open')
  sidenav.classList.add('transition')
  overlay.classList.add('transition')
  overlay.classList.add('active')
  currentSidebar = 0
})
overlay.addEventListener('click', () => {
  sidenav.classList.remove('open')
  overlay.classList.remove('active')
  currentSidebar = -250
})

let startX = 0
let currentX = 0
let currentSidebar = -250
let isDragging = false

document.addEventListener('touchstart', e => {
  startX = e.touches[0].clientX

  isDragging = startX < 30 || sidenav.classList.contains('open')
})

document.addEventListener('touchmove', e => {
  if (!isDragging) return

  currentX = e.touches[0].clientX
  let deltaX = currentX - startX
  overlay.classList.remove('transition')
  sidenav.classList.remove('transition')

  if (sidenav.classList.contains('open')) {
    deltaX = Math.max(-250, Math.min(0, deltaX))
    currentSidebar = deltaX

    sidenav.style.transform = `translateX(${deltaX}px)`
    overlay.style.opacity = 1 + (deltaX / 250)
  } else {
    deltaX = Math.min(250, Math.max(0, deltaX))
    currentSidebar = deltaX - 250

    sidenav.style.transform = `translateX(${currentSidebar}px)`
    overlay.style.visibility = 'visible'
    overlay.style.opacity = deltaX / 250
  }
})

document.addEventListener('touchend', e => {
  if (!isDragging) return
  isDragging = false

  sidenav.classList.add('transition')
  overlay.classList.add('transition')

  console.log("currentSidebar " + currentSidebar)
  if (currentSidebar > -125) {
    overlay.classList.add('active')
    sidenav.classList.add('open')
    currentSidebar = 0
  } else {
    overlay.classList.remove('active')
    sidenav.classList.remove('open')
    currentSidebar = -250
  }

  sidenav.style.transform = ''
  overlay.style.opacity = ''
  overlay.style.visibility = ''
})