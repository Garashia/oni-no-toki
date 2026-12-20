import {game,syllables,grade,GOAL,QUOTA,WHEEL} from './rules.js';
import {createSound} from './audio.js';

const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)];
const panel=$('#panel'),sound=createSound();
const score=n=>String(n).padStart(6,'0');
const read=(k,d)=>{try{return localStorage.getItem('oni1-'+k)||d}catch{return d}};
const store=(k,v)=>{try{localStorage.setItem('oni1-'+k,v)}catch{/* private browsing */}};
let best=Number(read('best',0)), muted=read('silent','0')==='1';
let g,stage,view,mode='home',sheet='',last=0,drag=0,busy=false,tipUntil=0;
let keys=new Set(),queue=new Set(),stick={x:0,z:0},touch=new Map();
const line=syllables.map(letter=>{
  const el=document.createElement('span');el.textContent=letter;$('#line').append(el);return el;
});
for(let i=0;i<45;i++){
  const m=document.createElement('i');
  m.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*115+'%;animation-delay:-'+Math.random()*13+'s;animation-duration:'+(5+Math.random()*7)+'s;width:'+(1+Math.random()*5)+'px;height:'+(1+Math.random()*2)+'px';
  $('#motes').append(m);
}
$('#best').textContent=score(best);
function soundIcon(){
  const button=$('#sound');sound.setMuted(muted);
  button.querySelector('use').setAttribute('href',muted?'#mute':'#volume');
  button.title=muted?'音を出す':'音を消す';button.setAttribute('aria-label',button.title);
}
soundIcon();
$('#sound').onclick=()=>{sound.unlock();muted=!muted;soundIcon();store('silent',muted?'1':'0');if(!muted)sound.play('select')};
if(!document.fullscreenEnabled)$('#full').hidden=true;
$('#full').onclick=async()=>{
  try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
  catch{$('#full').hidden=true}
};
document.addEventListener('fullscreenchange',()=>{
  $('#full use').setAttribute('href',document.fullscreenElement?'#reduce':'#expand');
  $('#full').title=document.fullscreenElement?'全画面を終了':'全画面';
  $('#full').setAttribute('aria-label',$('#full').title);
});
function explain(title,text){
  $('#info').textContent=text;dialog('issue',title,'NOTICE');
}
function dialog(id,title,label){
  sheet=id;
  for(const section of ['manual','selectAvatar','pauseMenu','summary','issue'])$('#'+section).hidden=section!==id;
  $('.eyebrow').textContent=label;$('#heading').textContent=title;
  $('#closePanel').hidden=id==='summary';
  if(!panel.open)panel.showModal();
  panel.scrollTop=0;
  if(id==='pauseMenu')$('#resume').focus({preventScroll:true});
  if(id==='summary')$('#summary .retry').focus({preventScroll:true});
}
function dismiss(){
  if(sheet==='manual'&&mode==='pause')return pause();
  if(sheet==='pauseMenu')return resume();
  if(sheet==='summary')return home();
  sheet='';panel.close();
}
panel.oncancel=e=>{e.preventDefault();dismiss()};
panel.onclick=e=>{
  if(e.target!==panel)return;
  const r=panel.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss();
};
$('#closePanel').onclick=$('#got').onclick=dismiss;
$('#guide').onclick=$('#pauseGuide').onclick=()=>{sound.unlock();sound.play('select');dialog('manual','遊び方','HOW TO PLAY')};
const engine=()=>import('./view.js').then(m=>view=m);
const unsupported='ゲームの描画を開始できませんでした。通信状態を確認して、ブラウザを再読み込みしてください。';
$('#avatar').onclick=async()=>{
  if(busy)return;
  sound.unlock();sound.play('select');
  dialog('selectAvatar','アバター変更','AVATAR');$('#fileMessage').textContent='';
  try{await engine();if(sheet==='selectAvatar')view.preview(0)}catch(e){console.error(e);explain('表示エラー',unsupported)}
};
let pointer=null;
$('#portrait').onpointerdown=e=>{pointer=e.clientX;e.currentTarget.setPointerCapture(e.pointerId)};
$('#portrait').onpointermove=e=>{if(pointer!==null){drag+=(e.clientX-pointer)*.016;pointer=e.clientX}};
$('#portrait').onlostpointercapture=()=>pointer=null;
$('#openFile').onclick=()=>$('#model').click();
$('#model').onchange=e=>{const f=e.target.files?.[0];if(f)load(f);e.target.value=''};
$('#resetModel').onclick=()=>load(null);
$('#vita').onclick=()=>load('vita');
async function load(file){
  if(busy)return;busy=true;
  const note=$('#fileMessage');note.textContent='読み込み中…';
  $('#openFile').disabled=$('#resetModel').disabled=$('#vita').disabled=$('#start').disabled=true;
  try{
    await engine();
    if(file==='vita'){
      const res=await fetch('./vita.vrm.gz');
      if(!res.ok)throw Error('Vita を取得できませんでした。');
      let bytes=await res.arrayBuffer();
      if(new Uint8Array(bytes)[0]===31){
        const pipe=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
        bytes=await new Response(pipe).arrayBuffer();
      }
      file=new File([bytes],'Vita.vrm');
    }
    await view.avatar(file);
    $('#modelName').textContent=file?file.name:'標準の剣士';
    $('#vrmBadge').textContent=file?'VRM ✓':'VRM';note.textContent='';
  }catch(e){note.textContent=e.message||'VRM の読み込みに失敗しました。'}
  finally{busy=false;$('#openFile').disabled=$('#resetModel').disabled=$('#vita').disabled=$('#start').disabled=false}
}
function clear(){
  queue.clear();keys.clear();touch.clear();stick={x:0,z:0};
  $('#stick i').style.transform='';all('[data-act]').forEach(b=>b.classList.remove('down'));
}
function note(text,duration=1.2){
  $('#notice').textContent=text;tipUntil=g.time+duration;
}
function event(name,data,state){
  if(name==='bladeHit')sound.play(name,data);
  else if(name==='kill'){
    if(data.skill==='star')sound.play('starKill');
  }else if(!['swing','hit','heavy'].includes(name)){
    sound.play(name==='volley'?'wheel':name,name==='claw'?data.strike:typeof data==='number'?data:0);
  }
  stage.event(name,data,state);
  if(name==='caught')note('見つかった　−1',1.3);
  if(name==='hurt')note(state.lastDamage==='slam'?'叩きつけ　−1':'被弾　−1',.58);
  if(name==='evade')note('寸前回避',.68);
  if(name==='volley')note('一斉射出',.53);
  if(name==='empty')note('射程内に影がいない',.6);
  if(name==='perfect')note('見切り成功',1.05);
  if(name==='burst')note('一閃',.65);
  if(name==='kill' && state.kills===QUOTA)note('討伐完了　鳥居へ走れ',1.6);
  if(name==='stop' && !state.seen)tipUntil=0;
}
async function start(){
  if(busy)return;
  // Leave the outro before closing the dialog. A frame can land while the
  // module import is pending, including on immediate retries.
  mode='loading';busy=true;
  sound.unlock();$('#curtains').classList.remove('end');clear();sheet='';panel.close();
  $('#loading').hidden=false;
  try{
    await engine();stage=view.prepare();
    g=game(event);mode='run';sound.setMode('run');
    document.body.dataset.view='game';$('#hud').hidden=$('#stop').hidden=false;
    note('影を12体斬り、鳥居へ走れ',3.1);
    hud();stage.draw(g,0);last=performance.now();sound.play('start');
    if(document.hidden)pause();
  }catch(e){console.error(e);home();explain('起動エラー',unsupported)}
  finally{busy=false;$('#loading').hidden=true}
}
$('#start').onclick=start;
all('.retry').forEach(b=>b.onclick=start);
function home(){
  clear();$('#curtains').classList.remove('end');mode='home';sheet='';panel.close();sound.setMode('menu');
  document.body.dataset.view='home';$('#hud').hidden=$('#stop').hidden=true;
}
all('.home').forEach(b=>b.onclick=home);
function pause(){
  if(mode!=='run'&&mode!=='pause')return;
  mode='pause';sound.setMode('pause');clear();dialog('pauseMenu','一時停止','PAUSED');
}
function resume(){
  clear();panel.close();sheet='';mode='run';sound.unlock();sound.setMode('run');last=performance.now();
}
$('#stop').onclick=pause;$('#resume').onclick=resume;
window.addEventListener('blur',()=>{clear();if(mode==='run')pause()});
document.addEventListener('visibilitychange',()=>{if(document.hidden && mode==='run')pause()});
function finish(){
  mode='end';clear();$('#hud').hidden=$('#stop').hidden=true;$('#curtains').classList.add('end');sound.setMode('end');
  const win=g.result==='win';
  if(g.score>best){best=g.score;store('best',best);$('#best').textContent=score(best)}
  $('#why').textContent=win?'鳥居をくぐり、鬼の視界から逃れた。':g.result==='timeout'?'夜が明け、封鎖区域に取り残された。':g.lastDamage==='watch'?'鬼に見つかった。赤の間は手裏剣だけが使える。':'影の連撃に倒れた。足元の輪が重なる直前に疾走でかわせ。';
  $('#totals').replaceChildren();
  for(const [label,value] of [['走行距離',Math.floor(g.p.s)+' m'],['討伐数',g.kills],['最大連撃',g.best+' HIT'],['手裏剣で討伐',g.starKills],['見切り成功',g.perfects],['寸前回避',g.evades],['得点',score(g.score)]]){
    const row=document.createElement('div'),n=document.createElement('b');n.textContent=value;
    row.append(label,n);$('#totals').append(row);
  }

}
function hud(){
  const p=g.p;
  $('#points').textContent=score(g.score);
  all('#life i').forEach((el,j)=>el.classList.toggle('lost',j>=p.hp));
  const seconds=Math.ceil(g.remaining);
  $('#clock').textContent='0'+Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
  $('#clock').style.color=seconds<15?'#ff505c':'';
  $('#metres').textContent='残り '+Math.ceil(GOAL-p.s)+' m';
  $('#kills').textContent='影 '+g.kills+' / '+QUOTA;
  $('#kills').style.color=g.kills>=QUOTA?'#8fffee':'';
  const warn=g.warning>0,red=g.watching;
  $('#order').textContent=red?'止まれ':warn?'停止準備':'進め';
  $('#chant').className=red?'watch':warn?'warn':'';
  for(let j=0;j<line.length;j++)line[j].className=red||g.beat>j?'lit':g.beat===j?'now':'';
  $('#meter').style.setProperty('--perfect', (32/g.turn)+'%');
  $('#meter i').style.transform='scaleX('+(red?1:g.clock/g.turn)+')';
  $('#injury').style.opacity=g.flash;
  $('#danger').style.opacity=g.warning;
  $('#charged').hidden=!g.charge;
  const wheel=$('#wheel'),cast=g.wheel>0;
  wheel.hidden=!cast&&(!red||g.seen||g.spent||['fall','down','rise'].includes(p.act));
  if(!wheel.hidden){
    wheel.classList.toggle('active',cast);
    wheel.querySelector('span').textContent=cast?'一斉射出':'旋回手裏剣';
    wheel.querySelector('i').style.transform='scaleX('+(cast?g.wheel/WHEEL:1)+')';
  }
  $('#ambush').hidden=red||!g.enemies.some(e=>e.hp>0&&e.wind>0&&!e.spent&&e.s<p.s-.4);
  const behind=p.s>GOAL-1 && g.kills<QUOTA;
  if(behind&&tipUntil<=g.time&&!red)note('あと '+(QUOTA-g.kills)+' 体倒せ',.4);
  $('#notice').style.opacity=tipUntil>g.time?1:0;
  $('#rank').hidden=g.streak===0;
  $('#rank b').textContent=grade(g.style);$('#rank span').textContent=g.streak;
  $('#rank i').style.transform='scaleX('+Math.max(0,g.comboTime/2.35)+')';
}
const binds={KeyL:'wheel',KeyJ:'slash',KeyK:'launch',Space:'dash',ShiftLeft:'dash',ShiftRight:'dash'};
const moves=['KeyW','ArrowUp','KeyS','ArrowDown','KeyA','ArrowLeft','KeyD','ArrowRight'];
function mark(code){keys.add(code);if(binds[code])queue.add(binds[code])}
window.addEventListener('keydown',e=>{
  if(sheet==='pauseMenu' && e.code==='KeyP'&&!e.repeat){e.preventDefault();resume();return}
  if(panel.open||busy)return;
  if(mode==='home'){
    const list=all('#choices button'),at=list.indexOf(document.activeElement);
    if(['ArrowUp','ArrowDown'].includes(e.code)){
      e.preventDefault();list[at<0?0:(at+(e.code==='ArrowUp'?2:1))%3].focus();
    }else if(e.code==='Enter' && !e.repeat && !document.activeElement.matches('button')){e.preventDefault();start()}
    return;
  }
  if(mode!=='run')return;
  if(e.code==='Escape'||e.code==='KeyP'){e.preventDefault();if(!e.repeat)pause();return}
  if(moves.includes(e.code)||binds[e.code]){e.preventDefault();if(!e.repeat)mark(e.code)}
});
window.addEventListener('keyup',e=>keys.delete(e.code));
$('#world').oncontextmenu=e=>e.preventDefault();
$('#world').onpointerdown=e=>{
  if(mode!=='run'||e.pointerType==='touch'||![0,2].includes(e.button))return;
  const id='mouse'+e.button;binds[id]=e.button===2?'launch':'slash';mark(id);
};
window.addEventListener('pointerup',e=>keys.delete('mouse'+e.button));
for(const b of all('[data-act]')){
  b.onpointerdown=e=>{
    if(mode!=='run')return;
    e.preventDefault();b.setPointerCapture(e.pointerId);touch.set(e.pointerId,b.dataset.act);
    queue.add(b.dataset.act);b.classList.add('down');
  };
  b.onpointerup=b.onpointercancel=b.onlostpointercapture=e=>{touch.delete(e.pointerId);b.classList.remove('down')};
}
const pad=$('#stick');
function move(e){
  const r=pad.getBoundingClientRect(),dx=e.clientX-r.x-r.width/2,dy=e.clientY-r.y-r.height/2;
  const d=Math.hypot(dx,dy),scale=Math.max(d,r.width*.29);
  stick=d<6?{x:0,z:0}:{x:dx/scale,z:-dy/scale};
  pad.firstElementChild.style.transform='translate('+stick.x*r.width*.3+'px,'+(-stick.z*r.width*.3)+'px)';
}
pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);move(e)};
pad.onpointermove=e=>{if(pad.hasPointerCapture(e.pointerId))move(e)};
pad.onlostpointercapture=()=>{stick={x:0,z:0};pad.firstElementChild.style.transform=''};
function input(){
  const has=(...options)=>Number(options.some(k=>keys.has(k)));
  const i={x:stick.x+has('KeyD','ArrowRight')-has('KeyA','ArrowLeft'),z:stick.z+has('KeyW','ArrowUp')-has('KeyS','ArrowDown')};
  for(const k of keys)if(binds[k])i[binds[k]]=true;
  for(const act of [...touch.values(),...queue])i[act]=true;
  queue.clear();return i;
}
function frame(now){
  const dt=Math.max(0,Math.min(.1,(now-last)/1000));last=now;
  if(mode==='run'){
    const i=input(),n=Math.max(1,Math.ceil(dt*90));
    for(let j=0;j<n;j++)g.step(dt/n,i);
    const p=g.p;
    sound.update(dt,{watching:g.watching,warning:g.warning,speed:g.watching?0:p.speed,progress:p.s,wheel:g.wheel,hitstop:g.hitstop,danger:g.danger});
    stage.draw(g,dt);hud();
    if(g.result)finish();
  }else if(mode==='end'&&!sheet){
    const win=g.result==='win';
    g.outro(dt);stage.draw(g,dt);
    if(g.finishTime>=(win?1.1:1.65))
      dialog('summary',win?'生還':g.result==='timeout'?'時間切れ':g.lastDamage==='watch'?'捕獲':'敗北',win?'MISSION CLEAR':'GAME OVER');
  }else if(sheet==='selectAvatar'&&view){
    try{view.preview(dt,drag);drag=0}catch(e){console.error(e);explain('表示エラー',unsupported)}
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
