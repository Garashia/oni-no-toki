import test from 'node:test';
import assert from 'node:assert/strict';
import {game,GOAL,LIMIT,HP,QUOTA,grade,strikes,WHEEL} from '../src/rules.js';

const still={x:0,z:0};
const attack={x:0,z:1,slash:true};
const step=(state,n,keys=still)=>{for(let i=0;i<n;i++)state.step(.01,keys)};
function until(s,condition,keys=still){
  for(let i=0;i<600&&!condition()&&!s.result;i++)s.step(.01,keys);
  assert.ok(condition(),`Expected ${condition} within six seconds`);
}
function atStop(onEvent){
  const s=game(onEvent);s.clock=s.turn-.005;s.step(.01);
  assert.ok(s.watching);return s;
}
test('A held input during a watch costs exactly one life, including when invincible',()=>{
  const s=atStop();s.p.inv=1;s.p.act='dash';
  step(s,110,attack);assert.equal(s.p.hp,HP-1);assert.ok(s.seen);assert.equal(s.p.s,0);
  step(s,100);assert.equal(s.charge,false);
});
test('A released action freezes airborne characters and combo time without a penalty',()=>{
  const s=atStop();s.p.y=.5;s.p.vy=1;s.p.act='launch';s.comboTime=1.2;
  const initial=structuredClone([s.p,s.enemies]);step(s,125);
  assert.deepEqual([s.p,s.enemies],initial);assert.equal(s.comboTime,1.2);assert.equal(s.p.hp,HP);
});
test('Perfect stop rewards the next attack only, while an early stop is safe',()=>{
  for(const t of [.21,.62]){
    const events=[],s=game(k=>events.push(k));s.clock=s.turn-t;
    step(s,1,attack);step(s,Math.round(100*t)+189);
    assert.equal(s.charge,t<.32);assert.equal(s.p.hp,HP);
    step(s,110,attack);assert.equal(events.filter(k=>k==='burst').length,t<.32?1:0);assert.equal(s.charge,false);
  }
});
test('Launch waits for contact, then permits an air attack and a dash',()=>{
  const s=game();s.enemies[0].s=2;
  step(s,1,{...still,launch:true});
  step(s,15);
  assert.equal(s.p.act,'launch');assert.equal(s.p.vy,0);assert.equal(s.enemies[0].vy,0);
  step(s,1);
  assert.ok(s.enemies[0].vy>0 && s.p.vy>0);
  until(s,()=>s.kills===1,{...still,slash:true});
  assert.ok(s.p.y>0);assert.equal(s.streak,2);
  until(s,()=>s.hitstop===0);
  step(s,15,{...still,dash:true});assert.ok(s.p.inv>0 && s.p.s>2);
});

test('Holding slash chains two cuts and a later spinning finisher at their animation contacts',()=>{
  const swings=[];
  const s=game((name,data,state)=>{
    if(name==='swing')swings.push({combo:data.combo,phase:1-state.p.left/state.p.duration});
  });
  until(s,()=>swings.length===3,{slash:true});
  assert.deepEqual(swings.map(hit=>hit.combo),[0,1,2]);
  for(const {combo,phase} of swings){
    const contact=combo===2?.45:.32;
    assert.ok(phase>=contact && phase<contact+.034);
  }
});

test('During a watch, the three shuriken orbit, hit nearby enemies and home in on a second press',()=>{
  const events=[],s=atStop(name=>events.push(name));
  s.charge=true;
  const [near,far]=s.enemies;
  near.s=.6;far.s=6;
  const player=structuredClone(s.p);
  step(s,1,{wheel:true});
  assert.equal(s.stars.length,3);assert.equal(near.hp,near.max-1);
  assert.ok(s.wheel>0 && s.wheel<=WHEEL);
  const angle=s.stars[0].a;
  step(s,18,{wheel:true});
  assert.ok(s.stars[0].a>angle);
  assert.ok(s.stars.every(b=>b.target===null && Math.hypot(b.x,b.s)>1));
  assert.equal(events.includes('volley'),false);
  step(s,1);step(s,1,{wheel:true});
  assert.equal(s.wheel,0);assert.ok(s.stars.some(b=>b.target===far));
  until(s,()=>s.stars.length===0);
  assert.equal(s.starKills,2);assert.equal(s.kills,2);
  assert.deepEqual(events.filter(e=>['wheel','starhit','volley'].includes(e)),['wheel','starhit','volley']);
  assert.equal(s.seen,false);assert.equal(s.watching,true);
  assert.deepEqual(s.p,player);assert.equal(s.charge,true);
  until(s,()=>!s.watching);
  step(s,1,{slash:true});
  assert.equal(s.charge,false);assert.ok(events.includes('burst'));
});

test('Wheel requires a fresh press, and only one set can be summoned per watch',()=>{
  const events=[],s=game(name=>events.push(name));
  const press=()=>{step(s,1);step(s,1,{wheel:true})};
  s.clock=s.turn-.025;
  step(s,5,{wheel:true});
  assert.ok(s.watching);assert.equal(s.spent,false);
  assert.equal(s.stars.length,0);
  press();assert.equal(s.spent,true);
  press();until(s,()=>s.stars.length===0);
  press();assert.equal(s.stars.length,0);
  assert.equal(events.filter(e=>e==='wheel').length,1);
  until(s,()=>!s.watching);
  s.clock=s.turn-.005;step(s,1);
  assert.equal(s.spent,false);
  press();assert.equal(s.stars.length,3);
  assert.equal(events.filter(e=>e==='wheel').length,2);
});

test('A real hit pauses both fighters and their motion timers, then releases the knockback',()=>{
  const s=game(),foe=s.enemies[0];foe.s=2;
  until(s,()=>s.hitstop>0,attack);
  assert.ok(foe.hp<foe.max && foe.vs>0);
  const snapshot=()=>[s.p,s.enemies,s.motion,s.clock,s.comboTime];
  const before=structuredClone(snapshot()),duration=s.hitstop;
  s.step(duration/2,attack);
  assert.deepEqual(snapshot(),before);
  s.step(duration/2,attack);
  assert.equal(s.hitstop,0);assert.deepEqual(snapshot(),before);
  step(s,1,attack);
  assert.ok(s.p.s>before[0].s && foe.s>before[1][0].s && s.motion>before[2]);
});

test('The first two enemy strikes cause recoil, the third knocks the player down and permits recovery',()=>{
  const blows=[],events=[];
  const s=game((name,data)=>{
    if(name==='claw')blows.push(data.strike);
    if(['fall','ground','rise'].includes(name))events.push(name);
  });
  s.p.s=6;s.enemies.splice(1);
  for(let i=1;i<=3;i++){
    until(s,()=>blows.length===i);
    assert.equal(s.p.hp,HP-i);
    assert.equal(s.p.act,i===3?'fall':'hurt');
  }
  assert.deepEqual(blows,[0,1,2]);assert.equal(s.lastDamage,'slam');
  const start=s.p.s;
  until(s,()=>s.p.grounded,attack);
  assert.equal(s.p.act,'fall');assert.ok(s.p.s<start);
  until(s,()=>s.p.act==='down',attack);
  until(s,()=>s.p.act==='rise',attack);
  until(s,()=>s.p.act==='idle');
  assert.deepEqual(events,['fall','ground','rise']);
  assert.equal(s.p.hp,HP-3);
  step(s,1,{z:1});assert.equal(s.p.act,'run');
});

test('Defeat completes a single fall in the outro and holds the down pose',()=>{
  for(const reason of ['caught','timeout']){
    const events=[],s=atStop(name=>events.push(name));
    s.p.s=6;s.p.y=1.1;
    if(reason==='caught'){s.p.hp=1;step(s,20,attack)}
    else{s.time=LIMIT-.005;step(s,1)}
    assert.equal(s.result,reason);assert.equal(s.p.act,'fall');
    const score=s.score;
    for(let n=0;n<250;n++)s.outro(.01);
    assert.equal(s.p.act,'down');assert.equal(s.p.grounded,true);
    assert.equal(s.p.y,0);assert.ok(s.p.s<6);
    assert.deepEqual(events.filter(e=>['fall','ground','rise','lose'].includes(e)),['fall','lose','ground']);
    step(s,40,attack);
    assert.equal(s.p.act,'down');assert.equal(s.result,reason);assert.equal(s.score,score);
  }
});

test('A perfect dash requires an imminent, unspent strike within reach',()=>{
  for(const [lead,distance,spent,perfect] of [
    [.15,1.5,false,true],[.17,1.5,false,false],[.15,3.5,false,false],[.15,1.5,true,false]
  ]){
    const events=[],s=game(name=>events.push(name));
    const foe=s.enemies[0],a=strikes[0];
    foe.s=distance;foe.wind=a.contact-lead/a.duration;foe.spent=spent;
    step(s,1,{dash:true});
    assert.equal(s.p.act,'dash');
    assert.equal(s.evades,Number(perfect));assert.equal(s.charge,perfect);
    assert.equal(s.slow>0,perfect);assert.equal(s.score,perfect?450:0);
    assert.equal(events.includes('evade'),perfect);
    if(perfect){
      assert.ok(foe.spent);
      step(s,42);
      assert.equal(s.p.hp,HP);assert.equal(s.slow,0);assert.equal(s.evades,1);
    }
  }
});
test('No escape before the quota, enemies still arrive at the gate',()=>{
  const s=game();s.p.s=GOAL;step(s,40);
  assert.equal(s.result,null);assert.ok(s.enemies.length>0);
});
test('Timed run can be won at 30, 60 and 120 Hz',()=>{
  for(const hz of [30,60,120]){
    const s=game();
    for(let i=0;i<hz*(LIMIT+1)&&!s.result;i++)
      s.step(1/hz,s.watching||s.turn-s.clock<.21?still:attack);
    assert.equal(s.result,'win');assert.ok(s.kills>=QUOTA && s.perfects>=1 && s.p.s>=GOAL);
    const final=s.score;step(s,30,attack);assert.equal(s.score,final);
  }
});
test('Time and capture end the game independently',()=>{
  const a=game();a.time=LIMIT-.001;step(a,1);assert.equal(a.result,'timeout');
  const b=atStop();b.p.hp=1;step(b,20,attack);assert.equal(b.result,'caught');
  assert.equal(grade(36),'SSS');
});

test('A missed or dash-cancelled cut never triggers a contact sound',()=>{
  for(const cancel of [false,true]){
    const events=[],s=game(k=>events.push(k));
    if(cancel)s.enemies[0].s=1.5;
    step(s,1,{slash:true});
    if(cancel)step(s,1,{dash:true});
    step(s,34);
    assert.ok(events.includes('slash'));
    assert.equal(events.includes('swing'),!cancel);
    assert.equal(events.includes('bladeHit'),false);
  }
});

test('A mix of kills and wounds has a single contact cue in sync with hitstop',()=>{
  const hits=[],s=game((key,cue,state)=>{
    if(key==='bladeHit')hits.push({...cue,hold:state.hitstop});
  });
  s.enemies.splice(2);
  Object.assign(s.enemies[0],{s:1.5,hp:1});
  Object.assign(s.enemies[1],{s:1.75,x:1.25,hp:2});
  step(s,1,{slash:true});
  assert.equal(hits.length,0);
  step(s,16);
  assert.equal(hits.length,1);
  const hit=hits[0];
  assert.equal(hit.hits,2);assert.equal(hit.kills,1);
  assert.ok(hit.pan>0);assert.equal(hit.freeze,hit.hold);assert.equal(hit.freeze,.084);
});

test('Three attacks report their distinct timings and shuriken kills stay separate',()=>{
  const hits=[],skills=[],s=game((key,cue)=>{
    if(key==='bladeHit')hits.push([cue.combo,cue.freeze]);
    if(key==='kill')skills.push(cue.skill);
  });
  Object.assign(s.enemies[0],{s:1.32,hp:4});
  until(s,()=>s.kills>0,{slash:true});
  assert.deepEqual(hits,[[0,.064],[1,.064],[2,.121]]);
  assert.deepEqual(skills,['slash']);
  const t=atStop((key,cue)=>{
    if(key==='bladeHit')hits.push(cue);
    if(key==='kill')skills.push(cue.skill);
  });
  Object.assign(t.enemies[0],{s:1.5,hp:1});
  step(t,70,{wheel:true});
  assert.equal(hits.length,3);assert.deepEqual(skills,['slash','star']);
});
