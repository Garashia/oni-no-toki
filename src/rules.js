// World units are metres. +s is forward, and maps to -Z in Three.js.
import {compileCourse,stages} from './courses.js';
export const GOAL=compileCourse(stages[0]).goal, QUOTA=stages[0].quota, LIMIT=stages[0].limit, HP=5;
export const syllables=[...'だるまさんがころんだ'];
export const grade=n=>n>=36?'SSS':n>=26?'SS':n>=17?'S':n>=10?'A':n>=5?'B':n>=2?'C':'D';
export const strikes=[
  {duration:.94, contact:.67, reach:2.18, step:.43, label:'壱'},
  {duration:.63, contact:.54, reach:2.35, step:.65, label:'弐'},
  {duration:1.02,contact:.66, reach:2.8,  step:.95, label:'参'}
];
export const WHEEL=2.6;
const times=[5.4,4.6,4.9,3.8,4.5,3.5,4.1,3.3,3.9,3.4,4.0];
const stops=[1.8,2.25,1.55,2.1,1.7,2.35,1.5];
const clamp=(x,min,max)=>Math.max(min,Math.min(x,max));
const dist=(p,e)=>Math.hypot(p.x-e.x,p.s-e.s);
const falling=p=>['fall','down','rise'].includes(p.act);
const tick=(value,dt)=>Math.max(0,value-dt);
export function game(onEvent=()=>{},stage=stages[0],from=0){
  const course=compileCourse(stage), {goal:GOAL,limit:LIMIT}=course;
  // Only the editor may start at a later section. There the test ends at
  // the gate, even when most of the shadows were in skipped sections.
  const practice=!stage.id&&Number.isInteger(from)&&course.segments[from]?from:0;
  const entry=course.segments[practice], QUOTA=practice?0:course.quota;
  const floor=s=>course.at(s).y;
  const radius=.30;
  const p={x:entry.x0,s:entry.start,y:0,vy:0,face:0,speed:0,hp:HP,inv:0,dashCD:0,act:'idle',left:0,duration:1,combo:0,chain:0,
    pending:null,buffer:null,knockX:0,knockS:0,knockY:0,grounded:false};
  const g={p,course,practice,beltTime:0,blocked:null,enemies:[],time:0,motion:0,remaining:LIMIT,score:0,kills:0,streak:0,style:0,best:0,comboTime:0,
    cycle:0,beat:-1,clock:0,turn:times[0],watching:false,warning:0,seen:false,perfect:false,charge:false,
    perfects:0,result:null,shake:0,flash:0,catchTime:0,hitstop:0,impact:0,heavy:false,impactSide:1,
    stars:[],wheel:0,spent:false,starKills:0,evades:0,slow:0,finishTime:0,danger:0,lastDamage:null};
  const emit=(name,data)=>onEvent(name,data,g);
  let next=p.s+7,serial=0,lastMove=-10,lastSkill='',lastHitAt=-3,wheelHeld=false,previous={};
  function action(name,duration){
    p.act=name;p.left=p.duration=duration;
  }
  function spawn(x,s,hp){
    const id=++serial;
    g.enemies.push({id,x,s,y:0,vy:0,hp,max:hp,hit:0,stun:0,wind:0,recover:.4,speed:0,face:0,
      strike:0,spent:false,dying:0,vx:0,vs:0,starCD:0});
    const e=g.enemies.at(-1);
    e.x+=course.at(s).x;
    constrain(e,s);
  }
  function populate(){
    g.enemies=g.enemies.filter(e=>e.dying<1 && e.s>p.s-8 && e.s<p.s+35);
    const lanes=[0,2,-1.3,1.5,-3,.8,2.8,-.7,0,-2,3,-2.5];
    while(next<p.s+29 && next<=GOAL && g.enemies.length<7){
      const lane=lanes[serial%lanes.length];
      spawn(lane,next,next<50?2:3);
      if(next>22 && serial%3===0)spawn(-lane*.8,next+1.4,2);
      next+=course.gap+(next<28?1:0);
    }
    if(next>GOAL && g.kills<QUOTA && p.s>GOAL-15 && g.enemies.length<3)
      spawn((serial%2?1:-1)*3.9,Math.min(p.s+4,GOAL+1),2);
  }
  populate();
  function end(result){
    if(g.result)return;
    g.result=result;g.stars=[];g.wheel=0;
    if(result==='win'){
      g.score+=500*p.hp+Math.ceil(g.remaining)*65;
      action('idle',1);p.speed=0;p.face=0;
    }else if(!falling(p)||p.act==='rise')knockdown(null);
    emit(result==='win'?'win':'lose',result);
  }
  function impact(duration,strength,heavy,side=1){
    g.hitstop=Math.max(g.hitstop,duration);
    g.shake=Math.max(g.shake,strength);
    g.impact=1;g.heavy=heavy;g.impactSide=side;
  }
  // y is always the actor's height *above* the track. Transitions between
  // sections share a centreline so a moving step can carry a still passenger.
  function constrain(a,oldS){
    let lane=course.at(a.s);
    const edge=lane.width/2-radius;
    a.x=clamp(a.x,lane.x-edge,lane.x+edge);
    for(const b of course.blocks){
      const range=b.depth/2+radius,half=b.width/2+radius;
      if(Math.abs(a.x-b.x)>=half)continue;
      if(oldS<=b.s-range && a.s>b.s-range){
        a.s=b.s-range;
        if(a===p)g.blocked=b;
      }else if(oldS>=b.s+range && a.s<b.s+range){
        a.s=b.s+range;
        if(a===p)g.blocked=b;
      }else if(Math.abs(a.s-b.s)<range){
        const sign=b.gate==='left'?1:b.gate==='right'?-1:a.x>=b.x?1:-1;
        a.x=b.x+sign*(half+.005);
      }
    }
    if(course.blocks.length){
      lane=course.at(a.s);
      a.x=clamp(a.x,lane.x-lane.width/2+radius,lane.x+lane.width/2-radius);
    }
  }
  function displace(x,ds){
    const old=p.s;
    p.x+=x;p.s=clamp(p.s+ds,0,GOAL);
    constrain(p,old);
  }
  function carry(a,dt){
    const here=course.at(a.s);
    if(!here.segment.speed||a.y>.02||a.s>=GOAL)return;
    const old=a.s;
    a.s=clamp(old+dt*here.segment.speed,0,GOAL);
    a.x+=course.at(a.s).x-here.x;
    constrain(a,old);
  }
  function approach(e,dx,ds,d){
    // Shadows go around a roadblock instead of running into it indefinitely.
    for(const b of course.blocks){
      if((p.s-b.s)*(e.s-b.s)>0||Math.abs(e.s-b.s)>4)continue;
      const dir=b.gate==='left'?1:b.gate==='right'?-1:e.x>b.x?1:-1;
      const offset=(b.x+dir*(b.width/2+.52))-e.x;
      if(dir*offset>.015)return [offset,Math.sign(ds)*Math.max(0,Math.abs(e.s-b.s)-.8)];
    }
    return [dx,ds];
  }
  function knockdown(foe){
    action('fall',.62);
    const d=foe?Math.max(.1,dist(p,foe)):1;
    p.knockX=foe?(p.x-foe.x)/d:0;
    p.knockS=foe?(p.s-foe.s)/d:-1;
    p.face=Math.atan2(p.knockX,-p.knockS);
    p.knockY=p.y;p.vy=0;p.grounded=false;p.inv=1.95;
    p.pending=p.buffer=null;p.speed=0;
    emit('fall');
  }
  function tumble(dt){
    const old=p.left;
    p.left=Math.max(0,p.left-dt);
    if(p.act==='fall'){
      const t=1-p.left/.62;
      const easing=v=>1-(1-Math.min(1,v/.78))**3;
      const step=1.6*(easing(t)-easing(1-old/.62));
      displace(step*p.knockX,step*p.knockS);
      p.y=p.knockY*Math.max(0,1-t/.68);
      if(!p.grounded && t>=.68){
        p.grounded=true;g.shake=.2;emit('ground');
      }
      if(!p.left)action('down',.4);
    }else if(p.act==='down' && !p.left && !g.result){
      action('rise',.56);emit('rise');
    }else if(p.act==='rise' && !p.left)action('idle',.01);
  }
  function hurt(watched,foe=null){
    if(!watched && (p.inv>0||falling(p)||p.act==='dash'))return;
    p.hp--;p.chain=0;p.pending=p.buffer=null;
    g.streak=g.comboTime=g.style=0;g.flash=1;g.charge=false;
    const hard=watched||foe?.strike===2||!p.hp;
    g.lastDamage=watched?'watch':hard?'slam':'claw';
    if(watched){g.seen=true;g.catchTime=.86;g.stars=[];g.wheel=0}
    emit(watched?'caught':'hurt');
    impact(hard?.115:.063,hard?.34:.16,hard,foe?.x>p.x?-1:1);
    if(hard)knockdown(foe);
    else{
      p.face=Math.atan2(p.x-foe.x,foe.s-p.s);
      p.inv=.53;p.speed=0;action('hurt',.31);
    }
    if(!p.hp)end('caught');
  }
  function signal(dt,active){
    g.clock+=dt;
    if(!g.watching){
      if(active)lastMove=g.clock;
      const beat=Math.min(9,Math.floor(g.clock*10/g.turn));
      if(beat!==g.beat){g.beat=beat;emit('beat',beat)}
      g.warning=clamp((g.clock-g.turn+1.1)/1.1,0,1);
      if(g.clock>=g.turn){
        g.perfect=lastMove>=g.turn-.32 && !active;
        g.watching=true;g.clock=0;g.warning=1;g.seen=false;g.spent=false;p.buffer=null;
        emit('stop');
      }
    }else{
      if(g.clock>.115 && active && !g.seen)hurt(true);
      if(g.clock>=stops[g.cycle%stops.length] && !g.result){
        g.cycle++;g.clock=0;g.turn=times[1+(g.cycle-1)%(times.length-1)];
        g.watching=false;g.warning=0;g.beat=-1;lastMove=-10;
        if(!g.seen){
          g.score+=100;
          if(g.perfect){g.charge=true;g.perfects++;g.score+=500;emit('perfect')}
        }
        emit('go');
      }
    }
  }
  const nearest=()=>g.enemies.filter(e=>e.hp>0).sort((a,b)=>dist(p,a)-dist(p,b));
  function damage(e,power,skill,push){
    const d=dist(p,e)||1,air=e.y>.15;
    e.hp-=power;e.hit=1;e.wind=0;e.strike=0;e.recover=.45;
    e.stun=skill==='launch'?.77:.39;
    e.vs=push*(e.s-p.s)/d;e.vx=push*(e.x-p.x)/d;
    g.streak++;g.comboTime=2.35;g.best=Math.max(g.best,g.streak);
    g.style+=1+(skill!==lastSkill?1:0)+(air?1:0);
    g.score+=Math.round((100+(e.hp<=0?350:0)+(air?120:0))*(1+Math.min(3,g.style*.07)));
    lastSkill=skill;lastHitAt=g.motion;
    if(e.hp<=0){
      g.kills++;e.dying=.001;e.speed=0;
      if(skill==='star')g.starKills++;
      emit('kill',{...e,skill});
    }else emit(skill==='star'?'starhit':power>1?'heavy':'hit',{...e});
  }
  // The first press casts three independent orbiting blades. A second press
  // commits them to a homing volley. Only the blades advance during a watch.
  function wheelCommand(){
    if(g.wheel>0){
      const targets=nearest().filter(e=>dist(e,p)<18);
      if(!targets.length){emit('empty');return}
      for(const [j,b] of g.stars.entries()){
        b.target=targets[j%targets.length];b.life=.78;
      }
      g.wheel=0;emit('volley');return;
    }
    if(!g.watching||g.spent||g.seen||falling(p))return;
    g.spent=true;g.wheel=WHEEL;
    g.stars=[0,1,2].map(j=>({j,x:p.x,s:p.s,y:floor(p.s)+p.y+1,a:j*2*Math.PI/3,life:WHEEL,target:null}));
    emit('wheel');
  }
  function blades(dt){
    if(!g.stars.length)return;
    g.wheel=tick(g.wheel,dt);
    for(const b of g.stars){
      b.life-=dt;if(b.life<=0)continue;
      if(b.target){
        if(b.target.hp<=0)b.target=nearest().find(e=>dist(b,e)<14);
        if(!b.target){b.life=0;continue}
        const e=b.target,targetY=floor(e.s)+e.y+1,d=Math.hypot(b.x-e.x,b.s-e.s,b.y-targetY);
        const u=Math.min(1,dt*30/(d||1));
        b.x+=(e.x-b.x)*u;b.s+=(e.s-b.s)*u;b.y+=(targetY-b.y)*u;
        if(d<.58){b.life=0;damage(e,2,'star',4)}
      }else{
        const t=WHEEL-g.wheel;
        const r=Math.min(1,t*7)*Math.min(1,g.wheel*6)*(2.05+.48*Math.sin(t*6));
        b.a+=dt*6.2;
        b.x=p.x+Math.cos(b.a)*r;b.s=p.s+Math.sin(b.a)*r;
        b.y=floor(p.s)+p.y+.99+Math.sin(2*b.a+t)*.27;
        for(const e of g.enemies)if(e.hp>0 && e.starCD<=0 && dist(e,b)<1.12 && Math.abs(floor(e.s)+e.y+1-b.y)<1.6){
          e.starCD=.32;damage(e,1,'star',1.8);
        }
      }
    }
    g.stars=g.stars.filter(b=>b.life>0);
  }
  function prepareStrike(skill){
    const launch=skill==='launch',target=nearest()[0];
    p.face=target && dist(p,target)<4.8?Math.atan2(p.x-target.x,target.s-p.s):0;
    p.combo=launch?0:p.chain>0?(p.combo+1)%3:0;
    p.chain=launch?0:.96;
    action(skill,launch?.49:[.3,.315,.485][p.combo]);
    p.pending={skill,burst:g.charge,combo:p.combo,contact:p.combo===2?.45:.32};
    g.charge=false;
    emit(p.pending.burst?'burst':skill,p.combo);
  }
  function connect(){
    const hit=p.pending;
    p.pending=null;
    const {skill,combo,burst}=hit,launch=skill==='launch',finisher=combo===2;
    let hits=0,kills=0,lateral=0,air=false;
    emit('swing',hit);
    for(const e of g.enemies){
      const dx=e.x-p.x,ds=e.s-p.s,d=dist(p,e);
      if(e.hp<=0||d>(burst?7.7:finisher?3.65:3.25))continue;
      if(!burst&&!finisher&&d>1.55&&ds*Math.cos(p.face)-dx*Math.sin(p.face)<0)continue;
      lateral+=dx;
      if(e.y>.15)air=true;
      damage(e,burst?5:finisher||e.y>.15?2:1,skill,burst?14:finisher?9:2.15);
      if(launch){e.vy=7.9;e.y=.08;p.vy=6.9;p.y=.08}
      else if(e.y>.15){e.vy=finisher?-7:3.7;p.vy=finisher?-6:3.4}
      hits++;if(e.hp<=0)kills++;
    }
    if(!hits)return;
    const heavy=burst||finisher||launch;
    impact(burst?.149:finisher?.121:launch?.095:kills?.084:.064,burst?.25:heavy?.16:.082,heavy,combo===1?-1:1);
    // Sparks and score are per enemy. Each swing has only one audible contact,
    // even when a wide arc kills some targets and only staggers others.
    emit('bladeHit',{skill,combo,burst,hits,kills,air,pan:clamp(lateral/hits/5,-.56,.56),freeze:g.hitstop});
  }
  function dash(vx,vs,mag){
    for(const e of g.enemies){
      const a=strikes[e.strike],until=(a.contact-e.wind)*a.duration;
      if(e.wind>0 && !e.spent && until>=0&&until<=.16&&dist(p,e)<=a.reach+.28){
        g.slow=.38;g.evades++;g.charge=true;g.score+=450;
        e.spent=true;emit('evade');break;
      }
    }
    p.pending=p.buffer=null;
    action('dash',.205);p.dashCD=.96;p.inv=.37;p.chain=0;
    p.dx=mag>.1?vx/mag:0;p.ds=mag>.1?vs/mag:1;
    p.face=Math.atan2(-p.dx,p.ds);emit('dash');
  }
  function player(dt,i){
    p.inv=tick(p.inv,dt);p.dashCD=tick(p.dashCD,dt);p.chain-=dt;
    if(falling(p)){tumble(dt);return}
    p.left-=dt;
    const len=Math.hypot(i.x,i.z),mag=Math.min(1,len),amp=Math.max(1,len);
    let vx=i.x/amp,vs=i.z/amp;
    if(p.left<=0)p.act=mag>.04?'run':'idle';
    if((i.dash||p.buffer?.key==='dash')&&p.dashCD<=0&&p.act!=='hurt')dash(vx,vs,mag);
    else if(p.left<=0){
      const next=p.buffer?.key;
      if(next==='launch'||i.launch||next==='slash'||i.slash){
        prepareStrike(next==='launch'||i.launch?'launch':'slash');p.buffer=null;
      }
    }
    if(p.buffer && (p.buffer.ttl-=dt)<=0)p.buffer=null;
    if(p.act==='dash'){vx=p.dx;vs=p.ds}
    if(p.act==='run')p.face=Math.atan2(-vx,vs);
    if(p.act==='idle')p.face*=Math.exp(-10*dt);
    const boost=course.at(p.s).segment.kind==='boost' && vs>0 && p.y<=0;
    const speed=p.act==='hurt'?0:p.act==='dash'?24:p.act==='run'?6.7:4.8;
    p.speed=mag*speed/6.7;
    displace(vx*speed*dt,vs*speed*dt*(boost&&p.act!=='dash'?1.62:1));
    p.y=Math.max(0,p.y+dt*p.vy);p.vy=p.y>0?p.vy-18*dt:0;
    if(g.comboTime>0&&(g.comboTime-=dt)<=0){g.streak=g.style=0;lastSkill=''}
    if(g.motion-lastHitAt>1.1)g.style=Math.max(0,g.style-dt*1.25);
    if(p.pending&&1-p.left/p.duration>=p.pending.contact)connect();
    if(p.s>=GOAL && g.kills>=QUOTA)end('win');
  }
  function begin(e,index){
    e.wind=.001;e.strike=index;e.spent=false;
    e.face=Math.atan2(p.x-e.x,e.s-p.s);
    emit('tell',index);
  }
  function enemies(dt){
    let engaged=g.enemies.filter(e=>e.wind>0).length;
    for(const e of g.enemies){
      if(e.hp<=0)continue;
      const old=e.s;
      e.y=Math.max(0,e.y+e.vy*dt);e.vy=e.y>0?e.vy-17.5*dt:0;
      e.recover-=dt;e.stun-=dt;e.speed=0;
      if(e.stun>0||e.y>0)continue;
      const dx=p.x-e.x,ds=p.s-e.s,d=Math.hypot(dx,ds)||.001;
      if(e.wind>0){
        const a=strikes[e.strike];
        e.wind+=dt/a.duration;
        if(e.wind<a.contact*.54)e.face=Math.atan2(dx,-ds);
        if(e.wind>=a.contact-.17 && e.wind<a.contact && d>1.05){
          const step=a.step*dt/(a.duration*.17);
          e.x+=Math.sin(e.face)*step;e.s-=Math.cos(e.face)*step;
        }
        if(!e.spent&&e.wind>=a.contact){
          e.spent=true;emit('claw',{...e});
          const front=dx*Math.sin(e.face)-ds*Math.cos(e.face);
          if(d<a.reach && (front>-.08||e.strike===2)&&p.y<(e.strike===2?.5:.95))hurt(false,e);
          if(g.result||g.hitstop)return;
        }
        if(e.wind>=1){
          if(e.strike<2 && d<3.4&&!falling(p))begin(e,e.strike+1);
          else{e.wind=0;e.strike=0;e.recover=1.08;engaged--}
        }
      }else{
        e.face=Math.atan2(dx,-ds);
        if(d<1.82&&e.recover<=0&&!falling(p)&&engaged<2){begin(e,0);engaged++}
        else if(d<14&&d>1.15){
          e.speed=1;
          const step=Math.min(d-1,(2.45+e.id%3*.32+p.s/175)*dt);
          const [across,along]=approach(e,dx,ds,d);
          const mag=Math.hypot(across,along)||1;
          e.s+=along/mag*step;e.x+=across/mag*step;
        }
      }
      constrain(e,old);
      for(const other of g.enemies){
        if(e.id>=other.id||other.hp<=0)continue;
        const gap=dist(e,other);
        if(gap<1){
          const push=(e.x>other.x?1:-1)*(1-gap)*dt*5;e.x+=push;other.x-=push;
          constrain(e,e.s);constrain(other,other.s);
        }
      }
    }
  }
  function fade(dt){
    g.shake=tick(g.shake,dt*1.05);g.flash=tick(g.flash,dt*2.1);g.catchTime=tick(g.catchTime,dt);
    g.impact=tick(g.impact,dt*4.8);g.slow=tick(g.slow,dt);
    for(const e of g.enemies){
      e.starCD=tick(e.starCD,dt);
      if(g.hitstop>0)continue;
      e.hit=tick(e.hit,dt*4.5);
      if(e.dying>0){
        e.dying=Math.min(1,e.dying+dt*2);
        e.y=Math.max(0,e.y+dt*e.vy);e.vy-=29*dt;
      }
      if(!g.watching||e.dying){
        const old=e.s;e.x+=e.vx*dt;e.s+=e.vs*dt;constrain(e,old);e.vx*=Math.exp(-10*dt);e.vs*=Math.exp(-10*dt);
      }
    }
  }
  g.step=(dt,input={})=>{
    if(g.result)return;
    const i={x:0,z:0,...input};
    g.time+=dt;g.remaining=Math.max(0,LIMIT-g.time);
    fade(dt);
    if(!g.remaining){end('timeout');return}
    if(!g.watching&&!falling(p)){
      for(const key of ['slash','launch','dash'])if(i[key]&&!previous[key])p.buffer={key,ttl:.155};
    }
    previous=i;
    if(g.hitstop>0){g.hitstop=tick(g.hitstop,dt);return}
    signal(dt,!!(i.x||i.z||i.launch||i.slash||i.dash));
    if(g.result||g.hitstop>0)return;
    if(i.wheel&&!wheelHeld)wheelCommand();
    wheelHeld=!!i.wheel;
    g.beltTime+=dt;g.blocked=null;
    carry(p,dt);
    for(const e of g.enemies)if(e.hp>0)carry(e,dt);
    blades(dt);
    if(p.s>=GOAL && g.kills>=QUOTA){end('win');return}
    if(g.watching){
      if(falling(p)){p.inv=tick(p.inv,dt);tumble(dt)}
      return;
    }
    const motion=dt*(g.slow>0?.36:1);
    g.motion+=motion;
    player(motion,i);
    if(g.result||g.hitstop>0)return;
    populate();enemies(motion);
    g.danger=g.enemies.reduce((v,e)=>Math.max(v,e.wind>0&&!e.spent?e.wind/strikes[e.strike].contact:0),0);
  };
  // A short epilogue keeps reaction, impact and defeat poses visible before the results.
  g.outro=dt=>{
    if(!g.result)return;
    g.finishTime+=dt;g.time+=dt;
    fade(dt);g.hitstop=tick(g.hitstop,dt);
    if(g.hitstop<=0&&falling(p))tumble(dt);
    if(g.result==='win'){p.y=tick(p.y,dt*3);p.face*=Math.exp(-dt*8)}
  };
  return g;
}
