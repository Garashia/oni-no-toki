// Pure simulation. Distances are in metres, with +s pointing toward the torii.
export const GOAL=160, QUOTA=12, LIMIT=90, HP=5;
export const syllables=[...'だるまさんがころんだ'];
const clamp=(x,min,max)=>Math.max(min,Math.min(x,max));
const dist=(p,e)=>Math.hypot(p.x-e.x,p.s-e.s);
export const grade=n=>n>=36?'SSS':n>=26?'SS':n>=17?'S':n>=10?'A':n>=5?'B':n>=2?'C':'D';
const times=[5.4,4.6,4.9,3.8,4.5,3.5,4.1,3.3,3.9,3.4,4.0];
const stops=[1.8,2.25,1.55,2.1,1.7,2.35,1.5];
export function game(onEvent=()=>{}){
  const p={x:0,s:0,y:0,vy:0,face:0,speed:0,hp:HP,inv:0,dashCD:0,act:'idle',left:0,duration:1,combo:0,chain:0};
  const g={p,enemies:[],time:0,motion:0,remaining:LIMIT,score:0,kills:0,streak:0,style:0,best:0,comboTime:0,
    cycle:0,beat:-1,clock:0,turn:times[0],watching:false,warning:0,seen:false,perfect:false,charge:false,
    perfects:0,result:null,shake:0,flash:0,catchTime:0,hitstop:0};
  const emit=(name,data)=>onEvent(name,data,g);
  let next=7, serial=0, lastMove=-10, lastSkill='', lastHitAt=-3;
  function spawn(x,s,hp){
    const id=++serial;
    g.enemies.push({id,x,s,y:0,vy:0,hp,max:hp,hit:0,stun:0,wind:0,recover:.4,speed:0,face:0});
  }
  function populate(){
    g.enemies=g.enemies.filter(e=>e.hp>0 && e.s>p.s-8 && e.s<p.s+35);
    const lanes=[0,2,-1.3,1.5,-3,.8,2.8,-.7,0,-2,3,-2.5];
    while(next<p.s+29 && next<=GOAL && g.enemies.length<7){
      const lane=lanes[serial%lanes.length];
      spawn(lane,next,next<50?2:3);
      if(next>22 && serial%3===0)spawn(-lane*.8,next+1.4,2);
      next+=next<28?8:7;
    }
    if(next>GOAL && g.kills<QUOTA && p.s>GOAL-15 && g.enemies.length<3)
      spawn((serial%2?1:-1)*3.9,Math.min(p.s+4,GOAL+1),2);
  }
  populate();
  function end(result){
    if(g.result)return;
    g.result=result;
    if(result==='win')g.score+=500*p.hp+Math.ceil(g.remaining)*65;
    emit(result==='win'?'win':'lose',result);
  }
  function hurt(watched){
    if(!watched && (p.inv>0 || p.act==='dash'))return;
    p.hp--; p.inv=1.5; p.left=.35;p.duration=.35;p.act='hurt';p.chain=0;
    g.streak=g.comboTime=g.style=0;g.flash=1;g.shake=watched?.52:.26;
    g.charge=false;
    if(watched){g.seen=true;g.catchTime=.8}
    emit(watched?'caught':'hurt');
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
        g.watching=true;g.clock=0;g.warning=1;g.seen=false;
        emit('stop');
      }
    } else {
      // Release grace covers frame jitter, including on touch devices.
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
  function strike(skill){
    const launch=skill==='launch',burst=g.charge;
    const target=g.enemies.slice().sort((a,b)=>dist(p,a)-dist(p,b))[0];
    if(target && dist(p,target)<4.4){
      p.face=Math.atan2(p.x-target.x,target.s-p.s);
    }else p.face=0;
    p.combo=launch?0:p.chain>0?(p.combo+1)%3:0;
    p.act=skill;p.chain=launch?0:.86;p.left=p.duration=launch?.49:p.combo===2?.39:.29;
    const finisher=p.combo===2 && !launch;
    g.charge=false;
    emit(burst?'burst':skill,p.combo);
    let hits=0;
    for(const e of g.enemies){
      const dx=e.x-p.x,ds=e.s-p.s,d=dist(p,e);
      if(d>(burst?7.7:finisher?3.65:3.25))continue;
      if(!burst && !finisher && d>1.55 && (ds*Math.cos(p.face)-dx*Math.sin(p.face))<0)continue;
      e.hp-=burst?5:finisher||e.y>.15?2:1;
      e.stun=launch?.75:.4;e.hit=1;e.wind=0;e.recover=.45;
      if(launch){e.vy=7.9;e.y=.08;p.vy=6.9;p.y=.08}
      else if(e.y>.15){e.vy=finisher?-7:3.7;p.vy=finisher?-6:3.4}
      e.s+=ds/(d||1)*(finisher?.82:.22);
      e.x+=dx/(d||1)*.28;
      g.streak++;g.comboTime=2.35;g.best=Math.max(g.best,g.streak);
      g.style+=1+(skill!==lastSkill?1:0)+(e.y>.16?1:0);
      g.score+=Math.round((100+(e.hp<=0?350:0)+(e.y>.15?120:0))*(1+Math.min(3,g.style*.07)));
      emit(e.hp<=0?'kill':'hit',{...e});hits++;
      if(e.hp<=0)g.kills++;
    }
    if(hits){
      g.shake=burst?.28:finisher?.18:.085;g.hitstop=burst?.072:.034;
      lastSkill=skill;lastHitAt=g.motion;
    }
  }
  function player(dt,i){
    p.inv=Math.max(0,p.inv-dt);p.dashCD=Math.max(0,p.dashCD-dt);
    p.chain-=dt;p.left-=dt;
    const mag=Math.min(1,Math.hypot(i.x,i.z)),amp=Math.max(1,Math.hypot(i.x,i.z));
    let vx=i.x/amp,vs=i.z/amp;
    if(p.left<=0)p.act=mag>.04?'run':'idle';
    if(i.dash && p.dashCD<=0 && p.act!=='hurt'){
      p.act='dash';p.left=p.duration=.205;p.dashCD=.99;p.inv=.39;p.chain=0;
      p.dx=mag>.1?vx/mag:0;p.ds=mag>.1?vs/mag:1;
      p.face=Math.atan2(-p.dx,p.ds);emit('dash');
    }else if(p.left<=0 && (i.launch||i.slash))strike(i.launch?'launch':'slash');
    if(p.act==='dash'){vx=p.dx;vs=p.ds}
    if(p.act==='run')p.face=Math.atan2(-vx,vs);
    if(p.act==='idle')p.face*=Math.exp(-10*dt);
    const speed=p.act==='hurt'?0:p.act==='dash'?24:p.act==='run'?6.7:4.7;
    p.speed=mag*speed/6.7;
    p.s=clamp(p.s+vs*speed*dt,0,GOAL);p.x=clamp(p.x+vx*speed*dt,-5.05,5.05);
    p.y=Math.max(0,p.y+dt*p.vy);p.vy=p.y>0?p.vy-18*dt:0;
    if(g.comboTime>0 && (g.comboTime-=dt)<=0){g.streak=g.style=0;lastSkill=''}
    if(g.motion-lastHitAt>1.1)g.style=Math.max(0,g.style-dt*1.25);
    if(p.s>=GOAL && g.kills>=QUOTA)end('win');
  }
  function enemies(dt){
    for(const e of g.enemies){
      e.y=Math.max(0,e.y+e.vy*dt);e.vy=e.y>0?e.vy-17.5*dt:0;
      e.hit=Math.max(0,e.hit-4.5*dt);e.recover-=dt;e.stun-=dt;e.speed=0;
      if(e.stun>0 || e.y>0)continue;
      const dx=p.x-e.x,ds=p.s-e.s,d=Math.hypot(dx,ds)||.001;
      e.face=Math.atan2(dx,-ds);
      if(e.wind>0){
        e.wind+=dt/.72;
        if(e.wind>=1){
          if(d<2.12 && p.y<.85)hurt(false);
          e.wind=0;e.recover=1.15;
          if(g.result)return;
        }
      }else if(d<1.62 && e.recover<=0)e.wind=.001;
      else if(d<14 && d>1.12){
        e.speed=1;
        const step=Math.min(d-1,(2.45+e.id%3*.32+p.s/175)*dt);
        e.s+=ds/d*step;e.x+=dx/d*step;
      }
      for(const other of g.enemies){
        if(e.id>=other.id) continue;
        const gap=dist(e,other);
        if(gap<1){const push=(e.x>other.x?1:-1)*(1-gap)*dt*5;e.x+=push;other.x-=push}
      }
    }
  }
  g.step=(dt,i={x:0,z:0})=>{
    if(g.result)return;
    g.time+=dt;g.remaining=Math.max(0,LIMIT-g.time);
    if(!g.remaining){end('timeout');return}
    g.shake=Math.max(0,g.shake-dt*.8);g.flash=Math.max(0,g.flash-dt*2.1);g.catchTime=Math.max(0,g.catchTime-dt);
    signal(dt,!!(i.x||i.z||i.launch||i.slash||i.dash));
    if(g.watching||g.result)return;
    if(g.hitstop>0){g.hitstop-=dt;return}
    g.motion+=dt;
    player(dt,i);if(g.result)return;
    populate();enemies(dt);
  };
  return g;
}
