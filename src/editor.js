import './editor.css'
import {stages, themes, kinds, compileCourse, validateStage} from './courses.js'

const clone = v => JSON.parse(JSON.stringify(v))
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
const num = n => String(n).padStart(2, '0')
const signed = n => (n > 0 ? '+' : '') + n
const climbing = kind => ['slope', 'stairs', 'escalator'].includes(kind)
const key = 'oni1-course-draft-v1'
const libraryKey = 'oni1-course-copies-v1'
const paths = {
  back:'M20 12H4m7-7-7 7 7 7', next:'M9 5l7 7-7 7', prev:'M15 5l-7 7 7 7',
  undo:'M4 11h10a6 6 0 0 1 0 12M9 6l-5 5 5 5', redo:'M20 11H10a6 6 0 0 0 0 12M15 6l5 5-5 5',
  save:'M4 3h12l4 4v14H4zM8 3v6h7V3M8 21v-7h8v7',
  folder:'M2 19V5h7l2 2h10v3H6l-4 9h17l3-9',
  play:'M6 3l14 9-14 9z', plus:'M5 12h14m-7-7v14', close:'M5 5l14 14M5 19 19 5',
  copy:'M8 8h13v13H8zM15 5V3H3v12h2', delete:'M4 6h16M10 3h4M6 6l1 15h10l1-15m-8 4v7m4-7v7',
  upload:'M12 16V3M6 9l6-6 6 6M4 14v6h16v-6', download:'M12 3v13M6 10l6 6 6-6M4 16v5h16v-5',
  road:'M3 15l5-7h13l-5 7zM7 12h3m3 0h3', bridge:'M2 12h20M5 5v14M19 5v14M5 6q7 10 14 0M2 9l3-3M19 6l3 3',
  slope:'M3 18 21 6v12z', stairs:'M2 18h6v-5h6V8h7M3 21h18',
  escalator:'M3 20h5l10-10h3M3 16h4L17 6h4M3 11l7-7M5 4h5v5',
  boost:'M3 5l7 7-7 7m6-14 7 7-7 7m6-14 7 7-7 7',
  tunnel:'M3 20v-8a9 9 0 0 1 18 0v8h-4v-8a5 5 0 0 0-10 0v8z',
  grid:'M3 3h18v18H3zM9 3v18M15 3v18M3 9h18M3 15h18',
  pen:'M4 16 17 3l4 4-13 13-5 1zM14 6l4 4'
}
function icon(id) {
  const ns='http://www.w3.org/2000/svg'
  const svg=document.createElementNS(ns,'svg'),path=document.createElementNS(ns,'path')
  svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true')
  path.setAttribute('d',paths[id]||paths.road);svg.append(path)
  return svg
}
function el(tag,cls='',content) {
  const n=document.createElement(tag)
  n.className=cls
  if(content!=null)n.textContent=content
  return n
}
function btn(label,ico,action,cls='',short=false) {
  const b=el('button',cls)
  b.type='button';b.title=label;b.setAttribute('aria-label',label);b.onclick=action
  if(ico)b.append(icon(ico))
  if(!short)b.append(el('span','',label))
  return b
}
function loadData(k) {
  try{return JSON.parse(localStorage.getItem(k))}catch{return null}
}
function saveData(k,value){
  try{localStorage.setItem(k,JSON.stringify(value));return true}catch{return false}
}
function copyStage(stage) {
  const clean=validateStage(stage)
  return clone({...clean,id:0})
}

export function createEditor({onPlay,onClose}) {
  const root=el('section');root.id='stageEditor';root.hidden=true;root.lang='ja'
  root.setAttribute('aria-label','ステージエディタ')
  // Static shell only. Stage names, imported JSON and errors always use textContent.
  root.innerHTML='<div class="oe-shell"><header class="oe-head"><div class="oe-brand"><small>STAGE EDITOR</small><h2>ステージエディタ</h2></div><div class="oe-history"></div><div class="oe-actions"></div></header>'+
  '<div class="oe-layout"><div class="oe-work"><div class="oe-title"><button id="editorName"></button><div class="oe-stats"></div></div>'+
  '<div class="oe-preview"><canvas aria-label="コース図。区間を選んで編集"></canvas><div class="oe-views"></div><div class="oe-hint">区間を選んで編集</div></div>'+
  '<div class="oe-timeline"><div class="oe-toolbar"><strong></strong></div><div class="oe-strip" aria-label="区間一覧"></div></div></div>'+
  '<div class="oe-side"><nav class="oe-tabs"></nav><div class="oe-scroll"><section class="oe-parts"><div class="oe-edge"></div><div class="oe-kinds"></div><div class="oe-seg-fields"></div><div class="oe-label">バリケードの位置</div><div class="oe-gates"></div><p class="oe-desc"></p></section>'+
  '<section class="oe-custom" hidden><label class="oe-label">ステージ名<input id="editorStageName" type="text" maxlength="20" autocomplete="off"></label><div class="oe-label">街のテーマ</div><div class="oe-themes"></div><div class="oe-level-fields"></div><p class="oe-desc">目標数の影を倒し、時間内に鳥居へ。敵の間隔を短くするほど、影が多く出現します。</p></section></div>'+
  '<div class="oe-foot"></div></div></div></div>'+
  '<div class="oe-files" hidden><div class="oe-book"><div class="oe-book-head"><h2>ステージ管理</h2></div><div class="oe-options"></div><h3>保存したステージ</h3><div class="oe-saved"></div><h3>公式ステージから複製</h3><div class="oe-presets"></div><small>公式ステージは変更されません。編集内容はこのブラウザに自動保存されます。</small></div></div>'+
  '<input type="file" accept=".json,application/json" hidden><div role="status" aria-live="polite" class="oe-toast" hidden></div>'
  document.body.append(root)
  const $=q=>root.querySelector(q)
  const strip=$('.oe-strip'), canvas=$('canvas'), file=$('input[type=file]'), name=$('#editorStageName')
  const undo=[],redo=[],fields={},draw=makePreview(canvas)
  let draft,course,index=0,plan=false,toastTimer,group=null,stored=true
  const point=()=>({draft:clone(draft),index})
  const selected=()=>draft.segments[index]
  function alert(text,warn=false) {
    const msg=$('.oe-toast')
    clearTimeout(toastTimer);msg.textContent=text;msg.hidden=false;msg.classList.toggle('oe-error',warn)
    toastTimer=setTimeout(()=>{msg.hidden=true},3200)
  }
  function remember(){
    const ok=saveData(key,draft)
    if(!ok&&stored)alert('自動保存できません。JSON で書き出してください。',true)
    stored=ok
  }
  function commit(next,at,source) {
    let clean
    try{clean=copyStage(next)}catch(err){alert(err.message,true);render();return false}
    if(JSON.stringify(draft)===JSON.stringify(clean))return false
    if(!source||source!==group){
      undo.push(point())
      if(undo.length>70)undo.shift()
    }
    group=source;redo.length=0;draft=clean;index=at
    remember();render();return true
  }
  function replace(stage) {
    try{
      commit(copyStage(stage),0)
      choose(0);showTab(false);showFiles(false)
    }catch(err){alert(err.message,true)}
  }
  function history(from,to) {
    if(!from.length)return
    group=null
    to.push(point())
    const saved=from.pop()
    draft=saved.draft;index=saved.index;remember();render();reveal()
  }
  const historyBar=$('.oe-history')
  const backward=btn('元に戻す','undo',()=>history(undo,redo),'',true)
  const forward=btn('やり直す','redo',()=>history(redo,undo),'',true)
  const mobile=matchMedia('(max-width:780px) and (orientation:portrait),(max-width:690px)')
  function placeHistory(){(mobile.matches?$('.oe-tabs'):historyBar).append(backward,forward)}
  mobile.addEventListener('change',placeHistory)
  const quit=btn('戻る','back',close,'oe-back',true);quit.id='editorExit';$('.oe-head').prepend(quit)
  const library=btn('ステージ管理','folder',()=>showFiles(true),'oe-library')
  library.id='editorLibrary'
  const saveButton=btn('保存','save',save,'oe-save');saveButton.id='editorSave'
  function test(from){
    try{
      const stage=copyStage(draft)
      remember();hide();onPlay(stage,from)
    }catch(err){resume();alert(err.message,true)}
  }
  const play=btn('テストプレイ','play',()=>test(0),'oe-play')
  const here=btn('ここから試走','play',()=>test(index))
  here.id='editorHere';here.title='この区間から鳥居まで試走します。討伐数は自由です。'
  $('.oe-preview').append(here)
  play.id='editorPlay';$('.oe-actions').append(library,saveButton,play)
  const sideTab=btn('区間を編集',null,()=>showTab(false)),stageTab=btn('ステージ設定',null,()=>showTab(true))
  $('.oe-tabs').append(sideTab,stageTab);placeHistory()
  function showTab(stage){
    $('.oe-parts').hidden=stage;$('.oe-custom').hidden=!stage
    ;[sideTab,stageTab].forEach((b,i)=>b.setAttribute('aria-pressed',stage===!!i))
    $('.oe-scroll').scrollTop=0
  }
  $('#editorName').onclick=()=>{showTab(true);name.focus();name.select()}
  const front=btn('立体図',null,()=>switchView(false)),top=btn('平面図',null,()=>switchView(true))
  $('.oe-views').append(front,top)
  function switchView(flat){
    plan=flat;front.setAttribute('aria-pressed',!flat);top.setAttribute('aria-pressed',flat);paint()
  }
  function paint(){ if(!root.hidden&&course)draw.paint(course,index,plan) }
  new ResizeObserver(paint).observe(canvas)
  function reveal(){
    const child=strip.children[index]
    if(child)strip.scrollLeft=clamp(child.offsetLeft-(strip.clientWidth-child.offsetWidth)/2,0,strip.scrollWidth)
  }
  function choose(i) {
    if(!Number.isInteger(i)||i<0||i>=draft.segments.length)return
    group=null;index=i;showTab(false);render();reveal()
  }
  canvas.onclick=ev=>choose(draw.pick(ev))
  const total=stage=>stage.segments.reduce((a,b)=>a+b.length,0)
  function edit(action,{at=index,field}={}) {
    const d=clone(draft)
    action(d,d.segments[index])
    // Changing a slope, moving a part or deleting it may put a later landing
    // below the street or over the ceiling. Preserve every other rise we can.
    let y=0,adjusted=false
    for(const [i,a] of d.segments.entries()){
      const cap=Math.min(12,Math.floor(a.length/2))
      const before=a.rise
      a.rise=clamp(a.rise,Math.max(-cap,-y),Math.min(cap,24-y))
      if(climbing(a.kind)&&!a.rise)a.rise=y===24?-1:1
      if(a.rise!==before && (i!==at||field==='length'))adjusted=true
      y+=a.rise
    }
    if(commit(d,at,field)&&adjusted)alert('高さを 0〜24 m に収めるため、高低差を調整しました。')
  }
  function add(duplicate){
    if(draft.segments.length>=24||course.goal>280)return
    const s=selected()
    const segment=duplicate?clone(s):{kind:'road',rise:0,length:16,x:s.x,width:s.width,gate:'none',speed:0}
    if(segment.length>288-course.goal)segment.length=288-course.goal
    edit(d=>d.segments.splice(index+1,0,segment),{at:index+1})
    choose(index)
  }
  function move(delta){
    const at=index+delta
    if(at<0||at>=draft.segments.length)return
    edit(d=>d.segments.splice(at,0,d.segments.splice(index,1)[0]),{at})
    reveal()
  }
  const tools=[
    btn('前へ移動','prev',()=>move(-1),'',true),
    btn('後ろへ移動','next',()=>move(1),'',true),
    btn('複製','copy',()=>add(true)),
    btn('削除','delete',()=>{
      edit(d=>d.segments.splice(index,1),{at:Math.min(index,draft.segments.length-2)})
      reveal()
    }),
    btn('区間追加','plus',()=>add(false),'oe-add')
  ]
  $('.oe-toolbar').append(...tools)
  function type(kind){
    const part=course.segments[index]
    edit((_,s)=>{
      s.kind=kind
      if(!climbing(kind))s.rise=0
      else if(!s.rise)s.rise=part.y0>19?-4:4
      s.speed=kind==='escalator'?(s.speed||2):0
    })
  }
  for(const [kind,label] of Object.entries(kinds)){
    const b=btn(label,kind,()=>type(kind));b.dataset.kind=kind
    $('.oe-kinds').append(b)
  }
  const gates={none:'なし',left:'左',center:'中央',right:'右'}
  for(const [gate,label] of Object.entries(gates)){
    const b=btn(label,null,()=>edit((_,s)=>{s.gate=gate}))
    b.dataset.gate=gate;$('.oe-gates').append(b)
  }
  for(const [i,t] of themes.entries()){
    const b=btn(t.name,null,()=>edit(d=>{d.theme=i}))
    b.style.setProperty('--dot',t.accent);$('.oe-themes').append(b)
  }
  name.onfocus=()=>{group=null}
  name.oninput=e=>{
    if(!e.isComposing&&name.value.trim())edit(d=>{d.name=name.value.trim()},{field:'name'})
  }
  name.oncompositionend=()=>name.oninput({})
  name.onblur=()=>{name.value=draft.name;group=null}
  name.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)name.blur()}

  // Endpoint height and speed skip zero. The slider uses a continuous integer
  // index into the allowed values, so keyboard and touch share the same limits.
  function field(id,label,unit,min,max,stage=false) {
    const row=el('div','oe-field'),range=el('input'),value=el('output')
    const minus=btn(label+'を減らす',null,()=>change(-1),'',true)
    const plus=btn(label+'を増やす',null,()=>change(1),'',true)
    minus.textContent='−';plus.textContent='＋'
    range.type='range';range.min='0';range.step='1';range.setAttribute('aria-label',label)
    range.dataset.field=id
    row.append(el('span','',label),range,minus,value,plus)
    $(stage?'.oe-level-fields':'.oe-seg-fields').append(row)
    let options=[]
    function apply(n,groupId){
      if(n===undefined)return
      edit((d,s)=>{
        if(stage)d[id]=n
        else{
          s[id]=n
          if(id==='x')s.width=Math.min(s.width,10-2*Math.abs(n))
          if(id==='width'){
            const limit=Math.floor((10-n)/2)
            s.x=clamp(s.x,-limit,limit)
          }
        }
      },{field:groupId})
    }
    function change(by){apply(options[Number(range.value)+by])}
    range.oninput=()=>apply(options[Number(range.value)],id)
    range.onchange=()=>{group=null}
    fields[id]=()=>{
      const part=course.segments[index],s=selected()
      row.hidden=(id==='rise'&&!climbing(s.kind))||(id==='speed'&&s.kind!=='escalator')
      if(row.hidden)return
      let low=min,high=max
      if(id==='rise'){
        low=Math.max(min,-part.y0,-Math.floor(s.length/2));high=Math.min(max,24-part.y0,Math.floor(s.length/2))
      }
      if(id==='length'){
        low=Math.max(min,48-course.goal+s.length);high=Math.min(max,288-course.goal+s.length)
      }
      options=[]
      for(let k=low;k<=high;k++)if(k!==0||!['speed','rise'].includes(id))options.push(k)
      const n=(stage?draft:s)[id],at=options.indexOf(n)
      range.max=String(options.length-1);range.value=String(at)
      const label=id==='x'?(n>0?'右'+n:n<0?'左'+(-n):'中央'):((id==='rise'||id==='speed')?signed(n):n)
      value.textContent=label+(id==='x'&&!n?'':unit)
      range.setAttribute('aria-valuetext',value.textContent)
      minus.disabled=at<=0;plus.disabled=at>=options.length-1;range.disabled=options.length<2
    }
  }
  field('length','長さ',' m',8,48)
  field('rise','高低差',' m',-12,12)
  field('speed','運転速度',' m/s',-4,4)
  field('width','終点幅',' m',4,10)
  field('x','横ずれ',' m',-3,3)
  field('quota','討伐目標',' 体',1,30,true)
  field('limit','制限時間',' 秒',40,180,true)
  field('gap','敵の間隔',' m',5,12,true)

  function render() {
    course=compileCourse(draft)
    root.style.setProperty('--tint',themes[draft.theme].accent)
    if(document.activeElement!==name)name.value=draft.name
    $('#editorName').replaceChildren(el('span','',draft.name),icon('pen'))
    const peak=Math.max(...course.segments.map(s=>s.y1))
    $('.oe-stats').replaceChildren(...[['全長',course.goal,'m'],['最高点',peak,'m'],['討伐',draft.quota,'体'],['制限',draft.limit,'秒']].map(([title,n,unit])=>{
      const stat=el('span','',title)
      stat.append(el('b','',n),unit);return stat
    }))
    backward.disabled=!undo.length;forward.disabled=!redo.length
    const len=draft.segments.length,s=selected(),p=course.segments[index]
    here.hidden=!index;$('.oe-hint').hidden=!!index
    tools[0].disabled=index===0;tools[1].disabled=index===len-1
    tools[2].disabled=tools[4].disabled=len>=24||course.goal>280
    tools[3].disabled=len===1||course.goal-s.length<48
    tools[4].title=tools[4].disabled?'上限は24区間・全長288 m':'選択した区間の後ろに追加'
    tools[3].title=tools[3].disabled?'最短の全長は48 m':'削除'
    $('.oe-toolbar strong').textContent='区間 '+num(index+1)+' / '+num(len)
    for(const [i,seg] of draft.segments.entries()){
      const b=strip.children[i]||btn('',null,()=>choose(i),'oe-tile')
      const title=num(i+1)+' '+kinds[seg.kind]+' '+seg.length+' m'
      if(b.title!==title){
        b.title=title;b.setAttribute('aria-label',title)
        b.replaceChildren(el('b','',num(i+1)),icon(seg.kind),el('span','',kinds[seg.kind]),el('small','',seg.length+' m'))
      }
      b.setAttribute('aria-pressed',i===index)
      if(!b.parentNode)strip.append(b)
    }
    while(strip.children.length>len)strip.lastChild.remove()
    $('.oe-edge').replaceChildren(el('b','','区間 '+num(index+1)),el('span','',p.start+' → '+p.end+' m'),el('span','','高さ '+p.y0+' → '+p.y1+' m'))
    for(const b of $('.oe-kinds').children)b.setAttribute('aria-pressed',b.dataset.kind===s.kind)
    for(const b of $('.oe-gates').children)b.setAttribute('aria-pressed',b.dataset.gate===s.gate)
    Array.from($('.oe-themes').children).forEach((b,i)=>b.setAttribute('aria-pressed',i===draft.theme))
    for(const fn of Object.values(fields))fn()
    $('.oe-parts .oe-desc').textContent=s.kind==='escalator'?
      (s.speed>0?'前進':'逆走')+'運転。赤で止まっていても足場が動きます。'+(s.speed<0?'進むには逆らって走りましょう。':''):
      s.gate!=='none'?'区間の中ほどに障害物を置きます。空いた側を通りましょう。':
      s.kind==='boost'?'加速する区間です。次の区間の障害物に注意。':
      '横ずれは終点の中心位置です。幅と横ずれは道の端に収まるよう連動します。'
    $('.oe-foot').textContent=stored?'このブラウザに下書きを自動保存':'自動保存不可 ・ JSON で書き出せます'
    paint()
  }

  function download() {
    const url=URL.createObjectURL(new Blob([JSON.stringify(copyStage(draft),null,2)],{type:'application/json'}))
    const a=el('a')
    a.download='oni-'+draft.name.replace(/[<>:"/\\|?*]/g,'_')+'.json'
    a.href=url;a.click();setTimeout(()=>URL.revokeObjectURL(url),30000)
  }
  file.onchange=async()=>{
    const f=file.files?.[0];file.value=''
    if(!f)return
    try{
      if(f.size>65536)throw new Error('ファイルが大きすぎます。64 KB 以下の JSON を選んでください。')
      const raw=JSON.parse(await f.text())
      if(!root.hidden)replace(raw)
    }catch(e){alert(e instanceof SyntaxError?'JSON の形式を確認してください。':e.message,true)}
  }
  const exportButton=btn('JSON 書き出し','download',download)
  const importButton=btn('JSON 読み込み','upload',()=>file.click())
  exportButton.id='editorExport';importButton.id='editorImport'
  $('.oe-options').append(btn('新規作成','plus',()=>replace({...stages[0],name:'新しい街路',segments:stages[0].segments.slice(0,2),quota:6})),importButton,exportButton)
  const backFiles=btn('編集に戻る','close',()=>showFiles(false),'',true)
  $('.oe-book-head').append(backFiles)
  function copies(){
    const raw=loadData(libraryKey)
    if(!Array.isArray(raw))return []
    return raw.flatMap(item=>{
      try{return [copyStage(item)]}catch{return []}
    })
  }
  function save() {
    const records=copies(),current=copyStage(draft)
    // Save a new version instead of overwriting a different layout with the same name.
    const next=records.filter(s=>JSON.stringify(s)!==JSON.stringify(current))
    next.unshift(current)
    if(!saveData(libraryKey,next))return alert('保存できません。ステージ管理から JSON で書き出せます。',true)
    alert('「'+current.name+'」をステージ管理に保存しました。')
  }
  function libraryRow(stage,i,isSaved) {
    const item=el('div','oe-item')
    const button=btn(stage.name,null,()=>replace(stage))
    button.style.setProperty('--dot',themes[stage.theme].accent)
    button.prepend(el('b','',num(i+1)))
    button.append(el('small','',total(stage)+' m  /  '+stage.segments.length+' 区間'))
    item.append(button)
    if(isSaved)item.append(btn('保存データを削除','delete',()=>{
      if(!confirm('保存した「'+stage.name+'」を削除しますか？'))return
      const next=copies()
      if(JSON.stringify(next[i])!==JSON.stringify(stage)){
        showFiles(true);return alert('保存内容が変更されました。もう一度選んでください。',true)
      }
      next.splice(i,1)
      if(!saveData(libraryKey,next))return alert('削除できませんでした。',true)
      showFiles(true)
    },'',true))
    return item
  }
  function showFiles(visible){
    $('.oe-files').hidden=!visible
    $('.oe-shell').inert=visible
    if(!visible){library.focus({preventScroll:true});return}
    const records=copies()
    $('.oe-saved').replaceChildren(...(records.length?records.map((s,i)=>libraryRow(s,i,true)):[el('small','','編集画面の「保存」で、ここに追加できます。')]))
    $('.oe-presets').replaceChildren(...stages.map((s,i)=>libraryRow(s,i,false)))
    backFiles.focus({preventScroll:true})
  }
  root.onkeydown=e=>{
    if(e.isComposing)return
    if(e.key==='Escape'&&!$('.oe-files').hidden){e.stopPropagation();e.preventDefault();showFiles(false);return}
    if((e.ctrlKey||e.metaKey)&&$('.oe-files').hidden){
      const k=e.key.toLowerCase()
      if(k==='s'){e.preventDefault();save()}
      if(e.target!==name&&['z','y'].includes(k)){
        e.preventDefault()
        if(k==='y'||e.shiftKey)forward.click();else backward.click()
      }
    }
    if(e.key==='Tab'){
      const area=$('.oe-files').hidden?$('.oe-shell'):$('.oe-files')
      const active=[...area.querySelectorAll('input,button')].filter(b=>!b.disabled&&b.offsetWidth)
      if(e.target===(e.shiftKey?active[0]:active.at(-1))){
        e.preventDefault();(e.shiftKey?active.at(-1):active[0])?.focus()
      }
    }
  }
  function hide(){root.hidden=true;$('.oe-toast').hidden=true;clearTimeout(toastTimer)}
  function close(){
    if(root.hidden)return
    if(!$('.oe-files').hidden)return showFiles(false)
    remember();hide();onClose()
  }
  function resume(){
    if(!draft)return open()
    root.hidden=false;render();reveal()
    play.focus({preventScroll:true})
  }
  function open(stage){
    if(!stage&&draft){showFiles(false);resume();return}
    // Keep the previous autosave one undo away when arriving via a template.
    if(stage&&!draft)try{draft=copyStage(loadData(key))}catch{/* no valid draft */}
    let initial
    try{initial=copyStage(stage||loadData(key))}catch{initial=copyStage(stages[2])}
    if(draft&&stage)commit(initial,Math.max(0,initial.segments.findIndex(s=>s.kind==='escalator')))
    else{
      draft=initial
      index=Math.max(0,draft.segments.findIndex(s=>s.kind==='escalator'))
    }
    root.hidden=false
    showFiles(false);showTab(false);render();switchView(false);reveal()
    quit.focus({preventScroll:true})
  }
  return {open,resume,close}
}

// The map uses course coordinates, including the exact tapered road widths
// and barrier edges. Drawing at native resolution keeps the diagram legible
// on devices where WebGL is unavailable.
function makePreview(canvas){
  const ctx=canvas.getContext('2d')
  const zones=[]
  function paint(course,selected,plan){
    const {width:w,height:h}=canvas.getBoundingClientRect()
    if(!w||!h)return
    const ratio=Math.min(2,devicePixelRatio)
    canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio)
    ctx.setTransform(ratio,0,0,ratio,0,0)
    const color=course.accent
    const compact=w<560
    const grad=ctx.createLinearGradient(0,0,0,h)
    grad.addColorStop(0,'#0a0e17');grad.addColorStop(.6,'#171c2b');grad.addColorStop(1,'#080d16')
    ctx.fillStyle=grad;ctx.fillRect(0,0,w,h)
    function line(pts,ink,weight=1){
      ctx.beginPath()
      for(const p of pts)ctx.lineTo(...p)
      ctx.strokeStyle=ink;ctx.lineWidth=weight;ctx.stroke()
    }
    function face(pts,ink){
      ctx.beginPath()
      for(const p of pts)ctx.lineTo(...p)
      ctx.closePath();ctx.fillStyle=ink;ctx.fill()
    }
    function label(msg,[x,y],ink='#ddd',size=11,align='center'){
      ctx.font='bold '+size+'px Arial,sans-serif';ctx.textAlign=align;ctx.textBaseline='middle'
      ctx.fillStyle=ink;ctx.fillText(msg,x,y)
    }
    // A low skyline and a light, theme-coloured moon.
    const r=Math.min(w*.101,h*.169),cx=w*.74,cy=h*.36
    const halo=ctx.createRadialGradient(cx,cy,0,cx,cy,r*3)
    halo.addColorStop(0,color+'39');halo.addColorStop(1,color+'00')
    ctx.fillStyle=halo;ctx.fillRect(0,0,w,h)
    ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.fillStyle=color+'42';ctx.fill()
    for(let j=0;j<2;j++)for(let i=-2;i<52;i++){
      const width=w/50,x=(i+j*.4)*width,base=h*(.86-Math.abs(Math.sin(i*27+j*12+1))**3*.295+j*.12)
      ctx.fillStyle=j?'#080d18':'#0b101dc9';ctx.fillRect(x,base,width-1,h-base)
      for(let z=base+6;z<h;z+=8){
        if(Math.cos(i*115+z)>-.13){ctx.fillStyle=color+'20';ctx.fillRect(x+3,z,width*.26,2)}
      }
    }
    const margin=Math.min(w*.094,65),run=w-margin*2
    const peak=Math.max(9,...course.segments.map(s=>s.y1))
    const scaleX=run/course.goal
    const sy=(compact?.315:.365)*h/peak
    const base=h*(plan?.51:.62)+(plan?0:sy*(peak-9)*.30)
    const slope=plan?0:.13*h
    const widthScale=plan?h*.043:Math.min(5.3,h*.0105)
    // Cap horizontal skew at the steepest allowed grade so uphill
    // sections keep a visible surface even on a portrait display.
    const skew=plan?0:-Math.min(2.7,.9*widthScale*scaleX/sy)
    function at(s,x=0,y=0){return [margin+s*scaleX-x*skew,base+(s/course.goal-.5)*-slope+x*widthScale-(plan?0:y*sy)]}
    const step=course.goal<=115?10:course.goal<205?20:40
    for(let i=-10;i<=10;i+=2)line([at(-step,i),at(course.goal+step,i)],'#9cc7fc12')
    for(let s=0;s<=course.goal;s+=step){
      line([at(s,-14),at(s,14)],'#9cc7fc20')
      if(s>0&&course.goal-s>step*.5&&step*scaleX>31)label(s,at(s,plan?6.3:8.6),'#93a8bf',compact?9:11)
    }
    zones.length=0
    function deck(segment,t,edge=0,y=0){
      const {start,length,x0,x1,w0,w1,y0,rise}=segment
      return at(start+t*length,x0+(x1-x0)*t+edge*.5*(w0+(w1-w0)*t),y0+rise*t+y)
    }
    for(const p of course.segments){
      const active=p.index===selected,ink=active?'#ffda91':color
      const pt=(t,x=0,off=0)=>deck(p,t,x,off)
      if(!plan&&Math.max(p.y0,p.y1)>1){
        for(let n=0;n<2;n++){
          const t=n*.5
          line([pt(t,0),pt(t,0,-p.y0-p.rise*t)],'#304055',Math.max(2,w*.005))
          line([pt(t,.58),pt(t,.58,-p.y0-p.rise*t)],'#172b44',Math.max(2,w*.006))
        }
      }
      const a=pt(0,-1),b=pt(1,-1),c=pt(1,1),d=pt(0,1)
      if(!plan)face([c,d,[d[0],d[1]+5],[c[0],c[1]+5]],active?'#a01e30':'#26324b')
      const zone=new Path2D()
      zone.moveTo(...a);zone.lineTo(...b);zone.lineTo(...c);zone.lineTo(...d);zone.closePath()
      zones.push({zone,mid:pt(.5)})
      ctx.fillStyle=active?'#9d2439':'#253045';ctx.fill(zone)
      ctx.fillStyle=ink+(active?'33':'20');ctx.fill(zone)
      line([a,b],ink,active?2.4:1.25);line([c,d],ink,active?2.4:1.25)
      line([a,d],'#effaff80')
      if(p.kind==='stairs'||p.kind==='escalator'){
        const count=Math.max(3,Math.ceil(p.length*scaleX/5))
        for(let j=1;j<count;j++)line([pt(j/count,-.91),pt(j/count,.91)],'#fcefc4a0')
      }else{
        ctx.setLineDash([6,5]);line([pt(0),pt(1)],'#ffffff70');ctx.setLineDash([])
      }
      if(['boost','escalator'].includes(p.kind)){
        const flip=p.speed<0?-1:1
        for(const t of [.37,.54,.71])line([pt(t-flip*.08,-.37),pt(t),pt(t-flip*.08,.37)],p.speed<0?'#ff765d':'#fff7cd',2.2)
      }
      if(p.kind==='tunnel'&&!plan){
        const lift=Math.min(26,h*.064)
        for(const t of [.02,.33,.66,.98]){
          const [u,v]=pt(t,-1),[m,n]=pt(t,1)
          line([[u,v],[u,v-lift],[m,n-lift],[m,n]],ink+'bb',1.6)
        }
      }
      if(p.kind==='bridge'||p.kind==='escalator'){
        for(const side of [-1,1]){
          line([pt(0,side,1),pt(1,side,1)],ink,1.1)
          for(const t of [0,.5,1])line([pt(t,side),pt(t,side,1)],ink+'aa')
        }
      }
    }
    for(const b of course.blocks){
      const x=at(b.s,b.x-b.width/2,b.y),y=at(b.s,b.x+b.width/2,b.y)
      line([x,y],'#150710',8);line([x,y],'#ff383e',5);ctx.setLineDash([3,4]);line([x,y],'#ffe3a2',4);ctx.setLineDash([])
    }
    const end=course.at(course.goal),[gx,gy]=at(course.goal,end.x,end.y)
    const size=compact?9:14
    for(const i of [-1,1])line([[gx+i*size*.6,gy-size*1.56],[gx+i*size*.66,gy]],'#ff4a49',2.7)
    line([[gx-size,gy-size*1.65],[gx+size,gy-size*1.65]],'#ff554d',3.4)
    line([[gx-size*.8,gy-size*1.21],[gx+size*.8,gy-size*1.21]],'#ff554d',2.2)
    const [sx,sy0]=at(0)
    line([[sx,sy0],[sx,sy0-size*1.9]],'#ddf6ff',1.8)
    face([[sx,sy0-size*1.9],[sx+size,sy0-size*1.57],[sx,sy0-size*1.15]],'#ddf6ff')
    if(!compact){label('START',[sx,sy0+40],'#dbdce0');label('GOAL',[gx,gy-38],'#ffd7ce')}
    const p=course.segments[selected],mid=deck(p,.5)
    const height=plan?'':(' / '+p.y1+' m')
    const boxW=(compact?7:8)*(height.length+3)+8
    const x=clamp(mid[0],boxW*.52+5,w-boxW*.52-5)
    const y=clamp(mid[1]-Math.min(62,h*.24),24,h-22)
    line([mid,[x,y]],'#ffd68e',1.4)
    ctx.fillStyle='#ffe2aa';ctx.fillRect(x-boxW/2,y-10,boxW,20)
    label(num(selected+1)+height,[x,y],'#1c1007',compact?10:12)
    ctx.beginPath();ctx.arc(...mid,3.4,0,7);ctx.fillStyle='#ffe2aa';ctx.fill()
  }
  function pick(ev){
    const rect=canvas.getBoundingClientRect(),x=ev.clientX-rect.left,y=ev.clientY-rect.top
    const hit=zones.findIndex(({zone})=>ctx.isPointInPath(zone,x*canvas.width/rect.width,y*canvas.height/rect.height))
    if(hit!==-1)return hit
    return zones.reduce((best,{mid},i)=>Math.abs(mid[0]-x)<Math.abs(zones[best].mid[0]-x)?i:best,0)
  }
  return {paint,pick}
}
