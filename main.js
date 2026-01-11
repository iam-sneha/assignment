document.addEventListener('DOMContentLoaded', () => {
  // Hamburger menu toggle
  const hamburger = document.querySelector('.hamburger')
  const menu = document.getElementById('menu')

  if (hamburger && menu) {
    hamburger.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('open')
      hamburger.setAttribute('aria-expanded', String(isOpen))
    })
  }

  // Optional: close dropdown on outside click
  document.addEventListener('click', (e) => {
    const dropdown = document.querySelector('.dropdown')
    if (
      dropdown &&
      !dropdown.contains(e.target) &&
      !e.target.closest('.has-dropdown')
    ) {
      dropdown.style.display = 'none'
    }
  })
})

document.addEventListener('DOMContentLoaded', () => {
  /* =========================
     Hamburger menu
  ========================= */
  const hamburger = document.querySelector('.hamburger')
  const menu = document.getElementById('menu')
  if (hamburger && menu) {
    hamburger.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('open')
      hamburger.setAttribute('aria-expanded', String(isOpen))
    })
  }

  /* =========================
     Gallery (arrows, dots, thumbnails)
  ========================= */
  // const images = [
  //   { src: 'assets/gallery/purple-1.jpg', alt: 'Original bottle' },
  //   { src: 'assets/gallery/pink-1.jpg', alt: 'Lily bottle' },
  //   { src: 'assets/gallery/orange-1.jpg', alt: 'Rose bottle' },
  // ]
  const images = [
    { src: 'assets/gallery/purple.svg', alt: 'Original bottle' },
    { src: 'assets/gallery/blueorange.svg', alt: 'Original bottle' },
    { src: 'assets/gallery/orange.svg', alt: 'Original bottle' },
    { src: 'assets/gallery/orangebottle.svg', alt: 'Lily bottle' },
    { src: 'assets/gallery/red.svg', alt: 'Rose bottle' },
  ]

  let currentIndex = 0
  const mainImg = document.getElementById('gallery-main-image')
  const prevBtn = document.querySelector('.gallery-arrow.prev')
  const nextBtn = document.querySelector('.gallery-arrow.next')
  const thumbBtns = document.querySelectorAll('.thumb')
  const dotBtns = document.querySelectorAll('.dot')

  function renderImage(index) {
    currentIndex = (index + images.length) % images.length
    const item = images[currentIndex]
    mainImg.src = item.src
    mainImg.alt = item.alt
    thumbBtns.forEach((b) =>
      b.classList.toggle('active', Number(b.dataset.index) === currentIndex)
    )
    dotBtns.forEach((d) =>
      d.classList.toggle('active', Number(d.dataset.index) === currentIndex)
    )
  }

  prevBtn.addEventListener('click', () => renderImage(currentIndex - 1))
  nextBtn.addEventListener('click', () => renderImage(currentIndex + 1))
  thumbBtns.forEach((b) =>
    b.addEventListener('click', () => renderImage(Number(b.dataset.index)))
  )
  dotBtns.forEach((d) =>
    d.addEventListener('click', () => renderImage(Number(d.dataset.index)))
  )
  renderImage(0)

  /* =========================
     Radio groups -> dynamic Add to Cart link
     (3 fragrances × 3 purchase types = 9 variations)
  ========================= */
  const form = document.getElementById('purchase-form')
  const addToCart = document.getElementById('add-to-cart')

  function updateCartLink() {
    const fragrance = form.querySelector(
      'input[name="fragrance"]:checked'
    )?.value
    const purchase = form.querySelector('input[name="purchase"]:checked')?.value
    const path = `/add?fragrance=${encodeURIComponent(
      fragrance
    )}&purchase=${encodeURIComponent(purchase)}`
    addToCart.href = `${addToCart.dataset.base}${path}`
  }

  function togglePanels() {
    const purchase = form.querySelector('input[name="purchase"]:checked')?.value
    const panels = {
      'one-time': document.getElementById('panel-one-time'),
      monthly: document.getElementById('panel-monthly'),
      double: document.getElementById('panel-double'),
    }
    Object.values(panels).forEach((p) => {
      p.classList.remove('active')
      p.setAttribute('aria-hidden', 'true')
    })
    const active = panels[purchase]
    if (active) {
      active.classList.add('active')
      active.setAttribute('aria-hidden', 'false')
    }
  }

  if (form && addToCart) {
    form.addEventListener('change', () => {
      updateCartLink()
      togglePanels()
    })
    updateCartLink()
    togglePanels()
  }

  /* =========================
     Accordion: Our collection
  ========================= */
  const accButtons = document.querySelectorAll('.accordion-item')
  accButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const index = btn.dataset.acc
      // collapse others
      accButtons.forEach((b) => {
        const panel = b.nextElementSibling
        const isActive = b === btn && !b.classList.contains('active')
        b.classList.toggle('active', b === btn ? isActive : false)
        b.setAttribute('aria-expanded', String(b.classList.contains('active')))
        if (panel && panel.classList.contains('accordion-panel')) {
          const open = b.classList.contains('active') && b === btn
          panel.setAttribute('aria-hidden', String(!open))
          // icon
          const icon = b.querySelector('.acc-icon')
          if (icon) icon.textContent = open ? '–' : '+'
        }
      })
      // if none active, open the clicked one
      if (!btn.classList.contains('active')) {
        btn.classList.add('active')
        btn.setAttribute('aria-expanded', 'true')
        const panel = btn.nextElementSibling
        if (panel) panel.setAttribute('aria-hidden', 'false')
        const icon = btn.querySelector('.acc-icon')
        if (icon) icon.textContent = '–'
      }
    })
  })

  /* =========================
     Count-up stats on intersection
  ========================= */
  const statEls = document.querySelectorAll('.stat-number')
  let statsStarted = false

  function animateCount(el, target) {
    const duration = 1200 // ms
    const start = performance.now()
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1)
      const value = Math.floor(progress * target)
      el.textContent = `${value}%`
      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }

  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !statsStarted) {
          statsStarted = true
          statEls.forEach((el) => {
            const target = Number(el.dataset.target)
            animateCount(el, target)
          })
          statsObserver.disconnect()
        }
      })
    },
    { threshold: 0.3 }
  )

  const statsSection = document.getElementById('stats')
  if (statsSection) statsObserver.observe(statsSection)

  /* =========================
     Progressive enhancements
  ========================= */
  // Optional: keyboard support for gallery dots
  dotBtns.forEach((d) => {
    d.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        renderImage(Number(d.dataset.index))
      }
    })
  })
})
