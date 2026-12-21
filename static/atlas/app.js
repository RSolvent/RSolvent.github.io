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
    ['杭州','Hangzhou','中国','China',30.2741,120.1551],
    ['东京','Tokyo','日本','Japan',35.68,139.69]
  ].forEach(([a,b,c,d,lat,lng],i) => trips.push({
    city:t(a,b),country:t(c,d),lat,lng,date:'2025-0'+(i+1)+'-10'
  }))
}
trips.sort((a,b)=>a.date.localeCompare(b.date))
const cities = new Map()
const nations = new Set()
const visited = new Set()
const provinces = new Set()
// Older cached maps only have countries. Keep the base map visible in that
// case, but never substitute a country-wide highlight for a missing province.
const regions = Array.isArray(Geo.provinces) ? Geo.provinces : []
const chinaIds = new Set(['156','158','344','446'])
const world = Geo.countries.filter(f => !chinaIds.has(f.id))
const backgroundLand = regions.length ? world : Geo.countries
const china = /^(中国|中华人民共和国|China|CN|CHN|PRC)$/i
const normalized = value => String(value || '').trim().toLowerCase()
  .replace(/\s+(province|municipality|sar|autonomous region)$/,'')
  .replace(/^macau$/,'macao')
const aliases = new Map()
for (const f of regions) {
  const {code,name,fullname,en} = f.properties
  for (const key of [name,fullname,en,code]) aliases.set(normalized(key),f)
}
function locateProvince(p) {
  if (p.lng>=73 && p.lng<=136 && p.lat>=3 && p.lat<=54) {
    const found=regions.find(f => Geo.geoContains(f,p.xy))
    if (found) return found
  }
  return aliases.get(normalized(p.province))
}
for (const p of trips) {
  p.xy=[p.lng,p.lat]
  const province=locateProvince(p)
  let countryKey=normalized(p.country)
  if (province || china.test(countryKey)) {
    countryKey='cn'
    p.label=t('中国','China')
    if (province) {
      provinces.add(province)
      const {fullname,en}=province.properties
      p.label+=' · '+t(fullname,en)
    }
  } else {
    p.label=p.country
    const feature=world.find(f=>Geo.geoContains(f,p.xy)) ||
      world.find(f=>normalized(f.properties.name)===countryKey)
    if (feature) {
      visited.add(feature)
      countryKey=feature.properties.name
    }
  }
  p.key=[countryKey,province?.properties.code || '',normalized(p.city)].join('/')
  if (!cities.has(p.key)) cities.set(p.key,p)
  nations.add(countryKey)
}
const stats=[nations.size + t(' 个国家', nations.size===1?' country':' countries')]
if (provinces.size) stats.push(provinces.size + t(' 个省市',provinces.size===1?' CN province':' CN provinces'))
stats.push(cities.size + t(' 座城市',cities.size===1?' city':' cities'))
$('#stats').textContent=stats.join('  /  ')
const formatCoord=(value,positive,negative)=>Math.abs(value).toFixed(2)+'° '+(value<0?negative:positive)
const allRoutes={type:'LineString',coordinates:trips.map(p=>p.xy)}
const pulse=$('#pulse')
const motion=matchMedia('(prefers-reduced-motion: reduce)')

const canvas = $('canvas'), ctx = canvas.getContext('2d')
const projection = Geo.geoOrthographic().precision(.5)
const path = Geo.geoPath(projection,ctx)
const grid = Geo.geoGraticule10()
const sphere = {type:'Sphere'}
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
  if (!w || !h) return
  r=Math.min(w-46,h)*.44*zoom
  const x=w/2+Math.min(14,w*.025),y=h/2
  projection.translate([x,y]).scale(r).rotate([-lon,-lat])
  ctx.clearRect(0,0,w,h)

  // Planet silhouette and a thin, fading layer of atmosphere outside the limb.
  const halo=ctx.createRadialGradient(x,y,r*.99,x,y,r*1.14)
  halo.addColorStop(0,'#94c8ff99')
  halo.addColorStop(.16,'#5aaaff55')
  halo.addColorStop(.5,'#428fff17')
  halo.addColorStop(1,'#448aff00')
  circle(x,y,r*1.14,halo)
  ctx.save()
  ctx.beginPath()
  ctx.arc(x,y,r,0,2*Math.PI)
  ctx.clip()
  const ocean=ctx.createRadialGradient(x-r*.35,y-r*.46,0,x,y,r)
  ocean.addColorStop(0,'#102c4d')
  ocean.addColorStop(1,'#051020')
  paint(sphere,ocean)
  for (const f of backgroundLand) paint(f,'#15304f','#94c8ff73',.58)
  for (const f of regions) paint(f,'#15304f','#94c8ff5c',.45)
  ctx.shadowColor='#94c8ff66'
  ctx.shadowBlur=5
  for (const f of visited) paint(f,'#35618b','#a4d7ffcc',.85)
  for (const f of provinces) paint(f,'#416e96','#b3dcffdd',.85)
  ctx.shadowBlur=0
  paint(grid,null,'#94c8ff32',.55)

  // Directional night-side shading and grazing-angle light stay fixed as the map spins.
  const shade=ctx.createRadialGradient(x-.38*r,y-.46*r,.05*r,x+.12*r,y+.14*r,1.25*r)
  shade.addColorStop(0,'#82bfff21')
  shade.addColorStop(.37,'#375a8d04')
  shade.addColorStop(.77,'#01071466')
  shade.addColorStop(1,'#010510d0')
  circle(x,y,r,shade)
  const atmosphere=ctx.createRadialGradient(x,y,.68*r,x,y,r)
  atmosphere.addColorStop(0,'#030c1b00')
  atmosphere.addColorStop(.68,'#01061765')
  atmosphere.addColorStop(.88,'#2461a44d')
  atmosphere.addColorStop(.97,'#589fffb5')
  atmosphere.addColorStop(1,'#c6ebfffb')
  circle(x,y,r,atmosphere)
  ctx.setLineDash([3,5])
  if(trips.length>1) paint(allRoutes,null,'#94c8ffc9',1)
  ctx.setLineDash([])
  if(selected){
    const route=allRoutes.coordinates.slice(0,selected+1)
    const head=progress<1?Geo.geoInterpolate(route[selected-1],route[selected])(progress):route[selected]
    route[selected]=head
    ctx.shadowColor='#ffb26bd9'
    ctx.shadowBlur=7
    paint({type:'LineString',coordinates:route},null,'#ffb26b',1.7)
    if(progress<1 && Geo.geoDistance([lon,lat],head)<=Math.PI/2) {
      const [a,b]=projection(head)
      circle(a,b,5,'#ffb26b77')
      circle(a,b,2.7,'#fff2cc')
    }
    ctx.shadowBlur=0
  }
  ctx.restore()
  paint(sphere,null,'#bde2ffcc',1.2)
  hits=[]
  pulse.hidden=true
  for(const p of cities.values()){
    const active=p.key===trips[selected].key
    const point=active?trips[selected].xy:p.xy
    if(Geo.geoDistance([lon,lat],point)>Math.PI/2) continue
    const [a,b]=projection(point)
    hits.push({a,b,p})
    ctx.shadowColor='#ffb26b'
    ctx.shadowBlur=active?13:7
    circle(a,b,active?5:3,'#ffb26b')
    circle(a,b,active?2.6:1.6,'#ffedbc')
    ctx.shadowBlur=0
    if(active){
      // CSS animates just the ring, without repainting the full globe every frame.
      pulse.style.left=a+'px'
      pulse.style.top=b+'px'
      pulse.hidden=false
      ctx.font='600 15px "Noto Serif SC","Songti SC",Georgia,serif'
      ctx.textAlign='center'
      ctx.lineWidth=4
      ctx.strokeStyle='#061124dd'
      ctx.strokeText(p.city,a,b-23)
      ctx.fillStyle='#ffda91'
      ctx.fillText(p.city,a,b-23)
    }
  }
}
function resize(){
  w=canvas.clientWidth; h=canvas.clientHeight
  if (!w || !h) return
  const d=Math.min(devicePixelRatio,2)
  canvas.width=w*d; canvas.height=h*d
  ctx.setTransform(d,0,0,d,0,0)
  centerStop()
  draw()
}
function focusTrip(p){
  cancelAnimationFrame(animation)
  const a=lon,b=lat,start=performance.now()
  const delta=((p.lng-a)%360+540)%360-180
  function frame(now){
    const k=motion.matches?1:Math.min(1,Math.max(0,(now-start)/950))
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
function centerStop(){
  const bar=$('#timeline'), current=bar.children[selected]
  bar.scrollLeft=current.offsetLeft-(bar.clientWidth-current.offsetWidth)/2
}
function select(i,animate=true){
  selected=i
  const p=trips[i]
  $('#country').textContent=p.label
  $('#coordinates').textContent=formatCoord(p.lat,'N','S')+' · '+formatCoord(p.lng,'E','W')
  $('h2').textContent=p.city
  $('#dates').textContent=p.date.slice(0,10)+(p.end?'  —  '+p.end.slice(0,10):'')
  $('#story').textContent=p.title?p.title+' ↗':''
  if(p.url) $('#story').href=p.url
  else $('#story').removeAttribute('href')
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
  centerStop()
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
  const language=$('header .language')
  if (language) language.hash=intro?'intro':''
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
