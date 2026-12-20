// Course coordinates are metres. x and width are the centre and full width
// at the END of a section. The next section inherits the exact same seam.
export const themes=[
  ['赤月','#ff586b'],['蒼天','#50def8'],['黄昏','#ffba53'],['藤霞','#bf94ff'],
  ['深緑','#57ebac'],['氷雨','#b4eaff'],['極彩','#ff6ad7'],['焔','#ff7745'],['日蝕','#ffda77']
].map(([name,accent])=>({name,accent}));
export const kinds={road:'街路',slope:'坂道',stairs:'階段',bridge:'高架橋',escalator:'エスカレーター',boost:'加速帯',tunnel:'トンネル'};
const elevated=['slope','stairs','escalator'];
const gates=['none','left','center','right'];
function check(test,message){if(!test)throw new Error(message)}
function integer(value,min,max,label){
  check(Number.isInteger(value)&&value>=min&&value<=max,label+'は'+min+'〜'+max+'の整数で指定してください。');
  return value;
}
// Rebuild from an allowlist. Shared files never supply HTML, executable logic
// or trusted record IDs. Only built-in templates have a campaign ID.
export function validateStage(raw){
  check(raw&&typeof raw==='object','ステージの形式が違います。');
  const name=typeof raw.name==='string'?raw.name.trim():'';
  check(name&&[...name].length<=20&&!/[\u0000-\u001f\u007f]/u.test(name),'ステージ名は1〜20文字で入力してください。');
  const theme=integer(raw.theme,0,8,'景色'),quota=integer(raw.quota,1,30,'討伐数');
  const limit=integer(raw.limit,40,180,'制限時間'),gap=integer(raw.gap,5,12,'敵の間隔');
  check(Array.isArray(raw.segments)&&raw.segments.length>0&&raw.segments.length<=24,'区間は1〜24個にしてください。');
  let total=0,alt=0;
  const segments=raw.segments.map((a,i)=>{
    const prefix='区間 '+(i+1)+'　';
    check(a&&typeof a==='object'&&typeof a.kind==='string'&&Object.hasOwn(kinds,a.kind),prefix+'種類を選択してください。');
    const {kind,gate}=a;
    const length=integer(a.length,8,48,prefix+'長さ');
    const rise=integer(a.rise,-12,12,prefix+'高低差');
    const x=integer(a.x,-3,3,prefix+'中心位置'),width=integer(a.width,4,10,prefix+'道幅');
    const speed=integer(a.speed,-4,4,prefix+'速度');
    check(Math.abs(x)+width/2<=5,prefix+'道が街路の外にはみ出しています。幅か中心位置を調整してください。');
    check(gates.includes(gate),prefix+'障害物の位置が無効です。');
    check(elevated.includes(kind)?rise!==0:rise===0,prefix+'高低差は坂道、階段、エスカレーターでのみ必須です。');
    check(Math.abs(rise)*2<=length,prefix+'高低差を長さの半分以下にしてください。');
    check(kind==='escalator'?speed!==0:speed===0,prefix+'エスカレーターだけにゼロ以外の速度を指定してください。');
    total+=length;alt+=rise;
    check(alt>=0&&alt<=24,prefix+'路面の高さを0〜24 mに収めてください。現在 '+alt+' m');
    return {kind,length,rise,x,width,speed,gate};
  });
  check(total>=48&&total<=288,'全長は48〜288 mにしてください。現在 '+total+' m');
  return {id:0,name,theme,quota,limit,gap,segments};
}
export function compileCourse(raw){
  let s=0,x=0,width=10,y=0;
  const segments=raw.segments.map((part,index)=>{
    const start=s,x0=x,y0=y,w0=width;
    s+=part.length;y+=part.rise;x=part.x;width=part.width;
    return {...part,start,end:s,x0,x1:x,w0,w1:width,y0,y1:y,index,slope:part.rise/part.length};
  });
  const goal=s;
  function at(s){
    const segment=segments.find(t=>t.end>s)||segments.at(-1);
    const k=Math.max(0,Math.min(1,(s-segment.start)/segment.length));
    return {segment,x:segment.x0+(segment.x1-segment.x0)*k,width:segment.w0+(segment.w1-segment.w0)*k,
      y:segment.y0+segment.rise*k,slope:s<0||s>=goal?0:segment.slope};
  }
  const blocks=[];
  for(const seg of segments)if(seg.gate!=='none'){
    const s=seg.start+seg.length*.5,base=at(s),center=seg.gate==='center';
    const width=base.width*(center?.30:.56);
    const x=base.x+(center?0:(seg.gate==='left'?-1:1)*(base.width-width)*.5);
    blocks.push({s,x,y:base.y,width,depth:.82,gate:seg.gate,index:seg.index});
  }
  return {...raw,segments,goal,blocks,at,accent:themes[raw.theme].accent};
}
function course(id,name,quota,limit,gap,segments){
  const raw=validateStage({name,theme:id-1,quota,limit,gap,segments});
  return {...raw,id};
}
const section=(kind,length,rise=0,x=0,width=10,gate='none',speed=0)=>({kind,length,rise,x,width,gate,speed});
const r=(l,x=0,w=10,g)=>section('road',l,0,x,w,g);
const b=(l,x=0,w=8,g)=>section('bridge',l,0,x,w,g);
const t=(l,x=0,w=8,g)=>section('tunnel',l,0,x,w,g);
const a=(l,x=0,w=8,g)=>section('boost',l,0,x,w,g);
const e=(l,h,s,x=0,w=6)=>section('escalator',l,h,x,w,'none',s);
const h=(l,y,x=0,w=8,g)=>section('slope',l,y,x,w,g);
const k=(l,y,x=0,w=8,g)=>section('stairs',l,y,x,w,g);
export const stages=[
  course(1,'百鬼通り',12,90,7,[r(40),r(40),r(40),r(40)]),
  course(2,'蒼天歩廊',12,100,8,[
    r(16),h(22,7,-1,7),b(24,2,6,'left'),b(18,0,6),h(18,-5,0,8),t(22,-1,8,'right'),k(12,-2),r(20)]),
  course(3,'黄昏駅',13,100,7,[
    r(12),e(24,9,3),t(20,0,9),b(16,-2,6,'right'),e(18,-6,2,1,6),a(18),e(20,7,4),b(18,0,8),k(22,-10),r(14)]),
  course(4,'藤霞回廊',14,110,7,[
    t(16),k(14,5,1,6),b(18,2,5,'center'),h(16,6,-1,6),t(20,-2,6,'right'),h(24,-9,1,6),a(14),k(12,4),b(18,0,9,'left'),h(16,-6),r(12)]),
  course(5,'翠嶺大橋',15,115,7,[
    r(12),h(30,12,1,6),b(14,2,5),e(18,8,2,0,5),b(20,-3,4,'right'),b(18,3,4),b(22,-2,6,'left'),e(20,-8,3),h(24,-10,0,7),k(8,-2),r(14)]),
  course(6,'氷雨高架',16,120,7,[
    k(14,4),a(16,2,6),e(24,8,-2,1,6),b(18,-1,6,'center'),t(22,-2,6),e(20,-8,3),a(16),e(20,7,-3,-2,6),t(16,0,8,'right'),h(26,-11),r(18)]),
  course(7,'極彩電街',18,125,6,[
    r(10),a(16),e(24,10,4,-1,8),a(16,1,7),b(20,0,8,'left'),e(16,-6,-2),t(20,1,7,'right'),k(18,7,-1,6),a(14),b(20,2,6,'center'),e(24,-11,3),r(16)]),
  course(8,'焔の参道',19,135,6,[
    r(12),k(22,10,1,6),t(18,0,7,'center'),k(16,7,-1,6),b(16,-2,5,'right'),h(18,-8,1,6),e(24,9,-3,1,7),b(20,2,5,'left'),k(16,-7,0,7),e(20,-7,4),a(18,-1,8),b(18,1,7,'center'),h(12,-4),r(14)]),
  course(9,'日蝕楼',22,150,6,[
    r(10),e(24,10,3),b(16,-2,6,'right'),k(20,8,0,6),t(16,2,5,'left'),h(20,-9,-1,7),a(12),e(18,7,-3,1,6),b(20,-2,4,'center'),e(24,-10,3),t(16,0,8,'right'),k(16,6,1,6),a(12),h(18,8,-1,6),b(16,2,6,'left'),e(12,4,2),b(16,0,10)])
];
