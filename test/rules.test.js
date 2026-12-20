import test from 'node:test';
import assert from 'node:assert/strict';
import {game,GOAL,LIMIT,HP,QUOTA,grade} from '../src/rules.js';

const still={x:0,z:0};
const attack={x:0,z:1,slash:true};
const step=(state,n,keys=still)=>{for(let i=0;i<n;i++)state.step(.01,keys)};
function atStop(){
  const s=game();s.clock=s.turn-.005;s.step(.01);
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
test('Launch, air attack and evasive dash work',()=>{
  const s=game();s.enemies[0].s=2;
  step(s,1,{...still,launch:true});assert.ok(s.enemies[0].vy>0 && s.p.vy>0);
  step(s,60,{...still,slash:true});assert.ok(s.kills>0);assert.equal(s.streak,2);
  step(s,15,{...still,dash:true});assert.ok(s.p.inv>0 && s.p.s>2);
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
