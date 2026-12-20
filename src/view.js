import * as T from 'three';
import {createHero} from './hero.js';
import {createStreet} from './street.js';
import {createDeck} from './deck.js';
import {createShade,createWatcher} from './oni.js';

import {cpuRenderer} from './canvas.js';
import {effects} from './impact.js';
import {createWheel} from './wheel.js';
import {createPost} from './post.js';
import {strikes} from './rules.js';
const ease=(a,b,t)=>a+(b-a)*(1-Math.exp(-t));
const rand=()=>Math.random()-.5;
function lights(scene){
  const key=new T.DirectionalLight(0xfff0ec,2.2),edge=new T.DirectionalLight(0xff324f,2.8);
  key.position.set(-3,5,3);edge.position.set(4,3,-4);
  scene.add(key,edge,new T.HemisphereLight(0xf6f6ff,0x8488ee,1.35));
}
function renderer(canvas){
  const options={alpha:true,antialias:canvas.id==='portrait',powerPreference:'high-performance'};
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
let engine;
export function prepare(){
  if(engine){engine.reset();return engine}
  const gl=renderer(document.querySelector('#world'));
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(54,1,.09,250);
  lights(scene);
  const watcher=createWatcher(),fx=effects(scene,!!gl.play,hero.root);
  // Retain the renderer, character rig and effects between test runs. The
  // city and track own their textures and can be unloaded independently.
  let street,deck,loaded,city=[];
  function load(course){
    if(gl.play||loaded===course||(course.id&&loaded?.id===course.id))return;
    const resources=new Set();
    for(const item of city){
      item.removeFromParent();
      item.traverse(node=>{
        if(node.geometry)resources.add(node.geometry);
        if(node.isInstancedMesh)resources.add(node);
        for(const mat of [node.material].flat())if(mat){
          resources.add(mat);
          for(const value of Object.values(mat))if(value?.isTexture)resources.add(value);
          for(const u of Object.values(mat.uniforms||{}))if(u.value?.isTexture)resources.add(u.value);
        }
      });
    }
    for(const r of resources)r.dispose();
    deck?.dispose();
    const count=scene.children.length;
    street=createStreet(scene,course);
    city=scene.children.slice(count);
    deck=createDeck(scene,course);
    loaded=course;
  }
  const wheel=createWheel(scene,!!gl.play),post=gl.play?null:createPost(gl);
  const mat=new T.MeshBasicMaterial({map:paintShadow(),transparent:true,depthWrite:false});
  const shadow=()=>{
    const mesh=new T.Mesh(new T.PlaneGeometry(2.1,1.48),mat);
    mesh.rotation.x=-Math.PI/2;scene.add(mesh);return mesh;
  };
  const blob=shadow(),white=new T.Color(0xffffff);
  scene.add(watcher.root);
  const mob=Array.from({length:8},()=>{
    const shade=createShade(),mark=shadow();
    const danger=new T.Mesh(new T.RingGeometry(.976,1,72),new T.MeshBasicMaterial({color:0xff4624,transparent:true,depthWrite:false,side:T.DoubleSide}));
    danger.rotation.x=-Math.PI/2;
    const pulse=new T.Mesh(new T.RingGeometry(.945,1,72),danger.material.clone());
    danger.add(pulse);
    const hpBar=new T.Group();
    for(let i=0;i<3;i++){
      const seg=new T.Mesh(new T.PlaneGeometry(.26,.047),new T.MeshBasicMaterial({color:0xff5f58}));
      seg.position.x=(i-1)*.31;hpBar.add(seg);
    }
    scene.add(shade.root,danger,hpBar);
    return {shade,mark,danger,hpBar};
  });
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let prevMotion=-1,low=0,kick=0,orbit=0,quality=gl.play?1:1.38,frames=0,lag=0;
  function reset(){
    scene.add(hero.root);hero.root.visible=true;hero.root.rotation.y=0;
    fx.clear();cam.position.set(0,3.3,5.4);cam.fov=54;cam.updateProjectionMatrix();
    frames=lag=low=kick=orbit=0;prevMotion=-1;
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
    const {p,course}=g;
    load(course);
    const road=course.at(p.s),floor=road.y;
    const plane=(node,x,s,f,dy)=>{
      node.position.set(x,f.y+dy,-s);
      node.rotation.x=-Math.PI/2+Math.atan(f.slope);
    };
    const reaction=['fall','down','rise'].includes(p.act);
    // Sample the pose once on the contact frame before holding it.
    const advance=prevMotion!==g.motion||(reaction&&!g.hitstop)||g.result==='win';
    const delta=advance?(g.hitstop?Math.max(dt,.038):dt):0;
    prevMotion=g.motion;
    street?.(dt,g.time,p.s,g.warning,{x:p.x,s:p.s,power:g.impact});
    deck?.update(g);
    hero.root.position.set(p.x,p.y+floor,-p.s);
    const diff=p.face-hero.root.rotation.y;
    hero.root.rotation.y+=Math.atan2(Math.sin(diff),Math.cos(diff))*(1-Math.exp(-delta*26));
    hero.root.visible=true;
    hero.update(delta,{time:g.motion,speed:p.speed,action:p.act,phase:1-Math.max(0,p.left)/p.duration,combo:p.combo,air:p.y>.02,frozen:!advance});
    plane(blob,p.x,p.s,road,.065);blob.scale.setScalar(1-p.y*.28+(reaction?.28:0));
    const scare=calm?0:Math.sin(Math.PI*g.catchTime/.86)**2;
    const distance=18-scare*15.4, beyond=course.at(p.s+distance);
    const hover=Math.max(beyond.y,floor+(course.at(p.s+5).y-floor)*.74);
    watcher.root.position.set(p.x*.68+beyond.x*.32+Math.sin(g.time*.53)*(1-scare)*1.6,
      4.22+hover-1.17*scare,-p.s-distance);
    watcher.update(dt,g.time,g.warning,g.watching);
    for(const [i,{shade,mark,danger,hpBar}] of mob.entries()){
      const e=g.enemies[i];
      shade.root.visible=mark.visible=!!e && e.dying<1;
      danger.visible=!!e?.wind&&!e.spent&&e.hp>0&&!g.result;hpBar.visible=false;
      if(!e)continue;
      const ground=course.at(e.s);
      shade.root.position.set(e.x+e.hit*.035*Math.sin(g.motion*90),ground.y+e.y,-e.s);
      shade.root.rotation.y=e.face;
      shade.update(delta,g.motion,{speed:e.speed,attack:e.wind,hit:e.hit,air:e.y>.04,strike:e.strike,dying:e.dying});
      plane(mark,e.x,e.s,ground,.061);mark.scale.setScalar(1-e.dying);
      if(danger.visible){
        const attack=strikes[e.strike], progress=e.wind/attack.contact;
        plane(danger,e.x,e.s,ground,.124);danger.scale.setScalar(attack.reach);
        danger.material.color.set([0xff8a26,0xff3933,0xff2391][e.strike]);
        danger.material.opacity=.46+progress*.48;
        const pulse=danger.children[0];
        pulse.scale.setScalar(.14+.86*progress);
        pulse.material.color.copy(danger.material.color).lerp(white,progress**4);
        pulse.material.opacity=.86;
      }
      if(Math.abs(e.s-p.s)<7 && e.hp>0 && !g.result){
        const leap=e.strike===2?.54*Math.sin(Math.PI*T.MathUtils.smoothstep(e.wind,.205,.665))*T.MathUtils.smoothstep(e.wind,0,.3828):0;
        hpBar.visible=true;hpBar.position.set(e.x,ground.y+e.y+2.18+leap,-e.s);
        hpBar.children.forEach((c,j)=>{c.visible=j<e.hp;c.position.x=(j-(e.hp-1)/2)*.31});
      }
    }
    fx.update(g.hitstop>0?0:dt,g);wheel.update(g);
    const mobile=cam.aspect<.91, won=g.result==='win';
    const s=calm?0:g.shake, dash=p.act==='dash'&&!g.watching?1:0;
    const finale=calm?0:T.MathUtils.smoothstep(g.finishTime,0,won?1.1:1.65);
    low=ease(low,calm?0:reaction?(p.act==='rise'?0:1):0,dt*5);
    kick=ease(kick,calm?0:g.impact*g.impactSide*(g.heavy?1:.48),dt*21);
    // Keep the full 5 m sweep in frame on a narrow phone.
    orbit=calm?(cam.aspect<.7?.65:0):ease(orbit,cam.aspect<.7 && (g.wheel>0||g.watching&&!g.spent&&!g.seen)?1:0,dt*6);
    const offset=(mobile?0:.42)+low*.86+finale*(won?-1.6:.96);
    const arm=5.4+(mobile?.7:0)+orbit*2.22-Math.abs(kick)*.19-finale*1.35;
    const behind=course.at(p.s-arm),look=course.at(p.s+4.2);
    // Follow the grade, with extra clearance for the camera on descents.
    const climb=(look.y-floor)*.56;
    const lift=Math.max(-climb,behind.y-floor-1.56+low*.9);
    const shift=road.x*.2+T.MathUtils.clamp(behind.x-road.x,-1.1,1.1)*.55;
    const desiredX=p.x*.8+shift+offset;
    const safeX=behind.width/2-.24;
    const trackX=course.id===1?desiredX:T.MathUtils.clamp(desiredX,behind.x-safeX,behind.x+safeX);
    cam.position.set((dt?ease(cam.position.x,trackX,dt*11):trackX)+rand()*s+kick*.025,
      floor+lift+3.3+orbit*.66+p.y*.44+rand()*s-low*1.05-(won?.87:.24)*finale,
      -p.s+arm);
    cam.lookAt(p.x*(.7+orbit*.3)+road.x*(.3-orbit*.3)+(look.x-road.x)*.42+kick*.2,
      floor+1.2-lift*.65+p.y*.32-low*.63,-p.s-4.2+2.85*low+finale*.94);
    cam.rotateZ(kick*.024+low*.037);
    const fov=ease(cam.fov,(mobile?63:54)+orbit*6+(calm?0:dash*8-g.warning*2-Math.abs(kick)*4-g.slow*9),dt*10);
    if(Math.abs(fov-cam.fov)>.01){cam.fov=fov;cam.updateProjectionMatrix()}
    if(gl.play)gl.play(cam,g,hero,watcher,mob,fx,wheel);
    else post(scene,cam,{time:g.time,warning:g.warning,watching:g.watching,hit:g.impact,heavy:g.heavy,
      dash,hurt:g.flash,wheel:Math.min(1,g.wheel*4),calm,quality});
  }
  engine={draw,reset,event:fx.event};reset();return engine;
}
