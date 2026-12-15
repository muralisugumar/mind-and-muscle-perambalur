// Keep the static files navigable when opened directly from disk.
if (location.protocol === 'file:') {
  document.querySelectorAll('a[href^="./"]').forEach(link => {
    link.href = 'index.html' + link.hash
  })
}
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const motion=matchMedia('(prefers-reduced-motion: no-preference)')
const menu=$('nav'), toggle=$('header button')
function showMenu(open){
  menu.classList.toggle('open',open)
  toggle.setAttribute('aria-expanded',open)
}
toggle.onclick=()=>showMenu(!menu.classList.contains('open'))
document.addEventListener('click',e=>{if(!toggle.contains(e.target))showMenu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){showMenu(false);toggle.focus()}})
const enquiry = $('#enquiry')
if(enquiry) enquiry.addEventListener('submit', event => {
  event.preventDefault()
  const message = [$('#topic').value, $('#note').value.trim()].filter(Boolean).join(' ')
  location.assign(enquiry.action + '?text=' + encodeURIComponent(message))
})
if($('#interest')){
const interest=$('#interest')
all('#programs details').forEach(d=>{
  const goal=d.querySelector('summary').textContent
  const opt=new Option(goal,'Hi Mind & Muscle! I’m interested in your program “'+goal+'”. Could you share the fees and timings?')
  interest.add(opt)
  d.addEventListener('toggle',()=>{
    if(!d.open)return
    $('#programs .textlink').onclick=()=>{interest.value=opt.value}
    if(motion.matches)d.querySelector('p').animate([{opacity:0,transform:'translateY(-8px)'},{opacity:1,transform:'none'}],300)
  })
})
$('#programs .textlink').onclick=()=>{interest.selectedIndex=2}
}
const ticker=$('.strip div')
if(ticker) for(let i=0;i<2;i++){const copy=ticker.cloneNode(true);copy.setAttribute('aria-hidden','true');ticker.after(copy)}
function fit(){
  const w=$('h1').clientWidth*(document.body.matches('.story') ? (innerWidth<=700?.85:.41) : (innerWidth<=700?.98:.56))
  all('h1 span').forEach(el=>el.style.transform='scaleX('+w/el.offsetWidth+')')
}
fit()
document.fonts.ready.then(fit)
addEventListener('resize',fit)
if(motion.matches){
  const reveal=(el,i)=>el.animate([{opacity:0,translate:'0 24px'},{opacity:1,translate:'0 0'}],{duration:650,delay:i*80,easing:'cubic-bezier(.2,.7,.2,1)',fill:'backwards'})
  all('.intro .label,h1 span,.intro p,.actions,.credit').forEach(reveal)
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries)if(entry.isIntersecting){
      Array.from(entry.target.children).forEach(reveal)
      observer.unobserve(entry.target)
    }
  },{threshold:.08})
  all('.split,.info,.perks,.training,.progress-grid,.journal,.article').forEach(el=>observer.observe(el))
  if($('.hero') && !navigator.connection?.saveData){
    const deferEffect = () => {
      if('requestIdleCallback' in window) requestIdleCallback(loadEmbers,{timeout:1800})
      else setTimeout(loadEmbers,350)
    }
    if(document.readyState === 'complete') deferEffect()
    else window.addEventListener('load',deferEffect,{once:true})
  }
}
function loadEmbers(){
  const script=document.createElement('script')
  script.src=new URL('three.min.js',$('script[src$="main.js"]').src).href
  script.onload=embers
  document.head.append(script)
}
// Sparse embers around the edge of the training portrait.
function embers(){
  const hero=$('.hero'), canvas=document.createElement('canvas')
  const context=canvas.getContext('webgl2',{alpha:true,antialias:true})
  if(!context)return
  const renderer=new THREE.WebGLRenderer({canvas,context,alpha:true})
  const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(50,1,.1,30)
  camera.position.z=6
  const geo=new THREE.BufferGeometry(), coords=new Float32Array(3*65)
  for(let i=0;i<coords.length;i+=3){
    coords[i]=Math.random()*2-.55
    coords[i+1]=Math.random()*7-3.5
    coords[i+2]=Math.random()*3-2
  }
  geo.setAttribute('position',new THREE.BufferAttribute(coords,3))
  const dust=new THREE.Points(geo,new THREE.PointsMaterial({color:0xff6822,size:.037,transparent:true,opacity:.72}))
  scene.add(dust)
  hero.append(canvas)
  function size(){
    renderer.setSize(hero.clientWidth,hero.clientHeight)
    camera.aspect=hero.clientWidth/hero.clientHeight
    camera.updateProjectionMatrix()
    dust.position.x=innerWidth<=700?-.9:.55
  }
  size()
  new ResizeObserver(size).observe(hero)
  let pointer=0,last=0,visible=false
  hero.onpointermove=e=>pointer=e.clientX/innerWidth-.5
  function draw(t){
    if(!visible||!motion.matches||document.hidden)return
    frame=requestAnimationFrame(draw)
    if(t-last<33)return
    last=t
    dust.rotation.y+=(pointer*.5-dust.rotation.y)*.05
    for(let i=1;i<coords.length;i+=3)coords[i]=coords[i]>3.5?-3.5:coords[i]+.004+i*.00002
    geo.attributes.position.needsUpdate=true
    renderer.render(scene,camera)
  }
  let frame
  function start(){
    cancelAnimationFrame(frame)
    if(visible&&motion.matches&&!document.hidden)frame=requestAnimationFrame(draw)
    canvas.hidden=!motion.matches
  }
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;start()}).observe(hero)
  document.addEventListener('visibilitychange',start)
  motion.addEventListener('change',start)
}
