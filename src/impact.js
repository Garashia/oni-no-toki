// Combat marks share their trajectories and silhouettes in WebGL and Canvas 2D.
// Each brush sample is a centre and a width vector in world space. Ribbons,
// shockwaves and individual shards all use the same two dynamic triangle batches.
import * as T from 'three';

const {PI,cos,sin,random,pow,min,max}=Math, TAU=PI*2;
const rand=()=>random()*2-1;
const ivory=0xfff4cd, gold=0xffae37, red=0xff1234, scarlet=0xff431f,
  ink=0x140d20, blue=0x51dfff, purple=0xff167f;
const tint=new Map();
function pigment(hex){
  if(!tint.has(hex))tint.set(hex,{rgb:new T.Color(hex),css:'#'+hex.toString(16).padStart(6,'0')});
  return tint.get(hex);
}

function batch(scene,solid,limit){
  const geo=new T.BufferGeometry(), indices=new Uint16Array(limit*3);
  function attr(key,n){
    const a=new T.BufferAttribute(new Float32Array(limit*n),n).setUsage(T.DynamicDrawUsage);
    geo.setAttribute(key,a);return a;
  }
  const v=attr('position',3), c=attr('color',4);
  const triangles=new T.BufferAttribute(indices,1).setUsage(T.DynamicDrawUsage);
  geo.setIndex(triangles);
  const material=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,
    blending:solid?T.NormalBlending:T.AdditiveBlending,depthWrite:false,toneMapped:false,fog:false});
  material.forceSinglePass=true;
  const mesh=new T.Mesh(geo,material);
  mesh.visible=false;mesh.frustumCulled=false;mesh.renderOrder=solid?5:6;
  scene.add(mesh);
  let size=0,count=0;
  function write(path,n,col,opacity,a,b){
    if(size+2*n>limit)return;
    for(let i=0;i<n;i++){
      const [x,y,z,ux,uy,uz]=path[i];
      v.setXYZ(size,x+a*ux,y+a*uy,z+a*uz);
      v.setXYZ(size+1,x+b*ux,y+b*uy,z+b*uz);
      c.setXYZW(size,col.r,col.g,col.b,opacity);
      c.setXYZW(size+1,col.r,col.g,col.b,opacity);
      if(i){
        indices[count++]=size-2;indices[count++]=size-1;indices[count++]=size;
        indices[count++]=size;indices[count++]=size-1;indices[count++]=size+1;
      }
      size+=2;
    }
  }
  function flush(){
    mesh.visible=count>0;
    if(count){
      geo.setDrawRange(0,count);
      for(const a of [v,c,triangles]){
        a.clearUpdateRanges();
        a.addUpdateRange(0,a===triangles?count:size*a.itemSize);
        a.needsUpdate=true;
      }
    }
    count=size=0;
  }
  return {write,flush};
}

export function effects(scene,software=false,hero){
  const glow=!software&&batch(scene,false,24576), matte=!software&&batch(scene,true,8192);
  const path=Array.from({length:80},()=>new Float32Array(6));
  const proj=new T.Vector3(), fx=[], chips=[];
  let ctx,cam;
  function mark(i,x,y,z,ux,uy,uz){
    const p=path[i];p[0]=x;p[1]=y;p[2]=z;p[3]=ux;p[4]=uy;p[5]=uz;
  }
  function band(n,color,opacity,a=-1,b=1,solid=false){
    if(opacity<.008)return;
    const col=pigment(color);
    if(!software){
      (solid?matte:glow).write(path,n,col.rgb,min(opacity,1),a,b);
      return;
    }
    const halfX=ctx.canvas.width/2,halfY=ctx.canvas.height/2;
    ctx.globalCompositeOperation=solid?'source-over':'lighter';
    ctx.fillStyle=col.css;ctx.globalAlpha=min(1,opacity);
    ctx.beginPath();
    for(let j=0;j<2*n;j++){
      const [x,y,z,ux,uy,uz]=path[j<n?j:2*n-1-j],w=j<n?a:b;
      proj.set(x+ux*w,y+uy*w,z+uz*w).project(cam);
      if(proj.z>1||proj.z< -1)return;
      ctx.lineTo((1+proj.x)*halfX,(1-proj.y)*halfY);
    }
    ctx.fill();
  }

  function add(kind,d,life,dy=0,options={}){
    fx.push({kind,x:d.x,y:d.y+dy,z:-d.s,yaw:d.face||0,t:0,life,...options});
  }

  // Initial velocities form a pair of unequal fans along the cut. Ink pieces
  // spin independently, longer hot filaments lose speed and shrink in flight.
  function spray(d,n,mode,angle=0){
    const dark=mode==='ink', dust=mode==='dust', star=mode==='star', burst=mode==='burst';
    const floor=dust||burst;
    for(let i=0;i<n;i++){
      const a=angle+(i%3?0:PI)+rand()*(i%4?.58:1.6);
      const az=random()*TAU, r=(star?3:burst?17:dust?6:dark?4.5:9)*(.4+.8*random());
      const x=d.x+rand()*(dark?.26:.09),z=-d.s+rand()*(dark?.16:.06);
      const y=d.y+(floor?.08:1+rand()*(dark?.84:.1));
      const vx=(floor||dark?cos(az):cos(a))*r;
      const vy=dust?.4+random()*1.9:dark?rand()*3+2:burst?random()*7:sin(a)*r+1;
      const vz=(floor||dark?sin(az):rand()*.51)*r;
      const c=dark?(i%4?ink:0x46233a):dust?0xdca987:mode==='pain'?(i%3?red:purple):
        mode==='evade'?blue:star||burst?(i%3?gold:ivory):[gold,ivory,scarlet,gold,red][i%5];
      const w=(.55+.92*random())*(dark?.067:dust?.045:star?.011:.017);
      const length=(.55+.87*random())*(dark?.125:star?.122:dust?.13:burst?.36:.32);
      const life=(.67+.67*random())*(dark?.72:dust?.39:star?.22:burst?.53:.35);
      const kick=floor||dark?0:.02+.015*random();
      chips.push({x:x+vx*kick,y:y+vy*kick,z:z+vz*kick,vx,vy,vz,w,length,c,life,dark,dust,spin:rand()*17,t:0});
    }
    if(chips.length>380)chips.splice(0,chips.length-380);
  }

  function event(name,data,g){
    const p={...g.p,y:g.p.y+g.course.at(g.p.s).y};
    if(data?.s!=null)data={...data,y:data.y+g.course.at(data.s).y};
    if(name==='swing'){
      const lift=data.skill==='launch', fin=!lift&&data.combo===2;
      add('cut',p,lift?.32:fin?.34:.255,1.13,{lift,fin,sign:data.combo===1?-1:1,
        r:lift?2.29:fin?2.96:2.48,col:data.burst?gold:red});
      if(data.burst){
        add('sun',p,.56,.85);
        add('wave',p,.62,.07,{r:7.65,col:gold});
        spray(p,50,'burst');
      }
    }else if(['hit','kill','heavy','starhit','hurt','caught'].includes(name)){
      const dead=name==='kill', minor=name==='starhit', strong=dead||name==='heavy';
      const pain=name==='hurt'||name==='caught', d=pain?p:data;
      const angle=pain?-.77:minor?1.09:p.act==='launch'?1.33:p.combo===1?-.44:.39;
      add('flare',d,minor?.13:strong?.23:.18,1,{angle,r:minor?.57:strong?1.65:1.17,col:pain?purple:minor?gold:scarlet});
      spray(d,minor?10:strong?28:18,pain?'pain':minor?'star':'slash',angle);
      if(dead)spray(d,26,'ink');
    }else if(name==='claw'){
      const slam=data.strike===2;
      for(let i=-1;i<=1;i++)add('cut',data,.28,1.03+(slam?0:i*.145),
        {claw:true,tooth:i,slam,lift:slam,sign:data.strike===1?-1:1,r:1.64-.085*i,col:purple,yaw:data.face+PI});
      if(slam){
        const d={x:data.x+sin(data.face)*1.43,y:0,s:data.s-cos(data.face)*1.43};
        d.y=g.course.at(d.s).y;
        add('wave',d,.39,.055,{r:1.52,col:purple});
        spray(d,22,'dust');
      }
    }else if(name==='ground'){
      const d={x:p.x,y:g.course.at(p.s).y,s:p.s};
      add('wave',d,.44,.053,{r:1.85,col:0xe2c3a6});
      spray(d,29,'dust');
    }else if(name==='evade'||name==='perfect'){
      const evade=name==='evade',col=evade?blue:gold;
      add('wave',p,.43,.08,{r:2.21,col});
      add('flare',p,.31,1.19,{r:1.12,angle:evade?.12:1.38,col});
      spray(p,17,evade?'evade':'star',evade?.26:1.38);
    }else if(name==='dash'){
      add('dash',p,.34,0,{next:0,dx:0,dy:0,dz:0});
    }
  }

  // The strike starts at contact, including a legible first frame for hitstop.
  // Sweep the tip first, then let the trailing edge catch up and evaporate.
  function crescent(e,t){
    const {claw,lift,fin,slam,r,sign,col,yaw}=e;
    const n=fin?62:39, sweep=1-pow(1-t,3), trail=t*t;
    const start=lift?(slam?1.38:-.57):claw?1.29:fin?2.08:1.93;
    const end=lift?(slam?-.60:1.77):claw?-1.28:fin?-3.67:-2.04;
    const tip=.57+.43*min(1,sweep*1.43), tail=.03*sweep+.97*trail;
    const opacity=(1-t*t)*(claw?.89:1),ca=cos(yaw),sa=sin(yaw);
    for(let i=0;i<n;i++){
      const u=i/(n-1), a=start+(end-start)*(tip*u+tail*(1-u));
      const shape=pow(sin(u*PI),.64)*(.66+.45*u);
      const w=(claw?.172:fin?.53:.455)*shape*(1-.66*t);
      const radius=r*(.74+.28*u+.12*sweep);
      let x,y,z;
      if(lift){
        x=slam?.11*e.tooth:.29-.56*u;y=sin(a);z=-cos(a);
      }else{
        x=sin(a)*sign;y=(claw?.39:fin?.11:.365)*x*sign;
        z=-cos(a);
      }
      const rx=ca*x+sa*z,rz=-sa*x+ca*z;
      // Fan the rising strike towards the viewer so the edge is visible even
      // when looking straight down the vertical plane of the blade.
      const side=lift?(slam?.49:.44):0;
      mark(i,e.x+rx*radius,e.y+y*radius,e.z+rz*radius,(rx+ca*side)*w,y*w+(lift?0:.16*w),(rz-sa*side)*w);
    }
    // Dark red belly, feathered corona, hot ivory cutting edge and stray rim.
    band(n,claw?0x65032b:col===gold?0xdd6110:0xb40721,.61*opacity,-.87,.18,true);
    band(n,col,.16*opacity,-1.36,.52);
    band(n,col,.43*opacity,-.66,.31);
    band(n,col,.87*opacity,-.23,.222);
    band(n,claw?0xff9560:ivory,.94*opacity,.025,.186);
    if(!claw){
      band(n,col,.76*opacity,.365,.42);
      band(n,col,.39*opacity,-.97,-.905);
      band(n,ivory,.57*opacity,-.46,-.439);
    }
  }

  function wave(e,t){
    const n=67,r=.21+e.r*(1-(1-t)**3),a=(1-t)**1.38;
    for(let i=0;i<n;i++){
      const u=i/(n-1)*TAU, x=cos(u),z=sin(u);
      const w=(.08+.023*sin(u*11)+.035*cos(u*19))*(1-t*.7);
      mark(i,e.x+x*r,e.y,e.z+z*r,w*x,0,w*z);
    }
    band(n,e.col,.25*a,-4,1);
    band(n,e.col,.83*a,-1,.35);
    band(n,ivory,.76*a,.12,.38);
  }

  // Three advancing crescents form the broken solar crest of the empowered attack.
  function sun(e,t){
    const r=1.12+6.51*(1-(1-t)**2.7);
    for(let k=0;k<3;k++){
      for(let i=0;i<27;i++){
        const u=i/26,a=(k+.97*u)*TAU/3+t*2.28,x=cos(a),z=sin(a);
        const y=e.y+.36*sin(2*a+t*5)+.18*cos(a*3);
        const w=sin(PI*u)*(.32+.54*u)*(1-t*.65);
        mark(i,e.x+x*r,y,e.z+z*r,w*x,w*.28,w*z);
      }
      band(27,scarlet,.36*(1-t),-1.6,.31);
      band(27,gold,.85*(1-t),-.68,.21);
      band(27,ivory,1-t,0,.19);
      band(27,gold,.62*(1-t),.55,.63);
    }
  }

  function needle(x,y,z,dx,dy,dz,w,col,opacity,solid=false,offset=.43){
    // Projected perpendicular, accounting for the chase camera's downward tilt.
    const side=dy+.2*dz, k=w/(Math.hypot(dx,side)||1);
    mark(0,x-dx,y-dy,z-dz,0,0,0);
    mark(1,x,y,z,-side*k,dx*k,0);
    mark(2,x+dx*offset,y+dy*offset,z+dz*offset,0,0,0);
    band(3,col,opacity,-1,1,solid);
  }

  function flare(e,t){
    const f=1-t, r=e.r*f, z=e.z+.23;
    for(let i=0;i<5;i++){
      const size=(.49-.084*i)*r;
      for(let j=0;j<17;j++){
        const a=j*TAU/16,x=cos(a)*size,y=sin(a)*size;
        mark(j,e.x,e.y,z,x,y,0);
      }
      band(17,e.col,(.094+.045*i)*f,0,1);
    }
    for(let i=0;i<3;i++){
      const a=e.angle+i*PI/2+(i===2?.59:0), len=r*[.89,.57,.36][i];
      const x=cos(a)*len,y=sin(a)*len;
      needle(e.x,e.y,z,x,y,0,.084*r,e.col,.75*f,false,1);
      needle(e.x,e.y,z,x,y,0,.038*r,ivory,f,false,1);
    }
  }

  function particle(q){
    const {x,y,z,w,dark,dust,vx,vy,vz,length,c}=q;
    const f=1-q.t/q.life;
    let dx,dy,dz;
    if(dark||dust){
      dx=cos(q.spin*q.t)*length*f;dy=sin(q.spin*q.t)*length*f;dz=0;
    }else{
      const k=length*f/(Math.hypot(vx,vy,vz)||1);
      dx=vx*k;dy=vy*k;dz=vz*k;
      needle(x,y,z,dx,dy,dz,w*3*f,c,.2*f);
    }
    needle(x,y,z,dx,dy,dz,w*f,c,dust?.44*f:min(1,2.2*f),dark||dust);
  }

  // Slice the live posed geometry into rows for a disintegrating afterimage.
  // Sampling is bounded, including for high-poly user-provided avatars.
  function snapshot(){
    if(!hero)return;
    const rows=[],point=new T.Vector3();
    let left=4800;
    hero.updateMatrixWorld(true);
    hero.traverseVisible(obj=>{
      if(!obj.isMesh||obj.material?.transparent||left<=0)return;
      const n=obj.geometry.attributes.position?.count||0;
      const step=max(1,Math.ceil(n/320));
      for(let i=0;i<n&&left>0;i+=step,left--){
        obj.getVertexPosition(i,point).applyMatrix4(obj.matrixWorld);
        const y=Math.round((point.y-hero.position.y)*30);
        if(y<0||y>63)continue;
        const row=rows[y]??={x:point.x,end:point.x,z:point.z};
        row.x=min(row.x,point.x);row.end=max(row.end,point.x);
      }
    });
    fx.push({kind:'echo',life:.205,t:0,rows,y:hero.position.y});
  }

  function dash(e,t){
    const fade=1-t*t;
    for(let i=0;i<18;i++){
      const a=i*2.4, f=.43+.03*i, l=.12+.18*(1+sin(i*3.4));
      const side=cos(a)*(.41+i*.024);
      const x=e.x+side*cos(e.yaw)+e.dx*f, y=e.y+.87+sin(a)*.72+e.dy*f;
      const z=e.z-side*sin(e.yaw)+e.dz*f;
      needle(x,y,z,e.dx*l,e.dy*l,e.dz*l,(i%3?.013:.032)*fade,i%3?blue:ivory,.66*fade);
    }
  }

  function render(){
    for(const e of fx){
      const t=e.t/e.life;
      switch(e.kind){
        case 'cut':crescent(e,t);break;
        case 'wave':wave(e,t);break;
        case 'sun':sun(e,t);break;
        case 'flare':flare(e,t);break;
        case 'dash':dash(e,t);break;
        case 'echo':
          e.rows.forEach(({x,end,z},i)=>{
            const offset=sin(i*2.71)*t*t*.23;
            const y=e.y+i/30;
            mark(0,x+offset,y,z,0,.016,0);mark(1,end+offset,y,z,0,.016,0);
            band(2,i%9?blue:ivory,(i%3?.38:.61)*(1-t));
          });
      }
    }
    for(const q of chips)particle(q);
  }

  function update(dt,g){
    for(let i=fx.length-1;i>=0;i--){
      const e=fx[i];e.t+=dt;
      if(e.t>=e.life){fx.splice(i,1);continue;}
      if(e.kind==='dash'&&g&&g.p.act==='dash'){
        e.dx=g.p.x-e.x;e.dy=g.p.y+g.course.at(g.p.s).y-e.y;e.dz=-g.p.s-e.z;
        if(e.t>=e.next){snapshot();e.next+=.06;}
      }
    }
    let live=0;
    for(const q of chips){
      q.t+=dt;
      if(q.t>=q.life)continue;
      const k=Math.exp(-(q.dark?2.3:4.3)*dt);
      q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;
      q.vx*=k;q.vz*=k;q.vy=q.vy*k-dt*(q.dark?7:10);
      const surface=g.course.at(-q.z).y+.03;
      if(q.y<surface){q.y=surface;q.vy*=-.32;}
      chips[live++]=q;
    }
    chips.length=live;
    if(!software){render();matte.flush();glow.flush();}
  }

  function clear(){
    fx.length=chips.length=0;
    if(!software){matte.flush();glow.flush();}
  }
  function paint(context,camera){
    if(!software)return;
    ctx=context;cam=camera;
    ctx.save();render();ctx.restore();
  }
  return {event,update,clear,paint};
}
