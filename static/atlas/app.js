(() => {
'use strict'
const page = document.currentScript.closest('#site-page')
if (!page?.isConnected) return
const $ = selector => page.querySelector(selector)
const t = (zh,en) => document.documentElement.lang === 'zh' ? zh : en
const trips = JSON.parse($('#data').textContent) || []
if (!trips.length) {
  $('#demo').hidden = false
  ;[
    ['里斯本','Lisbon','葡萄牙','Portugal',38.72,-9.14],
    ['罗马','Rome','意大利','Italy',41.9,12.5],
    ['开罗','Cairo','埃及','Egypt',30.04,31.24],
    ['迪拜','Dubai','阿联酋','United Arab Emirates',25.2,55.27],
    ['东京','Tokyo','日本','Japan',35.68,139.69]
  ].forEach(([a,b,c,d,lat,lng],i) => trips.push({
    city:t(a,b),country:t(c,d),lat,lng,date:'2025-0'+(i+1)+'-10'
  }))
}
trips.sort((a,b)=>a.date.localeCompare(b.date))
const cities = new Map()
const nations = new Set()
for(const p of trips){
  p.xy = [p.lng,p.lat]
  p.key = (p.country + '/' + p.city).toLowerCase()
  if (!cities.has(p.key)) cities.set(p.key,p)
  nations.add(p.country.toLowerCase())
}
const visited = new Set([...cities.values()].map(p =>
  Geo.countries.find(f => Geo.geoContains(f,p.xy)) ||
  Geo.countries.find(f => f.properties.name.toLowerCase() === p.country.toLowerCase())))
$('#stats').textContent = nations.size + t(' 个国家',' countries') + '  /  ' + cities.size + t(' 座城市',' cities')

const canvas = $('canvas'), ctx = canvas.getContext('2d')
const projection = Geo.geoOrthographic().precision(.5)
const path = Geo.geoPath(projection,ctx)
const grid = Geo.geoGraticule10()
const sphere = {type:'Sphere'}
const stars = Array.from({length:240},()=>[Math.random(),Math.random(),Math.random()])
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
let w,h,r,lon,lat,zoom=1,selected=0,animation,timer,photo,hits=[]
function paint(shape,fill,stroke,width=1){
  ctx.beginPath()
  path(shape)
  if(fill){ctx.fillStyle=fill;ctx.fill()}
  if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}
}
function circle(x,y,radius,color){
  ctx.beginPath()
  ctx.arc(x,y,radius,0,Math.PI*2)
  ctx.fillStyle=color
  ctx.fill()
}
function draw(progress=1){
  r = Math.min(w,h)*.425*zoom
  const x=w/2,y=h*.48
  projection.translate([x,y]).scale(r).rotate([-lon,-lat])
  ctx.clearRect(0,0,w,h)
  for(const [a,b,c] of stars) circle(w*a,h*b,c,'#cde8ff75')
  const ocean=ctx.createRadialGradient(x-r*.3,y-r*.4,0,x,y,r)
  ocean.addColorStop(0,'#1c5277')
  ocean.addColorStop(.85,'#0b2645')
  ocean.addColorStop(1,'#154466')
  ctx.shadowColor='#4aaeff99'
  ctx.shadowBlur=35
  paint(sphere,ocean)
  ctx.shadowBlur=0
  for(const f of Geo.countries) paint(f,visited.has(f)?'#57bcae':'#397194','#92d6ed83',.65)
  paint(grid,null,'#c1eaff27',.65)
  paint(sphere,null,'#96e2ffac',1.4)
  const route=trips.slice(0,selected+1).map(p=>p.xy)
  if(selected && progress<1) route[selected]=Geo.geoInterpolate(route[selected-1],route[selected])(progress)
  paint({type:'LineString',coordinates:trips.map(p=>p.xy)},null,'#fff4cc68',1)
  paint({type:'LineString',coordinates:route},null,'#ffda91',2.2)
  hits=[]
  for(const p of cities.values()){
    const active=p.key===trips[selected].key
    const point=active?trips[selected].xy:p.xy
    if(Geo.geoDistance([lon,lat],point)>Math.PI/2) continue
    const [a,b]=projection(point)
    hits.push({a,b,p})
    circle(a,b,active?14:7,'#ffc77155')
    circle(a,b,active?6:4,'#ffda91')
    circle(a,b,2,'#152338')
    if(active){
      ctx.font='bold 14px system-ui'
      ctx.textAlign='center'
      ctx.lineWidth=4
      ctx.strokeStyle='#08223e'
      ctx.strokeText(p.city,a,b-22)
      ctx.fillStyle='white'
      ctx.fillText(p.city,a,b-22)
    }
  }
}
function resize(){
  w=canvas.clientWidth; h=canvas.clientHeight
  const d=Math.min(devicePixelRatio,2)
  canvas.width=w*d; canvas.height=h*d
  ctx.setTransform(d,0,0,d,0,0)
  draw()
}
function focusTrip(p){
  cancelAnimationFrame(animation)
  const a=lon,b=lat,start=performance.now()
  const delta=((p.lng-a)%360+540)%360-180
  function frame(now){
    const k=reduced?1:Math.min(1,Math.max(0,(now-start)/950))
    const u=k*k*(3-2*k)
    lon=a+delta*u;lat=b+(p.lat-b)*u
    draw(u)
    if(k<1) animation=requestAnimationFrame(frame)
  }
  frame(start)
}
function stop(){
  clearInterval(timer)
  timer=null
  $('#play').textContent=t('▶ 回放','▶ Replay')
}
function select(i,animate=true){
  selected=i
  const p=trips[i]
  $('#country').textContent=p.country
  $('h2').textContent=p.city
  $('#dates').textContent=p.date.slice(0,10)+(p.end?'  —  '+p.end.slice(0,10):'')
  $('#story').textContent=p.title?p.title+' ↗':''
  if(p.url) $('#story').href=p.url
  $('#cover').hidden=!p.photos?.length
  if(p.photos?.length){
    const img=$('#cover img')
    img.onerror=()=>$('#cover').hidden=true
    img.src=p.photos[0]
    $('#cover span').textContent=t('查看相册 ','Photos ')+p.photos.length
  }
  $('#visits').replaceChildren()
  trips.forEach((q,j)=>{
    const button=$('#timeline').children[j]
    button.setAttribute('aria-current',i===j)
    if(q.key===p.key){
      const visit=document.createElement('button')
      visit.textContent=q.date.slice(0,10)
      visit.onclick=button.onclick
      visit.setAttribute('aria-current',i===j)
      $('#visits').append(visit)
    }
  })
  if($('#visits').children.length===1) $('#visits').replaceChildren()
  const bar=$('#timeline'), current=bar.children[i]
  bar.scrollLeft=current.offsetLeft-bar.offsetLeft-(bar.clientWidth-current.offsetWidth)/2
  if(animate) focusTrip(p)
  else {lon=p.lng;lat=p.lat;resize()}
}
trips.forEach((p,i)=>{
  const btn=document.createElement('button')
  btn.textContent=p.city
  const date=document.createElement('small')
  date.textContent=p.date.slice(0,10)
  btn.append(date)
  btn.onclick=()=>{stop();select(i)}
  $('#timeline').append(btn)
})
$('#play').onclick=()=>{
  if(timer) return stop()
  select(0)
  $('#play').textContent=t('Ⅱ 暂停','Ⅱ Pause')
  timer=setInterval(()=>{
    select(selected+1)
    if(selected===trips.length-1) stop()
  },2300)
}
$('#play').hidden=trips.length<2
const dialog=$('dialog')
function showPhoto(i){
  const images=trips[selected].photos
  photo=(i+images.length)%images.length
  $('dialog img').src=images[photo]
  $('#count').textContent=(photo+1)+' / '+images.length
}
$('#cover').onclick=()=>{stop();showPhoto(0);dialog.showModal()}
$('#prev').onclick=()=>showPhoto(photo-1)
$('#next').onclick=()=>showPhoto(photo+1)
$('#close').onclick=()=>dialog.close()
dialog.onkeydown=e=>{
  if(e.key==='ArrowLeft') showPhoto(photo-1)
  if(e.key==='ArrowRight') showPhoto(photo+1)
}
function interrupt(){stop();cancelAnimationFrame(animation)}
function scale(factor){
  interrupt()
  zoom=Math.max(.55,Math.min(8,zoom*factor))
  draw()
}
$('#plus').onclick=()=>scale(1.25)
$('#minus').onclick=()=>scale(.8)
$('#reset').onclick=()=>{interrupt();zoom=1;select(selected,false)}
canvas.onwheel=e=>{e.preventDefault();scale(Math.exp(-e.deltaY*.001))}
const pointers=new Map()
let moved
function distance(){
  const [a,b]=pointers.values()
  return Math.hypot(a.x-b.x,a.y-b.y)
}
canvas.onpointerdown=e=>{
  interrupt()
  canvas.setPointerCapture(e.pointerId)
  pointers.set(e.pointerId,e)
  moved=pointers.size>1
}
canvas.onpointermove=e=>{
  const prev=pointers.get(e.pointerId)
  if(!prev) return
  const before=pointers.size===2?distance():0
  if(!moved && Math.hypot(e.x-prev.x,e.y-prev.y)<4) return
  moved=true
  pointers.set(e.pointerId,e)
  if(before) return scale(distance()/before)
  lon-=(e.x-prev.x)*60/r
  lat=Math.max(-90,Math.min(90,lat+(e.y-prev.y)*60/r))
  draw()
}
canvas.onpointercancel=e=>pointers.delete(e.pointerId)
canvas.onpointerup=e=>{
  pointers.delete(e.pointerId)
  if(moved) return
  const hit=hits.find(({a,b})=>Math.hypot(a-e.offsetX,b-e.offsetY)<16)
  if(hit) select(trips.indexOf(hit.p))
}
stop()
select(trips.length-1,false)
const observer = new ResizeObserver(resize)
observer.observe(canvas)

function switchView(){
  const intro=location.hash==='#intro'
  if(intro) interrupt()
  $('#intro').hidden=!intro
  $('#globe').hidden=$('footer').hidden=intro
  for(const link of page.querySelectorAll('nav a')){
    if(link.hash===(intro?'#intro':'#globe')) link.setAttribute('aria-current','page')
    else link.removeAttribute('aria-current')
  }
  if(!intro) resize()
  window.scrollTo(0,0)
}
window.addEventListener('hashchange',switchView)
page.addEventListener('site:leave', () => {
  interrupt()
  observer.disconnect()
  window.removeEventListener('hashchange', switchView)
}, {once:true})
switchView()
})()
