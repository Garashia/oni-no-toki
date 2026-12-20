// The road renderer stays at street level. The transit structures above it
// share the course's cross-sections, including its variable widths and grade.
import * as T from 'three'

const vertex = /* glsl */`
attribute vec3 tint;
attribute vec4 style;
attribute vec4 travel;
uniform float belt;
varying vec3 world, ink;
varying vec2 p;
varying vec3 spec;
varying float overrun;
void main(){
  world=position; ink=tint; p=uv; spec=style.xyz; overrun=0.;
  if(style.w>0.){
    // One spare tread projects into the bottom landing. At either end, clip
    // the tread to the fixed comb plate, keeping its top completely level.
    float d=fract(belt*style.z/style.w)*style.w;
    float clipped=clamp(d,travel.z,travel.w);
    world+=vec3(clipped*travel.x,d*travel.y,-clipped);
    overrun=abs(d-clipped);
  }
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`
const fragment = /* glsl */`
uniform vec3 haze, accent, flash;
uniform float alarm, belt, clock, runner;
uniform sampler2D labels;
varying vec3 world, ink;
varying vec2 p;
varying vec3 spec;
varying float overrun;
float grain(vec2 q){
  vec3 v=fract(vec3(q.xyx)*vec3(.1031,.11369,.13787));
  v+=dot(v,v.yzx+19.19);
  return fract((v.x+v.y)*v.z);
}
float band(float dist,float halfWidth,float aa){
  return 1.-smoothstep(halfWidth-aa,halfWidth+aa,abs(dist));
}
float grooves(float x,float pitch){
  float aa=fwidth(x)/pitch;
  return (1.-smoothstep(.25,1.,aa)) * band(fract(x/pitch)-.5,.16,.04+aa*.5);
}
void main(){
  vec3 ray=world-cameraPosition;
  float dist=length(ray);
  int mode=int(spec.x+.5);
  vec3 c=ink;
  float alpha=1.;
  float side=spec.y-abs(p.x);
  float u=p.y-belt*spec.z;
  vec3 white=vec3(.81,.89,1.);
  float edge=.005+fwidth(p.x)*.5;
  // Modes 1-4 are the walking surfaces. Mechanical treads use physical
  // geometry for their silhouette; the fragment detail only flutes the metal.
  if(mode>=1 && mode<=4){
    float fleck=grain(floor(world.xz*180.));
    float light=sin(p.x*1.9+world.z*.1)+.15*sin(p.x*8.3);
    float wash=exp(-abs(side-.4)*1.67);
    float glint=exp(-abs(abs(ray.x)-2.17+.3*light+fleck*.12)*3.);
    float glow=.7+.3*sin(world.z*.89);
    c*=.72+.16*light+fleck*.24;
    if(mode==2 || mode==3){
      if(mode==3 && overrun>.0001) discard;
      c*=1.-grooves(p.x,.044)*.72;
      c+=vec3(.012,.017,.031)*grooves(p.x-.018,.044);
      float mark=band(p.y,mode==2?.034:.018,.004+.35*fwidth(p.y));
      mark=max(mark,band(side,.082,edge));
      if(mode==3)c*=.69-.42*smoothstep(0.,.15,p.y);
      c=mix(c,vec3(.86,.435,.016),mark*.87);
      c+=ink*glow*glint*.78;
    }else{
      float joint=band(mod(p.y+.9,1.8)-.9,.013,.005+fwidth(p.y)*.43);
      float longitudinal=band(mod(p.x+.9,1.8)-.9,.011,edge);
      c*=1.-max(joint,longitudinal)*.78;
      c+=white*band(mod(p.y+.924,1.8)-.9,.008,.003+fwidth(p.y)*.29)*.066;
      float grating=band(side-.35,.13,edge);
      c*=1.-grating*(.43+.42*grooves(p.y,.09));
      c+=accent*band(side-.19,.021,edge)*.86;
      c+=accent*band(abs(p.x)-.034,.019,edge)*step(.72,fract(p.y*.26))*.25;
      c+=vec3(.045,.066,.075)*(glint*.72+.22*light)*glow;
      if(mode==4){
        float v=mod(u*sign(spec.z)+abs(p.x)*.45,3.6);
        float m=band(v-1.,.105,.025)+band(v-1.52,.105,.025);
        m*=smoothstep(.36,.87,side);
        c+=ink*exp(-abs(v-1.26)*1.76)*.49+accent*m*1.56;
      }
    }
    c+=accent*wash*glow*.113+vec3(.09,.008,.018)*glint*.78;
    c*=.55+.45*smoothstep(.0,.21,side);
    vec2 delta=world.xz-flash.xy;
    c+=vec3(.94,.57,.32)*flash.z*exp(-dot(delta,delta)*.51);
  }else if(mode==5){
    // Inlaid markers travel at the measured conveyor speed.
    float dash=mod(u,1.77);
    c=ink*(.68+1.31*band(dash-.48,.29,.025));
  }else if(mode==6){
    c=mix(vec3(.008,.013,.021),ink,smoothstep(.45,.55,fract((p.x-p.y*.69)*1.94)));
  }else if(mode==7){
    c*=.76+.21*cos(p.x*1.77);
    c+=accent*.073*exp(-.72*abs(p.x-2.));
    c*=1.-.72*band(mod(p.y+.75,1.5)-.75,.021,.009);
    c*=1.-.64*band(mod(p.x+.75,1.5)-.75,.02,.009);
  }else if(mode==8){
    c*=.38+1.94*pow(.5+.5*sin(clock*6.+world.z),3.);
  }else if(mode==9){
    c=texture2D(labels,p).rgb*1.43;
  }else if(mode==10){
    // A barricade points to the free lane, or to both sides on a median.
    float d=spec.z==0.?abs(p.x):p.x*spec.z;
    float m=band(fract((d+.88*abs(p.y))*1.71)-.5,.175,.044);
    c=mix(vec3(.036,.014,.018),ink*1.39,m);
  }else if(mode==11){
    float top=smoothstep(.4,.93,p.x);
    c=mix(vec3(.024,.045,.083),ink*.45,top);
    c+=ink*.27*band(fract((p.y+.45*p.x)*.5)-.5,.018,.012);
    alpha=.33+top*.18;
  }
  // Trackside signs should never obscure a passing camera.
  if((mode==9 || mode==12) && -world.z<runner-1.25)discard;
  c=mix(c,c*vec3(1.16,.48,.51)+vec3(.03,.001,.008),alarm*.76);
  float fog=1.-exp(-.00081*dist*dist);
  gl_FragColor=vec4(mix(c,haze,fog),alpha);
  #include <colorspace_fragment>
}`

const palette = {
  dark:'#0a1020', base:'#18213a', side:'#344364', rim:'#8294aa',
  tread:'#444f63', amber:'#ffaf21', pale:'#d2faff', red:'#ff2c35', jade:'#82ff98'
}
function boardAtlas(){
  const canvas=document.createElement('canvas')
  canvas.width=512;canvas.height=1024
  const c=canvas.getContext('2d')
  const list=['ASCENT','DESCENT','EXPRESS','REVERSE','STAIRS','BOOST','TUNNEL','SKYWAY']
  for(const [i,str] of list.entries()){
    const y=i*128
    const neon=i===3?palette.red:i===2?palette.jade:i===4?palette.amber:palette.pale
    c.fillStyle='#0b1220';c.fillRect(0,y,512,128)
    c.fillStyle=neon;c.fillRect(4,y+4,504,6);c.fillRect(4,y+118,504,6)
    c.save();c.translate(68,y+64)
    if(i===3||i===1)c.rotate(Math.PI)
    c.beginPath()
    c.moveTo(-12,39);c.lineTo(-12,-4);c.lineTo(-38,4);c.lineTo(0,-43)
    c.lineTo(38,4);c.lineTo(12,-4);c.lineTo(12,39);c.fill()
    c.restore()
    c.font='bold 66px sans-serif'
    c.fillStyle='#fffcf1';c.fillText(str,125,y+86,364)
  }
  const tex=new T.CanvasTexture(canvas)
  tex.colorSpace=T.SRGBColorSpace
  return tex
}

// Each batch uses one draw call, independent of track length and step count.
function batch(){
  const pos=[],tint=[],uv=[],style=[],travel=[],indices=[]
  const colors=new Map()
  function quad(points,col,mode=0,speed=0,coords=null,step=0,shifts=null){
    const base=pos.length/3
    if(!colors.has(col))colors.set(col,new T.Color(col))
    const c=colors.get(col)
    for(const [i,[x,y,s]] of points.entries()){
      const [u=0,v=0,w=0]=coords?.[i]||[]
      pos.push(x,y,-s); tint.push(c.r,c.g,c.b);uv.push(u,v)
      style.push(mode,w,speed,step)
      travel.push(...(shifts?.[i]||[0,0,0,0]))
    }
    indices.push(base,base+1,base+2,base,base+2,base+3)
  }
  function add(group,uniforms,glass=false){
    if(!indices.length)return
    const geometry=new T.BufferGeometry()
    for(const [key,data,count] of [['position',pos,3],['tint',tint,3],['uv',uv,2],['style',style,4],['travel',travel,4]])
      geometry.setAttribute(key,new T.Float32BufferAttribute(data,count))
    geometry.setIndex(indices)
    const material=new T.ShaderMaterial({uniforms,vertexShader:vertex,fragmentShader:fragment,
      side:T.DoubleSide,transparent:glass,depthWrite:!glass,forceSinglePass:true})
    group.add(new T.Mesh(geometry,material))
  }
  return {quad,add}
}

export function createDeck(scene,course){
  if(course.id===1)return {update(){},dispose(){}}
  const group=new T.Group(),solid=batch(),glass=batch()
  const {quad}=solid, C=palette, accent=course.accent||'#68efff'
  const labels=boardAtlas()
  const uniforms={
    belt:{value:0},clock:{value:0},alarm:{value:0},runner:{value:0},
    haze:{value:scene.fog?.color||new T.Color('#202841')},accent:{value:new T.Color(accent)},
    flash:{value:new T.Vector3()},labels:{value:labels}
  }
  // A swept quadrilateral can taper or change height without opening a seam.
  function prism(a,b,col,cap=col){
    for(let j=0;j<4;j++){
      const k=(j+1)%4
      quad([a[j],a[k],b[k],b[j]],j===2?cap:col)
    }
    quad(a,col);quad(b,col)
  }
  function box(x,y,s,w,h,d,col,cap=col){
    const section=z=>[[x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z]]
    prism(section(s-d/2),section(s+d/2),col,cap)
  }
  function panel(x,y,s,w,h,col,mode=0,speed=0,uv){
    quad([[x-w/2,y-h/2,s],[x+w/2,y-h/2,s],[x+w/2,y+h/2,s],[x-w/2,y+h/2,s]],
      col,mode,speed,uv||[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]])
  }
  function sign(x,y,s,id,side){
    box(x,y-.69,s,.064,1.46,.059,C.side,C.rim)
    const dx=x-side*.18
    panel(dx,y,s,1.52,.43,C.dark,12)
    const b=1-(id+.985)/8, t=1-(id+.015)/8
    panel(dx,y,s-.059,1.48,.371,C.pale,9,0,[[0,b],[1,b],[1,t],[0,t]])
  }
  function build(seg,landing=false){
    const {x0,x1,w0,w1,y0,y1,start,end,kind}=seg
    const length=end-start,grade=(y1-y0)/length
    const speed=seg.speed||0, escalator=kind==='escalator', steps=escalator||kind==='stairs'
    const tunnel=kind==='tunnel', boost=kind==='boost'
    const color=escalator?(speed<0?C.red:C.jade):accent
    const dx=(x1-x0)/length,dw=(w1-w0)*.5/length
    const X=t=>x0+dx*t,Y=t=>y0+grade*t,W=t=>w0*.5+dw*t
    const edge=(t,sign,u=0,h=0)=>[X(t)+sign*(W(t)+u),Y(t)+h,start+t]
    const cross=(t,u,h)=>[X(t)+u,Y(t)+h,start+t]
    const open=kind==='road' && y0===0 && y1===0
    const corners=(a,b)=>[a(-1),a(1),b(1),b(-1)]
    const uv=(a,b,near,far)=>corners(k=>[k*W(a),near,W(a)],k=>[k*W(b),far,W(b)])
    if(!open && !steps){
      const surface=t=>k=>edge(t,k,0,.013)
      quad(corners(surface(0),surface(length)),boost?'#29354e':kind==='bridge'?'#23304a':'#303a50',
        boost?4:1,boost?(speed||4):0,uv(0,length,0,length))
    }
    if(steps){
      const count=Math.max(1,Math.round(length/(escalator?.38:.32)))
      const pitch=length/count
      const move=escalator?pitch:0
      const shift=(t,k)=>[dx+k*dw,grade,-t,length-t]
      const shifts=(a,b)=>corners(k=>shift(a,k),k=>shift(b,k))
      for(let i=escalator?-1:0;i<count;i++){
        const a=i*pitch,b=a+pitch
        const y=Y((a+b)*.5)+.012
        const top=t=>k=>[X(t)+k*W(t),y,start+t]
        const topUV=grade>=0?uv(a,b,0,pitch):uv(a,b,pitch,0)
        quad(corners(top(a),top(b)),C.tread,2,speed,topUV,move,shifts(a,b))
        const z=grade>=0?a:b,h=Math.abs(pitch*grade)+.01
        const lower=k=>[X(z)+k*W(z),y-h,start+z]
        quad(corners(lower,top(z)),C.tread,3,speed,uv(z,z,h,0),move,shifts(z,z))
      }
    }
    if(!open){
      const girder=t=>[edge(t,-1,.19,-.46),edge(t,1,.19,-.46),edge(t,1,.19,-.19),edge(t,-1,.19,-.19)]
      prism(girder(0),girder(length),C.dark,C.side)
      for(let t=4;t<length;t+=8)if(Y(t)>1.62){
        box(X(t),Y(t)-.68,start+t,W(t)*2+.19,.43,.73,C.side,C.rim)
        for(const side of [-1,1])box(X(t)+side*(W(t)-.6),Y(t)*.5-.4,start+t,.53,Y(t)-.8,.53,C.base)
      }
    }
    const pieces=Math.max(1,Math.round(length/(steps?2.45:3.65)))
    for(const side of [-1,1]){
      if(open && w0===10 && w1===10)continue
      function beam(u,y,w,h,col,cap=col){
        const face=t=>[edge(t,side,u-w/2,y-h/2),edge(t,side,u+w/2,y-h/2),
          edge(t,side,u+w/2,y+h/2),edge(t,side,u-w/2,y+h/2)]
        prism(face(0),face(length),col,cap)
      }
      function stripe(t0,t1,u,h,f,col,speed=0,transparent=false){
        const corners=[edge(t0,side,u,h),edge(t0,side,u,h+f),edge(t1,side,u,h+f),edge(t1,side,u,h)]
        const coords=[[0,start+t0],[1,start+t0],[1,start+t1],[0,start+t1]]
        if(transparent) glass.quad(corners,col,11,0,coords)
        else quad(corners,col,speed?5:0,speed,coords)
      }
      const high=steps?1.03:open?.53:.87
      beam(.09,-.085,.225,.43,C.base,C.rim)
      beam(.074,.145,.178,.096,C.side,C.rim)
      beam(.085,high,.162,.112,C.dark,C.side)
      stripe(0,length,-.026,.07,.034,color)
      stripe(0,length,-.002,high-.036,.039,color,speed)
      if(steps){
        beam(.09,.211,.145,.061,C.side,C.rim)
        stripe(.073,length-.073,.048,.238,high-.28,color,0,true)
        // Flowing top and underside on the black rubber handrail.
        quad([edge(0,side,0,high+.059),edge(0,side,.17,high+.059),
          edge(length,side,.17,high+.059),edge(length,side,0,high+.059)],
          speed?color:C.rim,speed?5:0,speed,[[0,start],[1,start],[1,end],[0,end]])
        for(const t of [0,length]){
          const [x,y,s]=edge(t,side,.093)
          box(x,y+.53,s,.243,1.082,.371,C.base,C.side)
          box(x,y+.914,s,.249,.11,.38,color)
          box(x,y+.48,s,.258,.04,.39,C.rim)
        }
      }else if(!open){
        beam(.082,.475,.065,.073,C.side,C.rim)
        stripe(.072,length-.072,.083,.17,.29,color,0,true)
      }
      for(let j=0;j<pieces;j++){
        const t=j*length/pieces
        const [x,y,s]=edge(t,side,.09)
        box(x,y+high*.51,s,.144,high,.128,C.side,C.rim)
        if(!steps){
          box(x,y+high+.083,s,.085,.054,.168,accent)
          stripe(t+.23,t+.65,-.032,.02,.09,C.pale)
        }
      }
      if(!open && !landing){
        const signID=steps?(escalator?(speed<0?3:2):4):tunnel?6:boost?5:grade?+(grade<0):7
        if(steps||boost||tunnel||side===1){
          const [x,y,s]=edge(.64,side,.126)
          sign(x,y+1.77,s,signID,side)
        }
      }
    }
    if(tunnel){
      // Folded metro lining and recessed luminaire frames. The beveled
      // shoulders narrow with the road, leaving the centreline open.
      const arch=(t,side,h,inset=0)=>{
        const width=W(t)
        const r=Math.min(width*.57,1.49)
        const half=width+.47
        return h===0?cross(t,side*(half-inset),0)
          :h===1?cross(t,side*(half-inset),4.94-inset*.5)
          :cross(t,side*(half-r-inset*.4),6.58-inset)
      }
      const strip=(a,b,h,side,col,mode=0,inset=0)=>{
        const quadPoints=[arch(a,side,h,inset),arch(a,side,h+1,inset),
          arch(b,side,h+1,inset),arch(b,side,h,inset)]
        if(h===2){
          quadPoints[1]=arch(a,-side,h,inset)
          quadPoints[2]=arch(b,-side,h,inset)
        }
        quad(quadPoints,col,mode,0,[[0,a],[5,a],[5,b],[0,b]])
      }
      const num=Math.max(2,Math.round(length/4))
      for(const side of [-1,1]){
        for(let h=0;h<=(side===1?2:1);h++){
          strip(0,length,h,side,h===1?C.side:C.base,7)
          for(let j=0;j<=num;j++){
            const t=length*j/num
            strip(t-.132,t+.132,h,side,C.dark,7,.13)
            strip(t-.138,t-.092,h,side,h===0?accent:h===2?C.pale:C.rim,7,.147)
          }
        }
        for(const y of [1.24,3.81]){
          quad([edge(0,side,.296,y),edge(0,side,.296,y+.071),
            edge(length,side,.296,y+.071),edge(length,side,.296,y)],y<2?accent:C.pale)
        }
      }
      for(let j=0;j<num;j++){
        const t=length*(j+.5)/num
        box(X(t),Y(t)+6.365,start+t,W(t)*.81,.161,.43,C.dark)
        box(X(t),Y(t)+6.27,start+t,W(t)*.75,.073,.29,C.pale)
      }
    }
  }
  for(const seg of course.segments)build(seg)
  const end=course.at(course.goal)
  if(end.y>0){
    const extension={kind:'bridge',x0:end.x,x1:end.x,w0:end.width,w1:11.7,y0:end.y,y1:end.y}
    build({...extension,start:course.goal,end:course.goal+3},true)
    build({...extension,start:course.goal+3,end:course.goal+27,w0:11.7},true)
  }
  for(const {x,y,s,width:w,depth:d,gate} of course.blocks){
    const dir=gate==='left'?1:gate==='right'?-1:0
    box(x,y+.45,s,w-.05,1,d-.06,C.base,C.rim)
    const face=s-d*.5
    panel(x,y+.53,face,w-.08,.34,'#ff5a29',10,dir)
    for(const h of [.22,.835])panel(x,y+h,face,w-.073,.138,C.amber,6)
    for(const side of [-1,1]){
      const u=x+side*(w*.5-.11)
      box(u,y+.42,s,.19,1.12,d,C.dark,C.side)
      box(u,y+.058,s,.255,.38,d+.12,C.base,C.side)
      box(u,y+1.004,s,.23,.115,.235,C.side,C.rim)
      box(u,y+1.12,s,.154,.161,.154,C.red)
      panel(u,y+1.125,s-.079,.153,.154,C.red,8)
    }
  }
  solid.add(group,uniforms)
  glass.add(group,uniforms,true)
  scene.add(group)
  return {
    update(g){
      uniforms.belt.value=g.beltTime
      uniforms.clock.value=g.time
      uniforms.runner.value=g.p.s
      uniforms.alarm.value=g.warning
      uniforms.flash.value.set(g.p.x,-g.p.s,g.impact)
    },
    dispose(){
      group.removeFromParent()
      for(const mesh of group.children){
        mesh.geometry.dispose()
        mesh.material.dispose()
      }
      labels.dispose()
    }
  }
}
