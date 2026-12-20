// Canvas compositor for browsers without a WebGL 2 context. All distances,
// skeletons and perspective matrices come from the same Three.js scene.
import {Vector3} from 'three';
import {drawStreet} from './avenue.js';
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
  function streaks(cam,fx){
    ctx.save();ctx.globalCompositeOperation='lighter';
    for(const arc of fx.arcs){
      if(!arc.visible)continue;
      arc.updateMatrixWorld(true);
      ctx.globalAlpha=arc.material.opacity;ctx.fillStyle=arc.material.color.getStyle();
      ctx.strokeStyle=ctx.fillStyle;ctx.lineWidth=2;ctx.beginPath();
      for(let k=0;k<2;k++)for(let i=0;i<=36;i++){
        const u=k?1-i/36:i/36,a=-.6+4.6*u;
        const r=1-(k?.09:0)*Math.sin(Math.PI*u);
        project(point.set(Math.cos(a)*r,Math.sin(a)*r,0).applyMatrix4(arc.matrixWorld),cam);
        if(i===0&&!k)ctx.moveTo(point.x,point.y);else ctx.lineTo(point.x,point.y);
      }
      ctx.stroke();ctx.globalAlpha*=.56;ctx.fill();
    }
    ctx.globalAlpha=1;
    for(const s of fx.parts){
      project(point.set(s.x,s.y,s.z),cam);
      if(point.z>1)continue;
      const left=.06*(1-s.t/s.life);
      project(tail.set(s.x-s.vx*left,s.y-s.vy*left,s.z-s.vz*left),cam);
      ctx.strokeStyle='#'+s.c.toString(16).padStart(6,'0');ctx.lineWidth=2;
      ctx.beginPath();ctx.moveTo(point.x,point.y);ctx.lineTo(tail.x,tail.y);ctx.stroke();
    }
    ctx.restore();
  }
  function play(cam,g,hero,watcher,mob,fx){
    cam.updateMatrixWorld(true);
    ctx.save();drawStreet(ctx,cam,g.time,g.p.s,g.warning);ctx.restore();
    const actors=[watcher,hero];
    ctx.save();
    for(let i=-1;i<mob.length;i++){
      const e=i===-1?g.p:g.enemies[i];
      if(!e || e.s<g.p.s-3.9)continue;
      const unit=i===-1?hero:mob[i].shade;
      if(i!==-1)actors.push(unit);
      tail.set(e.x,0,-e.s);
      const scale=metres(tail,cam);project(tail,cam);
      ctx.fillStyle='rgba(2,4,16,.49)';
      ctx.beginPath();ctx.ellipse(tail.x,tail.y,.72*scale,.2*scale,0,0,Math.PI*2);ctx.fill();
      if(e.wind>0){
        ctx.strokeStyle='rgba(255,42,46,'+(.45+e.wind*.55)+')';
        const r=scale*(.7+1.25*e.wind);
        ctx.lineWidth=scale*.067;
        ctx.beginPath();ctx.ellipse(tail.x,tail.y,r,.32*r,0,0,Math.PI*2);ctx.stroke();
      }
    }
    ctx.restore();
    actors.sort((a,b)=>a.root.position.z-b.root.position.z);
    for(const {root} of actors){
      if(!root.visible)continue;
      ctx.save();drawActor(ctx,root,cam);ctx.restore();
    }
    for(const {hpBar} of mob){
      if(!hpBar.visible)continue;
      const scale=metres(hpBar.position,cam);
      project(tail.copy(hpBar.position),cam);
      ctx.fillStyle='#ff564d';
      for(const bar of hpBar.children)if(bar.visible)ctx.fillRect(tail.x+scale*(bar.position.x-.13),tail.y,.26*scale,Math.max(1.5,scale*.047));
    }
    streaks(cam,fx);
  }
  return {domElement:canvas,play,renderPortrait,setSize};
}
