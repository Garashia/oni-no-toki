import * as T from 'three';
import {createHero} from './hero.js';
import {createStreet} from './street.js';
import {createShade,createWatcher} from './oni.js';

import {cpuRenderer} from './canvas.js';
const TAU=Math.PI*2;
const ease=(a,b,t)=>a+(b-a)*(1-Math.exp(-t));
const rand=()=>Math.random()-.5;
function lights(scene){
  const key=new T.DirectionalLight(0xfff0ec,2.2),edge=new T.DirectionalLight(0xff324f,2.8);
  key.position.set(-3,5,3);edge.position.set(4,3,-4);
  scene.add(key,edge,new T.HemisphereLight(0xf6f6ff,0x8488ee,1.35));
}
function renderer(canvas){
  const options={alpha:true,antialias:true,powerPreference:'high-performance'};
  const context=canvas.getContext('webgl2',options);
  return context?new T.WebGLRenderer({canvas,context,...options}):cpuRenderer(canvas);
}
function resize(gl,cam,quality=1.4){
  const c=gl.domElement;
  const w=c.clientWidth||1,h=c.clientHeight||1;
  const ratio=Math.min(devicePixelRatio,quality,Math.sqrt((gl.play?855000:2460000)/w/h));
  if(c.width!==Math.floor(w*ratio)||c.height!==Math.floor(h*ratio)){
    gl.setSize(w*ratio,h*ratio,false);cam.aspect=w/h;cam.updateProjectionMatrix();
  }
}
const hero=createHero();
let previewScene,previewCamera,previewGL,angle=Math.PI-.37;
export function preview(dt,drag=0){
  if(!previewGL){
    previewGL=renderer(document.querySelector('#portrait'));
    previewScene=new T.Scene();lights(previewScene);
    previewCamera=new T.PerspectiveCamera(33,1,.05,100);
    previewCamera.position.set(0,1.03,3.58);
    previewCamera.lookAt(0,.91,0);
  }
  resize(previewGL,previewCamera,1.7);
  if(hero.root.parent!==previewScene)previewScene.add(hero.root);
  hero.root.position.set(0,0,0);
  angle+=drag;
  hero.root.visible=true;hero.root.rotation.y=angle;hero.update(dt,{action:'idle'});
  if(previewGL.renderPortrait)previewGL.renderPortrait(previewCamera,hero.root);
  else previewGL.render(previewScene,previewCamera);
}
export async function avatar(file){
  if(file)await hero.loadVRM(file);else hero.reset();
  angle=Math.PI-.37;
}
function paintShadow(){
  const c=document.createElement('canvas');c.width=c.height=128;
  const g=c.getContext('2d'),r=g.createRadialGradient(64,64,0,64,64,64);
  r.addColorStop(0,'rgba(1,2,13,.92)');r.addColorStop(.45,'rgba(1,4,14,.66)');r.addColorStop(1,'rgba(1,3,15,0)');
  g.fillStyle=r;g.fillRect(0,0,128,128);return new T.CanvasTexture(c);
}
function effects(scene){
  const m=new T.MeshBasicMaterial({toneMapped:false,transparent:true,blending:T.AdditiveBlending,depthWrite:false});
  const spark=new T.InstancedMesh(new T.OctahedronGeometry(1),m,220);
  spark.frustumCulled=false;scene.add(spark);
  const parts=[],dummy=new T.Object3D(),color=new T.Color();
  const arcs=[];
  for(let i=0;i<5;i++){
    const mesh=new T.Mesh(new T.RingGeometry(.91,1,64,1,-.6,4.6),new T.MeshBasicMaterial({
      side:T.DoubleSide,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));
    mesh.visible=false;scene.add(mesh);arcs.push(mesh);
  }
  function event(key,e,g){
    const p=g.p;
    if(['slash','launch','burst'].includes(key)){
      const arc=arcs.shift();arcs.push(arc);
      arc.position.set(p.x,p.y+1,-p.s);
      arc.rotation.order='YXZ';
      arc.rotation.set(key==='launch'?.08:1.57+(e===0?.38:e===1?-.38:0),p.face+(key==='launch'?1.6:0),-.38);
      arc.material.color.set(key==='burst'?0xffd375:key==='launch'?0xaafaff:0xff394c);
      arc.userData={life:0,len:key==='burst'?.49:.25,size:key==='burst'?6.3:key==='launch'?2:2.42,reverse:e===1?-1:1};
      arc.visible=true;
    }
    const n={kill:32,hit:16,dash:18,burst:58,hurt:22,caught:36}[key];
    if(!n)return;
    const at=key==='kill'||key==='hit'?e:p;
    for(let j=0;j<n;j++){
      const a=Math.random()*TAU,r=2+Math.random()*(key==='burst'?18:8);
      parts.push({x:at.x,y:at.y+1+rand()*.5,z:-at.s,vx:Math.cos(a)*r,vy:rand()*10+1,vz:Math.sin(a)*r,
        life:.16+Math.random()*.33,t:0,c:key==='dash'?0x60faff:key==='burst'||j%4===0?0xffcc62:key==='hit'?0xff9972:0xff234b});
    }
    if(parts.length>220)parts.splice(0,parts.length-220);
  }
  function update(dt){
    for(const arc of arcs)if(arc.visible){
      const d=arc.userData,k=(d.life+=dt)/d.len;
      if(k>=1){arc.visible=false;continue}
      arc.scale.setScalar(d.size*(.45+.6*(1-(1-k)**3)));
      arc.rotation.z+=d.reverse*dt*8;
      arc.material.opacity=.8*Math.sin(Math.PI*k)**.6;
    }
    let n=0;
    for(const s of parts){
      s.t+=dt;if(s.t>=s.life)continue;
      s.x+=dt*s.vx;s.y+=dt*s.vy;s.z+=dt*s.vz;s.vy-=dt*14;
      dummy.position.set(s.x,s.y,s.z);dummy.lookAt(s.x+s.vx,s.y+s.vy,s.z+s.vz);
      const w=1-s.t/s.life;
      dummy.scale.set(.035*w,.025*w,.36*w);dummy.updateMatrix();
      spark.setMatrixAt(n,dummy.matrix);spark.setColorAt(n,color.set(s.c));parts[n++]=s;
    }
    parts.length=n;spark.count=n;spark.instanceMatrix.needsUpdate=true;
    if(spark.instanceColor)spark.instanceColor.needsUpdate=true;
  }
  return {arcs,parts,update,event,clear(){parts.length=0;for(const a of arcs)a.visible=false}};
}
let engine;
export function prepare(){
  if(engine){engine.reset();return engine}
  const gl=renderer(document.querySelector('#world'));
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(54,1,.09,250);
  lights(scene);
  const street=gl.play?()=>{}:createStreet(scene),watcher=createWatcher(),fx=effects(scene);
  const mat=new T.MeshBasicMaterial({map:paintShadow(),transparent:true,depthWrite:false});
  const shadow=()=>{
    const mesh=new T.Mesh(new T.PlaneGeometry(2.1,1.48),mat);
    mesh.rotation.x=-Math.PI/2;scene.add(mesh);return mesh;
  };
  const blob=shadow();
  scene.add(watcher.root);
  const mob=Array.from({length:8},()=>{
    const shade=createShade(),mark=shadow();
    const danger=new T.Mesh(new T.RingGeometry(1.01,1.08,36),new T.MeshBasicMaterial({color:0xff161e,transparent:true}));
    danger.rotation.x=-Math.PI/2;
    const hpBar=new T.Group();
    for(let i=0;i<3;i++){
      const seg=new T.Mesh(new T.PlaneGeometry(.26,.047),new T.MeshBasicMaterial({color:0xff5f58}));
      seg.position.x=(i-1)*.31;hpBar.add(seg);
    }
    scene.add(shade.root,danger,hpBar);
    return {shade,mark,danger,hpBar};
  });
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let quality=gl.play?1:1.38,frames=0,lag=0;
  function reset(){
    scene.add(hero.root);hero.root.visible=true;hero.root.rotation.y=0;
    fx.clear();cam.position.set(0,3.3,5.4);frames=0;lag=0;
  }
  function draw(g,dt){
    if(frames++>7){
      lag+=dt;
      if(frames===50){
        if(lag>1.55)quality=Math.max(.63,quality*.77);
        else if(lag<.78)quality=Math.min(1.38,quality+.05);
        frames=0;lag=0;
      }
    }
    resize(gl,cam,quality);
    const p=g.p,freeze=g.watching||g.hitstop>0;
    const delta=freeze?0:dt;
    street(dt,g.time,p.s,g.warning);
    hero.root.position.set(p.x,p.y,-p.s);
    const diff=p.face-hero.root.rotation.y;
    hero.root.rotation.y+=Math.atan2(Math.sin(diff),Math.cos(diff))*(1-Math.exp(-delta*26));
    hero.root.visible=p.inv<=0||g.watching||Math.sin(g.motion*32)>-.1;
    hero.update(delta,{time:g.motion,speed:p.speed,action:p.act,phase:p.left>0?1-p.left/p.duration:0,combo:p.combo,air:p.y>.02,frozen:freeze});
    blob.position.set(p.x,.031,-p.s);blob.scale.setScalar(1-p.y*.28);
    const scare=calm?0:Math.sin(Math.PI*g.catchTime/.8)**2;
    watcher.root.position.set(p.x*.68+Math.sin(g.time*.53)*(1-scare)*1.6,4.22-1.44*scare,-p.s-18+scare*17);
    watcher.update(dt,g.time,g.warning,g.watching);
    for(const [i,{shade,mark,danger,hpBar}] of mob.entries()){
      const e=g.enemies[i];
      shade.root.visible=mark.visible=!!e;
      danger.visible=!!e?.wind;hpBar.visible=false;
      if(!e)continue;
      shade.root.position.set(e.x,e.y,-e.s);
      shade.root.rotation.y=e.face;
      shade.update(delta,g.motion,{speed:e.speed,attack:e.wind,hit:e.hit,air:e.y>.04});
      mark.position.set(e.x,.03,-e.s);
      if(e.wind){danger.position.set(e.x,.034,-e.s);danger.scale.setScalar(.7+e.wind*1.25);danger.material.opacity=.35+.65*e.wind}
      if(Math.abs(e.s-p.s)<7 && e.hp>0){
        hpBar.visible=true;hpBar.position.set(e.x,e.y+2.18,-e.s);
        hpBar.children.forEach((c,j)=>{c.visible=j<e.hp;c.position.x=(j-(e.hp-1)/2)*.31});
      }
    }
    fx.update(delta);
    const s=calm?0:g.shake, mobile=cam.aspect<.91;
    const offset=mobile?0:.42;
    cam.position.set(ease(cam.position.x,p.x*.8+offset,dt*11)+rand()*s,
      3.3+p.y*.44+rand()*s, -p.s+5.4+(mobile?.7:0));
    cam.lookAt(p.x*.7,1.2+p.y*.32,-p.s-4.2);
    const fov=ease(cam.fov,(mobile?63:54)+(calm?0:p.act==='dash'?8:-g.warning*2),dt*8);
    if(Math.abs(fov-cam.fov)>.01){cam.fov=fov;cam.updateProjectionMatrix()}
    if(gl.play)gl.play(cam,g,hero,watcher,mob,fx);
    else gl.render(scene,cam);
  }
  engine={draw,reset,event:fx.event};reset();return engine;
}
