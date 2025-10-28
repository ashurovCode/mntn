;(function () {
  const sections = Array.from(document.querySelectorAll('.content-section'))
  const scrolLinks = Array.from(document.querySelectorAll('.scrol-sections a'))
  const scrolProgress = document.querySelector('.scrol-progress')

  if (!sections.length || !scrolProgress) return

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const section = entry.target
        const idx = sections.indexOf(section)
        if (entry.isIntersecting) {
          section.classList.add('in-view')
          const pct = ((idx + 1) / sections.length) * 100
          scrolProgress.style.height = pct + '%'
          scrolLinks.forEach((a, i) => {
            a.classList.toggle('active', i === idx + 1)
          })
        } else {
          section.classList.remove('in-view')
        }
      })
    },
    {
      root: null,
      rootMargin: '0px 0px -25% 0px',
      threshold: 0.25,
    }
  )

  sections.forEach((s) => io.observe(s))

  scrolLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault()
      const txt = link.textContent.trim()
      if (txt === 'Start') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }
      const idx = parseInt(txt, 10) - 1
      if (!isNaN(idx) && sections[idx]) {
        sections[idx].scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    })
  })
})()
