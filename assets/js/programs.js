const filters = document.querySelector('.filters')
const programs = [...document.querySelectorAll('.catalog article')]
filters.hidden = false
filters.addEventListener('click', event => {
  const selected = event.target.closest('button')
  if (!selected) return
  const goal = selected.dataset.filter
  for (const button of filters.children) button.setAttribute('aria-pressed', button === selected)
  let count = 0
  for (const card of programs) {
    card.hidden = goal !== 'all' && !card.dataset.goals.split(' ').includes(goal)
    if (card.hidden) continue
    if (matchMedia('(prefers-reduced-motion: no-preference)').matches) {
      card.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],
        {duration:300,delay:Math.min(count,5)*45,fill:'backwards'})
    }
    count++
  }
  document.querySelector('.result-count').textContent = count + (count === 1 ? ' program' : ' programs')
})
