// The same world-space paths drive the projectile test, mesh and ink trail.
import * as T from 'three';

const TAU=2*Math.PI, count=23;
const curve=[[.07,.14],[.02,.27],[-.18,.46],[-.17,.23],[-.14,.12],[-.2,.06]];
const v=new T.Vector3(),base=new T.Vector3();
function blade(){
  const pos=[],rgb=[];
  function tri(a,b,c,tint){
    pos.push(...a,...b,...c);
    const color=new T.Color(tint);
    for(let i=0;i<3;i++)rgb.push(color.r,color.g,color.b);
  }
  function xy(x,y,r,h=0){
    return [x*Math.cos(r)-y*Math.sin(r),y*Math.cos(r)+x*Math.sin(r),h];
  }
  for(let n=0;n<4;n++){
    const angle=n*TAU/4;
    const p=curve.map(([x,y])=>xy(x,y,angle)),peak=xy(-.064,.175,angle,.038);
    for(let j=0;j<p.length;j++)tri(p[j],p[(j+1)%p.length],peak,[0xc28036,0xfff3bd,0xffc65e,0x653520,0x9c5524,0xffcc78][j]);
    tri(p[2],p[3],xy(-.13,.245,angle,.02),0xffffff);
    const a=xy(.08,.13,angle),b=xy(-.14,.12,angle);
    tri(a,b,[0,0,.05],0xffedb6);
    tri(xy(.062,.086,angle,.052),xy(-.086,.062,angle,.052),[0,0,.07],0x34212a);
    tri(xy(.03,.034,angle,.076),xy(-.034,.03,angle,.076),[0,0,.08],0xff521d);
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
  return geo;
}
const bladeGeo=blade();
function ribbon(){
  const geo=new T.BufferGeometry(),pos=new T.BufferAttribute(new Float32Array(count*6),3);
  const uv=[],idx=[];
  for(let i=0;i<count;i++){
    uv.push(i/(count-1),0,i/(count-1),1);
    const n=i*2;
    if(i>0)idx.push(n-2,n-1,n,n,n-1,n+1);
  }
  geo.setIndex(idx);geo.setAttribute('position',pos);geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  const mat=new T.ShaderMaterial({
    transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
    vertexShader:'varying vec2 coord; void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`
      varying vec2 coord;
      void main(){
        float across=abs(coord.y-.5)*2.;
        float edge=1.-smoothstep(.03,1.,across);
        float core=1.-smoothstep(.02,.19,across);
        float filament=1.-smoothstep(.01,.085,abs(across-.66));
        float f=pow(1.-coord.x,1.45);
        gl_FragColor=vec4(vec3(1.,.345,.032)*edge+vec3(1.7,1.35,.79)*core+vec3(1.,.62,.18)*filament,f);
        #include <colorspace_fragment>
      }`
  });
  const mesh=new T.Mesh(geo,mat);mesh.frustumCulled=false;mesh.renderOrder=4;
  return mesh;
}
export function createWheel(scene,software){
  const mat=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});
  const slots=[0,1,2].map(()=>{
    const mesh=new T.Mesh(bladeGeo,mat),trail=ribbon();
    mesh.visible=trail.visible=false;
    if(!software)scene.add(mesh,trail);
    return {mesh,trail,track:[],last:null};
  });
  function update(g){
    for(let i=0;i<3;i++){
      const b=g.stars.find(s=>s.j===i);
      const {mesh,trail,track,last}=slots[i];
      mesh.visible=trail.visible=!!b;
      if(b!==last){track.length=0;slots[i].last=b}
      if(!b)continue;
      mesh.position.set(b.x,b.y,-b.s);
      mesh.rotation.set(-.47+.3*Math.sin(b.a),.25*Math.cos(b.a),g.time*13+i,'YXZ');
      mesh.scale.setScalar(Math.min(1,b.life*8));
      if(!track.length||g.time-track[0].t>.011)track.unshift({p:mesh.position.clone(),t:g.time});
      while(track.length>count || g.time-track.at(-1).t>.29)track.pop();
      const pos=trail.geometry.attributes.position;
      for(let k=0;k<count;k++){
        const sample=track[Math.min(k,track.length-1)].p;
        const w=.135*(1-k/count)*mesh.scale.x;
        for(let l=0;l<2;l++)pos.setXYZ(k*2+l,sample.x,sample.y+w*(2*l-1),sample.z);
      }
      pos.needsUpdate=true;
    }
  }
  function paint(ctx,cam){
    ctx.save();
    const w=ctx.canvas.width/2,h=ctx.canvas.height/2;
    const project=pt=>{v.copy(pt).project(cam);return [(1+v.x)*w,(1-v.y)*h]};
    for(const {mesh,track} of slots){
      if(!mesh.visible)continue;
      ctx.globalCompositeOperation='lighter';
      const [x,y]=project(mesh.position);
      const size=h*cam.projectionMatrix.elements[5]*mesh.scale.x/Math.max(.1,-base.copy(mesh.position).applyMatrix4(cam.matrixWorldInverse).z);
      for(let i=1;i<track.length;i++){
        const f=1-i/track.length;
        ctx.beginPath();ctx.moveTo(...project(track[i-1].p));ctx.lineTo(...project(track[i].p));
        ctx.lineWidth=size*f*.13;ctx.strokeStyle='rgba(255,121,20,'+f*.43+')';ctx.stroke();
        ctx.lineWidth=Math.max(.8,size*f*.031);ctx.strokeStyle='rgba(255,225,134,'+f+')';ctx.stroke();
      }
      ctx.globalCompositeOperation='source-over';
      ctx.save();ctx.translate(x,y);ctx.scale(size,size*.84);ctx.rotate(mesh.rotation.z);
      ctx.fillStyle='#ffe8a5';ctx.strokeStyle='#fcb33e';ctx.lineWidth=.022;
      for(let k=0;k<4;k++){
        ctx.beginPath();ctx.moveTo(0,0);
        for(const p of curve)ctx.lineTo(...p);
        ctx.closePath();ctx.fill();ctx.stroke();
        ctx.fillStyle='#805a3a';ctx.beginPath();ctx.moveTo(-.06,.16);ctx.lineTo(...curve[2]);ctx.lineTo(...curve[3]);ctx.fill();ctx.fillStyle='#ffe8a5';
        ctx.rotate(TAU/4);
      }
      ctx.beginPath();ctx.arc(0,0,.096,0,TAU);ctx.fillStyle='#5b241b';ctx.fill();ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }
  return {update,paint};
}
