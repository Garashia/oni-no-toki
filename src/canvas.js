// Canvas compositor for browsers without a WebGL 2 context. All distances,
// skeletons and perspective matrices come from the same Three.js scene.
import {Vector3} from 'three';
import {drawStreet} from './avenue.js';
import {drawDeck} from './deck2d.js';
import {drawActor} from './software.js';

export function cpuRenderer(canvas) {
  const ctx=canvas.getContext('2d');
  if(!ctx)throw Error('Canvas unavailable');
  const point=new Vector3(),tail=new Vector3();
  function setSize(w,h){canvas.width=Math.floor(w);canvas.height=Math.floor(h)}
  function project(v,cam){
    v.project(cam);
    v.x=(1+v.x)*canvas.width/2;v.y=(1-v.y)*canvas.height/2;
    return v;
  }
  function metres(v,cam){
    return canvas.height*cam.projectionMatrix.elements[5]/(2*Math.max(.2,-point.copy(v).applyMatrix4(cam.matrixWorldInverse).z));
  }
  function renderPortrait(cam,root){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    cam.updateMatrixWorld(true);
    drawActor(ctx,root,cam);
  }
  // Keep mobs on the far side of a crest behind the track. Since the road
  // grade is piecewise linear, only its section boundaries can form a horizon.
  function horizon(cam,course,e){
    if(!course)return -Infinity;
    const {x,y,z}=cam.position,depth=e.s+z;
    let high=-Infinity;
    function sample(s,centre,width,top){
      const f=(s+z)/depth;
      if(f>0 && f<1 && Math.abs(x+(e.x-x)*f-centre)<=width*.5)
        high=Math.max(high,y+(top-y)/f);
    }
    for(const seg of course.segments){
      if(seg.end>=e.s)break;
      sample(seg.end,seg.x1,seg.w1,seg.y1);
    }
    for(const b of course.blocks)sample(b.s,b.x,b.width,b.y+.95);
    return high;
  }
  function play(cam,g,hero,watcher,mob,fx,wheel){
    cam.updateMatrixWorld(true);
    const course=g.course;
    const height=s=>course?course.at(s).y:0;
    ctx.save();drawStreet(ctx,cam,g.time,g.p.s,g.warning,{x:g.p.x,s:g.p.s,power:g.impact},course);ctx.restore();
    drawDeck(ctx,cam,g);
    const actors=[watcher,hero];
    ctx.save();
    for(let i=-1;i<mob.length;i++){
      const e=i===-1?g.p:g.enemies[i];
      if(!e || e.dying>=1 || e.s<g.p.s-3.9)continue;
      const unit=i===-1?hero:mob[i].shade;
      const floor=height(e.s);
      if(i!==-1){
        const cut=horizon(cam,course,e);
        if(cut>floor+e.y+2.25)continue;
        actors.push({root:unit.root,hpBar:mob[i].hpBar,
          clip:cut>floor?project(tail.set(e.x,cut,-e.s),cam).y:null});
        if(cut>floor)continue;
      }
      const scale=metres(tail.set(e.x,floor,-e.s),cam);
      ctx.fillStyle='rgba(2,4,16,.49)';
      ctx.beginPath();
      for(let j=0;j<16;j++){
        const angle=j*Math.PI/8,s=e.s+.48*Math.sin(angle);
        project(tail.set(e.x+.72*Math.cos(angle),height(s)+.015,-s),cam);
        if(j)ctx.lineTo(tail.x,tail.y);else ctx.moveTo(tail.x,tail.y);
      }
      ctx.fill();
      if(i>=0 && mob[i].danger.visible){
        const ring=mob[i].danger;
        for(const part of [ring,...ring.children]){
          ctx.strokeStyle=part.material.color.getStyle();
          ctx.globalAlpha=part.material.opacity;
          ctx.beginPath();
          const r=ring.scale.x*(part===ring?1:part.scale.x);
          ctx.lineWidth=Math.max(1.4,scale*(part===ring?.042:.074));
          for(let j=0;j<=48;j++){
            const a=j*Math.PI/24;
            const s=e.s-r*Math.sin(a);
            project(tail.set(e.x+r*Math.cos(a),height(s)+.05,-s),cam);
            if(j)ctx.lineTo(tail.x,tail.y);else ctx.moveTo(tail.x,tail.y);
          }
          ctx.stroke();ctx.globalAlpha=1;
        }
      }
    }
    ctx.restore();
    actors.sort((a,b)=>a.root.position.z-b.root.position.z);
    for(const {root,clip} of actors){
      if(!root.visible)continue;
      ctx.save();
      if(clip!=null){ctx.beginPath();ctx.rect(0,0,canvas.width,clip);ctx.clip()}
      drawActor(ctx,root,cam);ctx.restore();
    }
    for(const {hpBar} of actors){
      if(!hpBar?.visible)continue;
      const scale=metres(hpBar.position,cam);
      project(tail.copy(hpBar.position),cam);
      ctx.fillStyle='#ff564d';
      for(const bar of hpBar.children)if(bar.visible)ctx.fillRect(tail.x+scale*(bar.position.x-.13),tail.y,.26*scale,Math.max(1.5,scale*.047));
    }
    fx.paint(ctx,cam);wheel.paint(ctx,cam);
  }
  return {domElement:canvas,play,renderPortrait,setSize};
}
