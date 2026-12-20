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
  function play(cam,g,hero,watcher,mob,fx,wheel){
    cam.updateMatrixWorld(true);
    ctx.save();drawStreet(ctx,cam,g.time,g.p.s,g.warning,{x:g.p.x,s:g.p.s,power:g.impact});ctx.restore();
    const actors=[watcher,hero];
    ctx.save();
    for(let i=-1;i<mob.length;i++){
      const e=i===-1?g.p:g.enemies[i];
      if(!e || e.dying>=1 || e.s<g.p.s-3.9)continue;
      const unit=i===-1?hero:mob[i].shade;
      if(i!==-1)actors.push(unit);
      tail.set(e.x,0,-e.s);
      const scale=metres(tail,cam);project(tail,cam);
      ctx.fillStyle='rgba(2,4,16,.49)';
      ctx.beginPath();ctx.ellipse(tail.x,tail.y,.72*scale,.2*scale,0,0,Math.PI*2);ctx.fill();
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
            project(tail.set(e.x+r*Math.cos(a),.05,-e.s+r*Math.sin(a)),cam);
            if(j)ctx.lineTo(tail.x,tail.y);else ctx.moveTo(tail.x,tail.y);
          }
          ctx.stroke();ctx.globalAlpha=1;
        }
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
    fx.paint(ctx,cam);wheel.paint(ctx,cam);
  }
  return {domElement:canvas,play,renderPortrait,setSize};
}
