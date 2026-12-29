const find=id=>document.getElementById(id)
const promptBox=find('prompt');
document.querySelectorAll('.memory-help button').forEach(btn=>btn.onclick=()=>{
 const extra=(promptBox.value.trim()?'\n':'')+btn.textContent+' ';
 if(promptBox.value.length+extra.length<=promptBox.maxLength){
 promptBox.value+=extra;
 promptBox.dispatchEvent(new Event('input',{bubbles:true}));
 }
 promptBox.focus();promptBox.setSelectionRange(promptBox.value.length,promptBox.value.length);
});

// The envelope and handwritten prompt are equivalent controls.
const art=find('hero-art'),hint=find('sample')
function flip() {
 const open=art.getAttribute('aria-pressed')!=='true'
 art.setAttribute('aria-pressed',String(open))
 hint.setAttribute('aria-expanded',String(open))
 for(const button of [art,hint]){
  if(open)button.setAttribute('aria-describedby','little-letter')
  else button.removeAttribute('aria-describedby')
 }
 art.setAttribute('aria-label',open?'Close the sample letter':'Read the sample letter')
 art.querySelector('.paper').setAttribute('aria-hidden',String(!open))
 art.querySelector('img').setAttribute('aria-hidden',String(open))
 hint.querySelector('span').textContent=open?'Close me':'Open me'
}
art.addEventListener('click',flip)
hint.addEventListener('click',flip)
const menu=find('mobile-menu'),nav=find('main-navigation')
function closeMenu(){
 nav.classList.remove('open')
 menu.setAttribute('aria-expanded','false')
 menu.setAttribute('aria-label','Open navigation')
}
document.addEventListener('click',event=>{if(!menu.contains(event.target))closeMenu()})
document.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus()}
})
menu.addEventListener('click',()=>{if(nav.classList.contains('open'))nav.querySelector('a').focus()})
document.querySelectorAll('[data-choice]').forEach(link=>{
 link.addEventListener('click',()=>document.querySelector('.experience-option[data-format="'+link.dataset.choice+'"]').click())
})
const mini=document.querySelector('.little-world'),walks=[...document.querySelectorAll('#walkthrough details')]
walks.forEach((el,i)=>el.addEventListener('toggle',()=>{
 if(el.open){
 walks.forEach(item=>{if(item!==el)item.open=false})
 mini.dataset.scene=i
 }
}))
const who=find('try-name'),words=find('try-line')
function updatePaper(){
 document.querySelectorAll('[data-person]').forEach(name=>{name.textContent=who.value.trim()||who.placeholder;name.classList.toggle('long-name',name.textContent.length>18)})
 find('paper-line').textContent=words.value.trim()||words.placeholder
 const letter=document.querySelector(".mini-letter")
 letter.style.fontSize=""
 for(let n=5;letter.scrollHeight>letter.clientHeight+1&&n>=2.5;n-=.25)letter.style.fontSize=n+"cqw"
}
who.addEventListener('input',updatePaper)
words.addEventListener('input',updatePaper)
window.addEventListener('pageshow',updatePaper)
find('carry').addEventListener('click',e=>{
 e.currentTarget.hash='start'
 const name=who.value.trim(),note=words.value.trim()
 if(name||note){
  try{
   sessionStorage.setItem('dearly-first-line',JSON.stringify({name,note}))
   e.currentTarget.hash='begin'
  }catch{
   if(find('carry-error').hidden){
    e.preventDefault()
    const msg=find('carry-error')
    msg.hidden=false
    msg.textContent='This browser blocked the draft transfer. Copy your words before continuing. Choose Continue again to open the studio without them.'
   }
  }
 }
})
const modes=document.querySelectorAll('.delivery button')
modes.forEach((button,i)=>button.addEventListener('click',()=>{
 modes.forEach(node=>node.setAttribute('aria-pressed',String(node===button)))
 document.querySelectorAll('.sent-detail article').forEach((node,j)=>node.hidden=i!==j)
}))

// Paint only the removable coating. Keep the actual message in the document.
const cover=find('scratch'),ctx=cover.getContext('2d',{willReadFrequently:true}),toggle=find('scratch-toggle')
let activePointer=null,drawn=0
function resetScratch(){
 activePointer=null
 drawn=0
 ctx.globalCompositeOperation='source-over'
 const foil=ctx.createLinearGradient(0,0,760,300)
 ;['#9ea7b4','#e2e3e1','#b2b5c3','#eceae7','#b4b6bd'].forEach((shade,i)=>foil.addColorStop(i/4,shade))
 ctx.fillStyle=foil
 ctx.fillRect(0,0,760,300)
 for(let n=0;n<30000;n++){
  ctx.fillStyle=n%2?'#ffffff66':'#44395523'
  ctx.fillRect(Math.random()*760,Math.random()*300,Math.random()*3,2)
 }
 ctx.fillStyle='#ffffff99'
 for(let i=0;i<48;i++){
   const x=64*(i%12)+22,y=Math.floor(i/12)*80+32+(i%2)*15
   ctx.beginPath()
   ctx.moveTo(x,y-14);ctx.quadraticCurveTo(x+2,y-1,x+10,y);ctx.quadraticCurveTo(x+1,y+2,x,y+14)
   ctx.quadraticCurveTo(x-2,y+1,x-10,y);ctx.quadraticCurveTo(x-1,y-2,x,y-14);ctx.fill()
 }
 cover.classList.remove('lifted')
 find('secret').setAttribute('aria-hidden','true')
 toggle.textContent='Reveal the message'
}
function uncover(){
 activePointer=null
 cover.classList.add('lifted')
 find('secret').removeAttribute('aria-hidden')
 toggle.textContent='Try again'
}
toggle.addEventListener('click',()=>cover.classList.contains('lifted')?resetScratch():uncover())
function scrape(e,start=false){
 if(e.pointerId!==activePointer)return
 const r=cover.getBoundingClientRect(),x=(e.clientX-r.x)*760/r.width,y=(e.clientY-r.y)*300/r.height
 if(start){ctx.beginPath();ctx.moveTo(x,y)}
 ctx.lineTo(x,y)
 ctx.stroke()
 ctx.beginPath()
 ctx.moveTo(x,y)
 if(!start&&++drawn%6===0){
  const data=ctx.getImageData(0,0,760,300).data
  let hits=0
  for(let i=3;i<data.length;i+=4*109)if(data[i]<100)hits++
  if(hits>data.length/(4*109)*.32)uncover()
 }
}
cover.addEventListener('pointerdown',e=>{
 if(e.button!==0||activePointer!==null)return
 activePointer=e.pointerId;cover.setPointerCapture(e.pointerId)
 ctx.globalCompositeOperation='destination-out'
 ctx.lineWidth=80;ctx.lineCap='round'
 scrape(e,true)
})
cover.addEventListener('pointermove',e=>scrape(e))
cover.addEventListener('lostpointercapture',e=>{if(e.pointerId===activePointer)activePointer=null})
resetScratch()
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('entering');observer.unobserve(entry.target)}
  })
 },{rootMargin:'0px 0px 2% 0px'})
 document.querySelectorAll('.in-view').forEach(el=>observer.observe(el))
}
