import test from 'node:test';
import assert from 'node:assert/strict';
import {compileCourse,stages,validateStage} from '../src/courses.js';
import {game,GOAL,QUOTA,LIMIT} from '../src/rules.js';

const section=options=>({...stages[0].segments[0],length:12,...options});
const custom=first=>({...stages[0],id:0,quota:3,limit:48,
  segments:[section(first),section(),section(),section()]});
function run(g,frames,input={}){
  for(let i=0;i<frames;i++)g.step(.01,input);
}

test('Nine routes round-trip as custom files with continuous joints',()=>{
  assert.deepEqual(stages.map(s=>s.id),[1,2,3,4,5,6,7,8,9]);
  for(const stage of stages){
    const copy=validateStage(JSON.parse(JSON.stringify(stage)));
    assert.deepEqual(copy,{...stage,id:0});
    const course=compileCourse(copy);
    let s=0,y=0;
    for(const part of copy.segments){
      s+=part.length;y+=part.rise;
      const point=course.at(s);
      assert.deepEqual([point.x,point.y,point.width],[part.x,y,part.width]);
    }
    assert.equal(s,course.goal);
  }
});

test('Imported data cannot supply an ID, injected properties or invalid terrain',()=>{
  const valid=custom({kind:'escalator',rise:6,speed:-4});
  assert.deepEqual(validateStage({...valid,id:9,goal:1}),valid);
  for(const patch of [{name:''},{limit:0},{gap:NaN},{quota:1.2},{segments:[]},{segments:[null]}])
    assert.throws(()=>validateStage({...valid,...patch}));
  for(const patch of [{kind:'toString'},{x:3},{gate:'open'},{length:8},{speed:1},{rise:1},
    {kind:'stairs',rise:-1},{kind:'slope',rise:7},{kind:'escalator',rise:3,speed:0}])
    assert.throws(()=>validateStage(custom(patch)));
});

test('Default goals are unchanged; an edited route uses its own length, quota and clock',()=>{
  const {course}=game();
  assert.deepEqual([course.goal,course.quota,course.limit],[GOAL,QUOTA,LIMIT]);
  const g=game(undefined,custom());
  assert.equal(g.remaining,48);
  g.p.s=48;g.kills=2;run(g,1);assert.equal(g.result,null);
  g.kills++;run(g,1);assert.equal(g.result,'win');
  const timeout=game(undefined,custom());
  timeout.time=47.999;run(timeout,1);assert.equal(timeout.result,'timeout');
});

test('Only the escalator carries a still player through the red light, in either direction',()=>{
  for(const speed of [-3,0,3]){
    const g=game(undefined,custom({kind:speed?'escalator':'stairs',rise:4,speed}));
    g.p.s=6;g.clock=g.turn-.001;run(g,1);
    const {s,hp}=g.p,t=g.beltTime;
    run(g,50);
    assert.ok(g.watching&&!g.seen&&g.p.hp===hp);
    assert.ok(Math.abs(g.beltTime-t-.5)<1e-6);
    assert.ok(Math.abs(g.p.s-s-speed*.5)<.01);
  }
});

test('Boost strips accelerate forward movement, edges contain the player and barriers stop dashes',()=>{
  const road=game(undefined,custom()),boost=game(undefined,custom({kind:'boost'}));
  for(const g of [road,boost])run(g,40,{z:1});
  assert.ok(boost.p.s>road.p.s);
  const g=game(undefined,custom({gate:'center',x:1,width:6}));
  g.p.s=4;
  run(g,30,{z:1,dash:true});
  const block=g.course.blocks[0];
  assert.ok(g.p.s<=block.s-block.depth/2-.29);
  run(g,85,{x:1});
  const point=g.course.at(g.p.s);
  assert.ok(g.p.x<=point.x+point.width/2-.29);
  run(g,45,{z:1});assert.ok(g.p.s>6);
});

// Follow the road with directional keys, steer around barricades, stay still
// before the chant ends, cast blades on red and dash against reverse belts.
for(const stage of stages)test('Clear '+stage.name+' using gameplay inputs',()=>{
  const g=game(undefined,stage),{course,p}=g;
  for(let i=0;i<stage.limit*60+1&&!g.result;i++){
    if(g.watching||g.turn-g.clock<.22){
      g.step(1/60,{wheel:g.watching});continue;
    }
    const block=course.blocks.find(b=>b.s>=p.s-1&&b.s<=p.s+6);
    const {x,width}=course.at(block?.s??p.s+1);
    const target=block?x+(block.gate==='right'?-.31:.31)*width:x;
    const steer=Math.abs(target-p.x)<.15?0:Math.sign(target-p.x);
    g.step(1/60,{z:1,x:steer,slash:true,dash:course.at(p.s).segment.speed<0});
  }
  assert.equal(g.result,'win',stage.name+' at '+p.s+' m, '+g.kills+' kills, '+p.hp+' HP');
  assert.ok(g.kills>=stage.quota&&p.s>=course.goal);
});

test('Practice from a selected section starts on its landing, only in custom courses',()=>{
  const stage=validateStage(stages[8]);
  const index=stage.segments.length-1;
  const g=game(undefined,stage,index),entry=g.course.segments[index];
  assert.deepEqual([g.practice,g.p.s,g.p.x],[index,entry.start,entry.x0]);
  assert.ok(g.enemies.every(e=>e.s>g.p.s));
  g.p.s=g.course.goal;run(g,1);assert.equal(g.result,'win');
  for(const config of [game(undefined,stages[8],index),game(undefined,stage,80),game(undefined,stage)]){
    assert.equal(config.p.s,0);
    config.p.s=config.course.goal;run(config,1);assert.equal(config.result,null);
  }
});
