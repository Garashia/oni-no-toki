import {stages, compileCourse} from './courses.js'
import './select.css'

// The nine prints are small, deterministic panoramas, independent of WebGL.
// Draw them once on the first visit and reuse them on retries and stage changes.
const pigments = [
  ['#240d2d','#c52741','#ff8e6b','#ffe6b2'],
  ['#061838','#13659f','#5fe6f6','#dcfff7'],
  ['#381931','#cf5731','#ffc260','#fff2bc'],
  ['#1b0a3b','#784399','#ef9cf6','#ffdcfa'],
  ['#082034','#10726c','#77ecc3','#fff9bb'],
  ['#102349','#5281a0','#bddfff','#fffefb'],
  ['#220e39','#a5218a','#ff7eac','#8deaff'],
  ['#260e1a','#a6251c','#ff8b2d','#ffeb92'],
  ['#110e1f','#6c4729','#faba43','#fff2ac']
]

function landscape(canvas, i) {
  const w = canvas.width = 600, h = canvas.height = 390
  const c = canvas.getContext('2d',{alpha:false})
  const [zenith,sky,light,glow] = pigments[i], ink = '#060919', dusk = '#111327'
  let seed = (i+8)*182
  function rand(){ seed = (Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296 }
  function rect(color,x,y,width,height){
    c.fillStyle=color;c.fillRect(x,y,width,height)
  }
  function line(color,width,...points){
    c.beginPath();c.moveTo(points[0],points[1])
    for(let j=2;j<points.length;j+=2)c.lineTo(points[j],points[j+1])
    c.lineWidth=width;c.strokeStyle=color;c.stroke()
  }
  function shape(color,...points){
    c.beginPath();c.moveTo(points[0],points[1])
    for(let j=2;j<points.length;j+=2)c.lineTo(points[j],points[j+1])
    c.closePath();c.fillStyle=color;c.fill()
  }
  function disc(color,x,y,r){
    c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fillStyle=color;c.fill()
  }
  function halo(color,x,y,r){
    const g=c.createRadialGradient(x,y,0,x,y,r)
    g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00')
    rect(g,x-r,y-r,r*2,r*2)
  }
  function gradient(y,z,...colors){
    const g=c.createLinearGradient(0,y,0,z)
    colors.forEach((col,j)=>g.addColorStop(j/(colors.length-1),col));return g
  }
  function wire(x,y,u,v,fruit=false){
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo((x+u)/2,Math.max(y,v)+42,u,v)
    c.strokeStyle=ink;c.lineWidth=2.5;c.stroke()
    if(fruit)for(let j=1;j<10;j++){
      const t=j/10
      lantern(x*(1-t)+u*t,y*(1-t)**2+2*(Math.max(y,v)+42)*t*(1-t)+v*t*t,6)
    }
  }
  function lantern(x,y,r){
    rect(ink,x-1,y,2,r*2);disc(ink,x,y+r*2,r+2)
    disc('#ff3726',x,y+r*2,r);halo('#ff4b29dc',x,y+r*2,4.5*r)
    rect(glow,x-1.3*r/3,y+r*1.31,r*.62,r*1.31)
  }
  function gate(x,y,size,color){
    c.save();c.translate(x,y);c.scale(size,size)
    for(const sign of [-1,1]){
      line(color,17,sign*89,190,sign*78,0)
      line(light+'87',2,sign*77,190,sign*68,20)
    }
    rect(color,-111,45,222,10);rect(color,-6,1,12,45);rect(color,-106,8,212,12)
    shape(color,-136,-15,-69,-6,69,-6,136,-15,125,1,65,9,-65,9,-125,1)
    line(color,3,-80,60,-28,69,24,69,80,60)
    for(const at of [-57,-27,27,57])shape(color,at,65,at-4,78,at+3,76,at+1,88,at+6,73,at,74)
    c.restore()
  }
  function mountain(y,col){
    let top=y
    for(let j=-16;j<w+10;j+=15){
      let end=.65*top+.35*(y+80*(rand()-.5)+Math.sin(j*.026)*30)
      shape(col,j,top,j+16,end,j+16,h,j,h);top=end
    }
  }
  function city(y,alt,col,windows){
    for(let x=-8;x<w;){
      const a=13+rand()*31,b=y-rand()*alt
      rect(col,x,b,a,h-b);rect(col,x+a/4,b-5,a/2,5)
      if(rand()>.7){
        rect(col,x+6,b-28,1,30);disc(light,x+6,b-28,1.5)
      }
      if(windows)for(let k=x+5;k<x+a-4;k+=7)for(let j=b+8;j<y+20;j+=10)
        if(rand()>.66)rect(rand()>.3?glow+'82':sky,k,j,3,4)
      x+=a-1
    }
  }
  rect(gradient(0,h,zenith,sky,light,sky),0,0,w,h)
  const sunX=[347,405,336,328,250,195,345,319,274][i]
  const sunY=[147,136,175,164,130,123,133,164,147][i]
  const r=[92,75,91,70,72,77,79,98,105][i]
  for(let j=0;j<130;j++)disc(glow+'73',rand()*w,rand()*h*.54,.3+rand())
  halo(light+'ab',sunX,sunY,r*2.1)
  if(i===8){
    for(let j=0;j<180;j++){
      const a=j*Math.PI/90,s=Math.sin(a),k=Math.cos(a),z=r+rand()**2*74
      line(glow+'53',rand()*2,sunX+r*k,sunY+r*s,sunX+z*k,sunY+z*s)
    }
    disc(glow,sunX,sunY,r+4);disc('#150e1b',sunX-3,sunY-1,r)
    halo(glow,sunX+94,sunY+40,28)
  }else{
    disc(gradient(sunY-r,sunY+r,i===0?'#ffcf83':glow,light),sunX,sunY,r)
    for(let j=0;j<80;j++)rect(zenith+'27',rand()*w,rand()*h*.64,rand()*121,rand()*4)
  }
  mountain(223,zenith+'64')
  if([0,1,2,5,6].includes(i)){
    city(261,69,zenith+'97');city(300,80,dusk,true)
    rect(gradient(123,316,sky+'00',light+'71'),0,123,w,190)
  }else mountain(264,zenith+'aa')

  if(i===0){
    gate(322,118,1.28,ink)
    for(const x of [70,529]){
      rect(ink,x,102,8,242);rect(ink,x-23,116,55,4);rect(ink,x-23,136,55,4)
      wire(x,116,x<300?184:463,154,true)
      for(const dy of [0,9])wire(x,121+dy,x<300?-50:655,82+dy)
    }
    gate(323,232,.55,ink)
  }else if(i===1||i===5){
    const criss = i===5
    if(criss){
      line(ink,23,-20,107,620,320);line(glow,3,-20,95,620,308)
      for(const x of [30,173,469])rect(ink,x,121+x/3,20,220)
    }
    for(let j=0;j<52;j++){
      const x=j*12,y=(criss?310:355)-Math.min(231,j*(criss?2.7:5))
      rect(ink,x,y,12,criss?22:13)
      if(j%9===0)rect(ink,x,y,13,278)
      if(j%2===0){
        line(ink,3,x,y-31,x,y+2)
        line(ink,3,x,y-31,x+24,y-31-(j>45&&!criss?0:criss?5.4:10))
      }
      rect(glow,x,y,12,2)
      if(j%13===8){
        rect(ink,x,y-79,4,79);rect(ink,x-16,y-79,20,5)
        halo(glow,x-10,y-74,26);disc(glow,x-10,y-74,4)
      }
    }
  }else if(i===2){
    // Platform canopy and a foreshortened commuter train.
    shape(ink,0,0,495,0,186,181,0,110)
    for(let j=0;j<5;j++)line(light+'b8',3,j*120,-4,186,181)
    for(const x of [62,133,172]){
      rect(ink,x,95,Math.max(3,(185-x)*.12),195)
      rect(glow,x+1,106,2,168)
    }
    wire(108,183,615,34);wire(132,201,619,49)
    shape(dusk,213,221,432,124,574,128,598,299,410,310,213,256)
    for(let j=0;j<9;j++){
      const p=(j/9)**2,x=212+207*p,y=218-87*p
      rect(glow,x,y,3+29*p,6+45*p);rect(sky,x,y+19+64*p,7+32*p,3+11*p)
    }
    rect(ink,428,136,148,154);rect(sky,429,223,150,30)
    for(const x of [447,515]){
      rect(gradient(159,213,sky,glow),x,158,51,55)
      halo(glow,x+18,238,39);disc('#fffde7',x+18,238,8)
    }
    line(ink,6,0,370,205,250,298,375)
    disc(ink,340,171,25);disc(glow,340,171,21);line(ink,4,333,180,340,171,340,154)
    line(ink,4,340,148,340,119)
  }else if(i===3||i===7){
    const hue=i===7?'#700e19':zenith
    for(const k of [.37,.61,1,1.61,2.48]){
      gate(309,302-k*139,k,k>1?ink:hue)
      if(i===7)for(const sign of [-1,1])lantern(309+sign*56*k,302-86*k,7*k)
    }
    if(i===3)for(let j=0;j<94;j++){
      const x=rand()*w, end=14+Math.pow(Math.abs(x-340)/309,2)*154*rand()+42*rand()
      for(let y=0;y<end;y+=6){
        disc(y<.36*end?ink:rand()>.6?'#a065e3':'#6740a6',x+6*rand(),y,5+rand()*6)
        disc(light+'cd',x+11*rand(),y,rand()*3)
      }
    }
  }else if(i===4){
    rect(gradient(250,h,light,sky,zenith),0,250,w,h-250)
    for(let j=0;j<100;j++)rect(glow+'78',w*rand(),254+rand()*98,rand()*48,2)
    mountain(330,dusk)
    rect(ink,0,207,w,17);rect(glow,0,207,w,2)
    for(const x of [101,466]){
      rect(ink,x,80,19,185);rect(ink,x-3,78,25,6);rect(ink,x+5,68,8,19)
      disc(glow,x+9,68,3);halo(light,x+9,68,17)
      for(const dir of [-1,1])for(let j=1;j<9;j++){
        line(ink,2,x+10,81+j*9,x+10+dir*(178-j*19),207)
        disc(light,x+10+dir*(178-j*19),215,1.9)
      }
    }
  }else if(i===6){
    for(const dir of [-1,1])for(let j=0;j<6;j++){
      const x=306+dir*(51+45*j),y=191-30*j+rand()*24
      rect(ink,x-24,y-20,63,325)
      const color=j%2?'#ff3d94':'#55f9ff',a=x-dir*19
      halo(color+'78',a,y+52,76)
      rect(color,a-12,y,26,86+j*8)
      rect(zenith,a-9,y+3,20,80+j*8)
      for(let k=0;k<4;k++){
        const v=y+10+k*19
        line(color,2,a-6,v,a+7,v,a+6,v+9,a-5,v+10,a-5,v+5,a+2,v+4)
        line(color,2,a+1,v-3,a+2,v+13)
      }
      rect(color,x-15,y+133,35,6)
    }
    wire(-10,46,616,124)
    gate(316,212,.5,ink)
  }else{
    rect(ink,433,48,5,208)
    for(let j=0;j<5;j++){
      const y=138+j*38,half=49+15*j
      rect(ink,435-half*.59,y-11,half*1.18,51)
      shape(ink,435-half,y-14,435-half*.84,y-8,435,y-43,435+half*.84,y-8,435+half,y-14,435+half*.86,y+2,435-half*.84,y+2)
      for(let k=-2;k<=2;k++)rect(light,435+k*half*.2,y+4,4,8)
    }
    for(let j=1;j<=4;j++)rect(ink,431-j,57+8*j,8+2*j,4)
    gate(155,198,.72,ink)
  }
  // Weather and grain over the skyline.
  const snow=i===5,fire=i===7
  for(let j=0;j<(snow||fire?295:72);j++){
    const x=rand()*w,y=rand()*h,size=.46+rand()**2*(snow?3:1.7)
    if(snow)disc('#ecfcffcd',x,y,size)
    else if(fire)line(rand()>.5?'#ffae46':'#ff5828',size,x,y,x+rand()*5,y-size*2.7)
    else rect(light+'9e',x,y,size,size*1.3)
  }
  rect(gradient(242,h,'#07091300','#070913'),0,242,w,148)
  for(let j=0;j<1400;j++)rect('#05061423',w*rand(),h*rand(),1+rand()*3,1.3)
}

const hints=[
  '赤い合図で静止し、手裏剣で影を追い詰めよう。',
  '坂を登った先で右へ。橋を塞ぐ障害物をかわそう。',
  'エスカレーターなら、静止中も前へ進める。',
  '回廊を抜けた先は急な下り坂。続く加速帯で一気に前へ。',
  '橋の上で進路が左右に切り替わる。橋の先を見て走ろう。',
  '逆向きのエスカレーターが待つ。疾走で押し返そう。',
  '加速帯から動く階段へ。走りながら影に連撃を決めよう。',
  '階段の先の道は狭い。障害物と影の位置を見極めよう。',
  '最後の鳥居は地上24 m。逆走と加速を越えて天を目指せ。'
]
const num=n=>String(n).padStart(2,'0')
function courseProfile(canvas,course){
  const w=canvas.width=800,h=canvas.height=146,c=canvas.getContext('2d')
  const peak=Math.max(...course.segments.map(s=>s.y1))
  const x=s=>9+s*(w-18)/course.goal,y=f=>h-22-f*(h-34)/Math.max(peak,8)
  c.strokeStyle='#ffe9da24';c.lineWidth=1.6
  for(let j=0;j<=3;j++){
    c.beginPath();c.moveTo(0,9+j*44);c.lineTo(w,9+j*44);c.stroke()
  }
  c.beginPath();c.moveTo(x(0),y(0))
  for(const s of course.segments)c.lineTo(x(s.end),y(s.y1))
  const grad=c.createLinearGradient(0,0,0,h)
  grad.addColorStop(0,course.accent+'77');grad.addColorStop(1,course.accent+'0c')
  c.strokeStyle=course.accent;c.lineWidth=5;c.lineJoin='round';c.stroke()
  c.lineTo(x(course.goal),h);c.lineTo(x(0),h);c.fillStyle=grad;c.fill()
  for(const {start,end,y0,y1,kind} of course.segments){
    if(kind==='escalator'){
      c.setLineDash([5,6]);c.strokeStyle='#fff5d5';c.lineWidth=7
      c.beginPath();c.moveTo(x(start),y(y0));c.lineTo(x(end),y(y1));c.stroke();c.setLineDash([])
    }
    c.fillStyle=course.accent;c.fillRect(x(start)-1,y(y0)-5,2,10)
  }
  for(const [s,f] of [[0,0],[course.goal,course.segments.at(-1).y1]]){
    c.fillStyle='#fff3cf';c.beginPath();c.arc(x(s),y(f),7,0,2*Math.PI);c.fill()
  }
  return peak
}

export function createSelect({onPlay,onEdit,onClose,record}){
  const root=document.createElement('section')
  root.id='stageSelect';root.hidden=true
  root.setAttribute('role','dialog');root.setAttribute('aria-modal','true')
  root.setAttribute('aria-labelledby','stageSelectTitle')
  root.innerHTML=`
    <div class="ss-shell">
      <header class="ss-top">
        <button id="stageBack" aria-label="戻る"><svg viewBox="0 0 24 24"><path d="M20 12H3m8-8-8 8 8 8"/></svg><span>戻る</span></button>
        <h2 id="stageSelectTitle">ステージ選択</h2><small>STAGE SELECT</small>
        <div class="ss-count"><svg><use href="#gate"/></svg> 生還 <b></b> / 09</div>
      </header>
      <div class="ss-body">
        <div class="ss-gallery" role="group" aria-label="ステージ一覧"></div>
        <div class="ss-right">
          <div class="ss-details" aria-live="polite">
            <div class="ss-title"><small></small><h3></h3><span class="ss-cleared">生還</span></div>
            <p></p>
            <dl><div><dt>全長</dt><dd><b></b> m</dd></div>
              <div><dt>影の討伐</dt><dd><b></b> 体</dd></div>
              <div><dt>制限時間</dt><dd><b></b> 秒</dd></div></dl>
            <div class="ss-profile"><div><span>高低差 <b></b></span><span class="ss-feature"></span></div>
              <canvas role="img"></canvas>
            </div>
            <div class="ss-best"><svg><use href="#crown"/></svg>最高得点<b></b></div>
          </div>
          <div class="ss-actions">
            <button id="stagePlay"><svg><use href="#blade"/></svg>ゲーム開始<svg><use href="#next"/></svg></button>
            <button id="stageEdit"><svg viewBox="0 0 24 24"><path d="m4 15 12-12 5 5-12 12-6 1zM14 5l5 5M4 15l5 5"/></svg>複製して編集</button>
          </div>
        </div>
      </div>
    </div>`
  const $=sel=>root.querySelector(sel)
  document.body.append(root)
  let index=0,painted=false,focusBefore
  const buttons=stages.map((stage,j)=>{
    const b=document.createElement('button')
    b.dataset.stage=stage.id
    b.innerHTML='<canvas aria-hidden="true"></canvas><span></span><strong></strong><i>済</i>'
    b.querySelector('span').textContent=num(stage.id)
    b.querySelector('strong').textContent=stage.name
    b.onclick=()=>select(j)
    $('.ss-gallery').append(b);return b
  })
  function select(j,focus=false){
    index=j
    const stage=stages[j],course=compileCourse(stage)
    root.style.setProperty('--ss-accent',course.accent)
    buttons.forEach((b,k)=>{
      b.setAttribute('aria-pressed',String(k===j));b.tabIndex=k===j?0:-1
    })
    const best=record(stage.id)||{}
    $('.ss-title small').textContent='STAGE '+num(stage.id)
    $('.ss-title h3').textContent=stage.name
    $('.ss-cleared').hidden=!best.clear
    $('.ss-details p').textContent=hints[j]
    const totals=[course.goal,stage.quota,stage.limit]
    root.querySelectorAll('dd b').forEach((el,i)=>el.textContent=totals[i])
    $('.ss-best b').textContent=String(best.score||0).padStart(6,'0')
    const canvas=$('.ss-profile canvas'),peak=courseProfile(canvas,course)
    $('.ss-profile b').textContent=peak+' m'
    canvas.setAttribute('aria-label','コースの断面図　最高地点 '+peak+' m')
    const stairs=stage.segments.filter(s=>s.kind==='escalator').length
    $('.ss-feature').textContent=stairs?'エスカレーター '+stairs+' 基':stage.segments.length+' 区間'
    if(focus)buttons[index].focus({preventScroll:true})
  }
  function open(id=1){
    if(root.hidden)focusBefore=document.activeElement
    let count=0
    buttons.forEach((b,j)=>{
      const s=stages[j],clear=record(s.id)?.clear
      if(!painted)landscape(b.querySelector('canvas'),s.theme)
      b.querySelector('i').hidden=!clear
      if(clear)count++
      b.setAttribute('aria-label','ステージ '+s.id+' '+s.name+(clear?'　生還済み':''))
    })
    painted=true
    $('.ss-count b').textContent=num(count)
    root.hidden=false;root.scrollTop=0
    select(Math.max(0,stages.findIndex(stage=>stage.id===id)),true)
  }
  function close(){
    if(root.hidden)return
    root.hidden=true;onClose();focusBefore?.focus({preventScroll:true})
  }
  $('#stageBack').onclick=close
  $('#stagePlay').onclick=()=>{root.hidden=true;onPlay(stages[index])}
  $('#stageEdit').onclick=()=>{root.hidden=true;onEdit(stages[index])}
  root.onkeydown=e=>{
    if(e.altKey||e.metaKey||e.ctrlKey)return
    if(e.key==='Tab'){
      const controls=[$('#stageBack'),buttons[index],$('#stagePlay'),$('#stageEdit')]
      const pos=controls.indexOf(document.activeElement)
      e.preventDefault();controls[(pos+(e.shiftKey?-1:1)+controls.length)%controls.length].focus()
    }else if(e.key==='Enter'&&buttons.includes(document.activeElement)){
      e.preventDefault();if(!e.repeat)$('#stagePlay').click()
    }else if(/^Arrow(Left|Right|Up|Down)$/.test(e.key)){
      e.preventDefault()
      const step={ArrowLeft:-1,ArrowRight:1,ArrowUp:-3,ArrowDown:3}[e.key]
      select((index+step+buttons.length)%buttons.length,true)
    }
  }
  return {open,close}
}
