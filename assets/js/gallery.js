(() => {
  const dialog = document.querySelector('.lightbox')
  if (!dialog?.showModal) return
  const photos = [...document.querySelectorAll('.progress-grid a[href$=".webp"]')]
  const image = dialog.querySelector('img')
  const [close, previous, next] = dialog.querySelectorAll('button')
  let current = 0
  function show(index) {
    current = (index + photos.length) % photos.length
    const link = photos[current]
    image.src = link.href
    image.alt = link.querySelector('img').alt
    dialog.querySelector('output').value = (current + 1) + ' / ' + photos.length
  }
  photos.forEach((link, index) => {
    link.setAttribute('aria-haspopup', 'dialog')
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      show(index)
      dialog.showModal()
    })
  })
  close.onclick = () => dialog.close()
  previous.onclick = () => show(current - 1)
  next.onclick = () => show(current + 1)
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') previous.click()
    if (event.key === 'ArrowRight') next.click()
  })
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close()
  })
  let start
  image.addEventListener('touchstart', e => {
    start = e.touches.length === 1 ? e.touches[0] : null
  }, {passive:true})
  image.addEventListener('touchend', e => {
    if (!start || e.touches.length) return
    const end = e.changedTouches[0]
    const dx = end.clientX - start.clientX
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(end.clientY - start.clientY))
      show(current + (dx < 0 ? 1 : -1))
    start = null
  })
})()
