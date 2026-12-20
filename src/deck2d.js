// Forward is increasing s (world -Z). The city underneath the course is
// rendered by avenue.js. Full-width ground-level streets keep its wet asphalt.
import {Matrix4} from 'three'

const matrix = new Matrix4()
const mod = (n,d) => n - d*Math.floor(n/d)
const lerp = (a,b,t) => a+(b-a)*t
const sides = [-1,1]
const surfaces = new Map()
let layer

// Bake brushed steel, joints, guide lights and the specular streaks once per
// palette. A tile is four metres long and repeats along the deck.
function plates(accent) {
  if (surfaces.has(accent)) return surfaces.get(accent)
  const tex=document.createElement('canvas')
  tex.width=512;tex.height=256
  const c=tex.getContext('2d')
  const sheen=c.createLinearGradient(0,0,512,0)
  for (const [t,col] of [[0,'#111627'],[.1,'#343f5a'],[.29,'#192034'],[.55,'#30374e'],[.72,'#191f34'],[.88,'#414758'],[1,'#0c1223']]) {
    sheen.addColorStop(t,col)
  }
  c.fillStyle=sheen;c.fillRect(0,0,512,256)
  let seed=13
  const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
  for (let i=0;i<4000;i++){
    const x=random()*512,y=random()*256
    c.fillStyle=i%3?'#0d16251a':'#becdff17'
    c.fillRect(x,y,random()*11+1,.35+random())
  }
  for (const x of [45,467]){
    const g=c.createRadialGradient(x,115,1,x,115,133)
    g.addColorStop(0,accent+'96');g.addColorStop(1,accent+'00')
    c.fillStyle=g;c.fillRect(0,0,512,256)
    for(let j=0;j<19;j++){
      c.fillStyle=accent+'23'
      c.fillRect(x+random()*72-36,random()*78,random()*4+.8,random()*99+73)
    }
  }
  for(const x of [2,26,131,381,486,509]){
    c.fillStyle='#070f21';c.fillRect(x,0,2,256)
    c.fillStyle='#8593b66a';c.fillRect(x+2,0,1,256)
    for(const y of [6,121,135,250]){
      c.fillStyle='#131627';c.fillRect(x+6,y-2,3,3)
      c.fillStyle='#b1c9d5a5';c.fillRect(x+6,y+1,3,1)
    }
  }
  for(const y of [0,128]){
    c.fillStyle='#090e1e';c.fillRect(0,y,512,2)
    c.fillStyle='#b7c5e455';c.fillRect(0,y+2,512,1)
    for(const x of [10,490]){
      for(let i=0;i<19;i++){
        c.fillStyle='#0c1322';c.fillRect(x,y+8+i*6,12,3)
      }
    }
  }
  for (const x of [30,477]) {
    c.fillStyle=accent;c.fillRect(x,18,5,157)
    c.fillStyle='#ffffffcf';c.fillRect(x+1,18,2,157)
    for(let j=0;j<4;j++)c.fillRect(x,197+j*12,5,5)
  }
  const data=new Uint32Array(c.getImageData(0,0,512,256).data.buffer)
  surfaces.set(accent,data)
  return data
}

// Raycast the variable-width deck as a plane. s and the normalised lateral
// coordinate are ratios of affine functions of the screen coordinates. This
// keeps the steel joints straight even when the camera banks around a bend.
function surface(ctx,cam,seg,near,far,corners,rim){
  const W=ctx.canvas.width,H=ctx.canvas.height
  const ratio=Math.min(.8,Math.sqrt(350000/(W*H)))
  const w=Math.ceil(W*ratio),h=Math.ceil(H*ratio)
  const left=Math.max(0,Math.floor(Math.min(...corners.map(p=>p[0]))*w/W))
  const top=Math.max(0,Math.floor(Math.min(...corners.map(p=>p[1]))*h/H))
  const right=Math.min(w,Math.ceil(Math.max(...corners.map(p=>p[0]))*w/W))
  const bottom=Math.min(h,Math.ceil(Math.max(...corners.map(p=>p[1]))*h/H))
  if(right<=left||bottom<=top)return
  if(!layer||layer.w!==w||layer.h!==h){
    const canvas=document.createElement('canvas')
    canvas.width=w;canvas.height=h
    const pen=canvas.getContext('2d'),rgba=pen.createImageData(w,h)
    layer={canvas,pen,rgba,pixels:new Uint32Array(rgba.data.buffer),w,h}
  }
  const {canvas,pen,rgba,pixels}=layer
  const texture=plates(rim)
  const {x0,x1,w0,w1,y0,y1,length,start}=seg
  const vx=(x1-x0)/length,vy=(y1-y0)/length,vw=(w1-w0)/length
  const view=cam.matrixWorld.elements,proj=cam.projectionMatrix.elements
  const s0=-view[14],d=s0-start,dy=view[13]-y0-vy*d
  const baseX=view[12]-x0-vx*d,baseW=w0+vw*d
  const step=2/(w*proj[0]),dx=view[0]*step,dz=view[2]*step
  const delta=-view[1]*step-vy*dz
  const ds=s0*delta-dy*dz,du=baseX*delta+dy*(dx+vx*dz),dw=baseW*delta-dy*vw*dz
  const u=(left+.5)*step-1/proj[0]
  for(let y=top;y<bottom;y++){
    const v=(1-(2*y+1)/h)/proj[5]
    const rx=view[0]*u+view[4]*v-view[8],ry=view[1]*u+view[5]*v-view[9],rz=view[2]*u+view[6]*v-view[10]
    let q=-ry-vy*rz,t=s0*q-dy*rz,xc=baseX*q+dy*(rx+vx*rz),wc=baseW*q-dy*vw*rz
    let j=y*w+left
    for(let x=left;x<right;x++,j++,t+=ds,q+=delta,xc+=du,wc+=dw){
      pixels[j]=t>=near*q&&t<far*q&&Math.abs(xc)*2<=wc?
        texture[(((t*64/q|0)&255)<<9)+Math.min(511,256+512*xc/wc|0)]:0
    }
  }
  const cols=right-left,rows=bottom-top
  pen.putImageData(rgba,0,0,left,top,cols,rows)
  ctx.drawImage(canvas,left,top,cols,rows,left*W/w,top*H/h,cols*W/w,rows*H/h)
}

export function drawDeck(ctx,cam,g){
  const course=g.course
  if(!course)return
  const {segments,blocks,accent}=course
  const start=-cam.position.z+.61,end=g.p.s+54
  const W=ctx.canvas.width,H=ctx.canvas.height
  const m=matrix.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse).elements
  const focal=H*.5*cam.projectionMatrix.elements[5]
  function point(x,y,s){
    const d=Math.max(.44,m[3]*x+m[7]*y-m[11]*s+m[15])
    return [(.5+.5*(m[0]*x+m[4]*y-m[8]*s+m[12])/d)*W,
      (.5-.5*(m[1]*x+m[5]*y-m[9]*s+m[13])/d)*H,focal/d]
  }
  function shape(color,...points){
    ctx.fillStyle=color;ctx.beginPath()
    ctx.moveTo(points[0][0],points[0][1])
    for(let j=1;j<points.length;j++)ctx.lineTo(points[j][0],points[j][1])
    ctx.closePath();ctx.fill()
  }
  function line(a,b,color,size){
    ctx.lineWidth=Math.max(.64,(a[2]+b[2])*.5*size)
    ctx.strokeStyle=color;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke()
  }
  function light([x,y,k],color,r){
    r*=k
    if(x < -r || x>W+r || y < -r || y>H+r)return
    const halo=ctx.createRadialGradient(x,y,0,x,y,r)
    halo.addColorStop(0,color);halo.addColorStop(.3,color+'6e');halo.addColorStop(1,color+'00')
    ctx.fillStyle=halo;ctx.fillRect(x-r,y-r,2*r,2*r)
  }
  function barrier(b){
    const x=b.x-b.width*.5, y=b.y, s=b.s-b.depth*.5
    const edge=(dx,h,d=0)=>point(x+dx,y+h,s+d)
    const w=b.width
    shape('#0e1528',edge(0,0),edge(w,0),edge(w,.95),edge(0,.95))
    shape('#5d4951',edge(0,.95),edge(w,.95),edge(w,.95,b.depth),edge(0,.95,b.depth))
    line(edge(0,.84),edge(w,.84),'#fb3139',.08)
    line(edge(0,.82),edge(w,.82),'#ffd7bf',.02)
    line(edge(0,.12),edge(w,.12),'#e23e39',.055)
    const n=Math.max(2,Math.floor(w/.49)),step=(w-.22)/n
    for(let i=0;i<n;i++){
      const u=.11+(i+.5)*step
      const dir=b.gate==='center'?(u<w*.5?-1:1):b.gate==='left'?1:-1
      const a=dir*step*.42
      shape('#ffb84e',edge(u-a,.21),edge(u,.21),edge(u+a,.47),
        edge(u,.73),edge(u-a,.73),edge(u,.47))
    }
    for(const dx of [.15,w-.15]){
      line(edge(dx,0),edge(dx,1.21),'#303140',.15)
      light(edge(dx,1.1),'#ff273d',.43)
      line(edge(dx,1),edge(dx,1.21),'#fff2a8',.06)
    }
  }
  ctx.save()
  ctx.lineJoin='round'
  function section(seg){
    const near=Math.max(seg.start,start),far=Math.min(seg.end,end)
    if(near>=far)return
    const {kind,y0,y1,x0,x1,w0,w1,speed}=seg
    const escalator=kind==='escalator',stairs=kind==='stairs'||escalator
    const tunnel=kind==='tunnel',boost=kind==='boost'
    const level=y0===0&&y1===0
    const street=kind==='road'&&level
    const rim=escalator?(speed<0?'#ff3c51':'#43ffb6'):boost?'#59f7ff':accent
    const belt=g.beltTime*(escalator?speed:boost?4:0)
    const k=1/seg.length
    const y=s=>lerp(y0,y1,(s-seg.start)*k)
    // u is a normalised cross-section coordinate, from -1 to 1.
    function at(s,u,h=0,inset=0){
      const v=(s-seg.start)*k
      return point(lerp(x0,x1,v)+(lerp(w0,w1,v)*.5-inset)*u,y(s)+h,s)
    }
    const narrow=w0<9.99||w1<9.99
    const alpha=Math.min(1,Math.max(.11,(end-near)/26))
    ctx.globalAlpha=alpha
    if(!street){
      const A=at(near,-1),B=at(near,1),C=at(far,1),D=at(far,-1)
      shape('#222a3b',A,B,C,D)
      for(const side of sides)shape('#101424',at(near,side),at(far,side),at(far,side,-.48),at(near,side,-.48))
      if(stairs){
        const step=seg.length/Math.round(seg.length/(escalator?.38:.32))
        let b=far, previous
        for(let a=far-mod(far-seg.start-belt,step); b>near; a-=step){
          const lo=Math.max(near,a)
          if(b-lo<1e-6){b=lo;continue}
          const height=y((lo+b)*.5)
          const tread=(s,side)=>at(s,side,height-y(s),.08)
          const left=tread(lo,-1),right=tread(lo,1),fl=tread(b,-1),fr=tread(b,1)
          if(previous)shape('#0b1021',fl,fr,previous[1],previous[0])
          const shining=escalator&&mod((a-belt-seg.start)/step+.02,6)<1
          shape(shining?'#546377':escalator?'#323e55':'#43506a',left,right,fr,fl)
          line(fl,fr,'#141a2b',.038)
          line(left,right,escalator?'#efbd5c':'#adbad9',.029)
          if(b<g.p.s+11){
            for(const side of sides){
              line(at(lo,side,height-y(lo),.13),at(b,side,height-y(b),.13),escalator?'#ffd470':'#bbcdee',.052)
            }
          }
          previous=[left,right];b=lo
        }
      }else if(cam.position.y>y(-cam.position.z)){
        surface(ctx,cam,seg,near,far,[A,B,C,D],rim)
      }
      const step=boost?1.8:escalator?3.7:5.45
      if(!stairs||escalator)for(let s=far-mod(far-seg.start-belt,step);s>=near+.94;s-=step){
        const sign=escalator&&speed<0?-1:1
        const v=sign>0?s-.15:s-.79
        const q=boost?.54:escalator?.25:.11
        const back=sign*(boost?.67:escalator?.43:.19),d=sign*(boost?.27:escalator?.17:.09)
        if(v>seg.end-.05||v<seg.start+.05)continue
        shape(boost||escalator?rim:'#88a2c479',at(v,0,.04),at(v-back,q,.04),at(v-back-d,q,.04),at(v-d,0,.04),at(v-back-d,-q,.04),at(v-back,-q,.04))
      }
      if(g.warning>0)shape('rgba(230,14,42,'+g.warning*.22+')',A,B,C,D)
    }
    if(!street||narrow){
      for(const side of sides){
        const left=(s,h=0)=>at(s,side,h)
        const rail=escalator?1.02:.82
        const A=left(near),B=left(far),C=left(far,rail),D=left(near,rail)
        shape(escalator?'#477a9a79':'#13254365',A,B,C,D)
        shape('#151b2e',A,B,left(far,.16),left(near,.16))
        shape(escalator?'#201928':'#435674',C,D,left(near,rail-.105),left(far,rail-.105))
        shape(rim,A,B,left(far,.054),left(near,.054))
        shape(rim,C,D,left(near,rail-.065),left(far,rail-.065))
        shape('#bde8f2b5',left(near,rail-.11),left(far,rail-.11),left(far,rail-.14),left(near,rail-.14))
        const pitch=escalator?1.77:3.1
        for(let s=far-mod(far-seg.start-belt,pitch);s>=near;s-=pitch){
          if(escalator){
            line(left(s,rail),left(Math.max(near,s-.42),rail),'#fffcd7',.065)
          }else{
            line(left(s),left(s,.88),'#171c2b',.121)
            line(left(s,.56),left(s,.82),rim,.073)
          }
          light(left(s,rail),rim,.19)
        }
      }
    }
    if(tunnel){
      const lo=Math.max(near,g.p.s-.8)
      if(lo>far)return
      for(const side of sides){
        shape('#111527',at(lo,side,1),at(far,side,1),at(far,side,4.9),at(lo,side,4.9))
        shape('#293449',at(lo,side,4.9),at(far,side,4.9),at(far,side,6.6,1.7),at(lo,side,6.6,1.7))
        for(const h of [1.28,3.9,4.04])line(at(lo,side,h),at(far,side,h),rim,.04)
      }
      shape('#101322',at(lo,-1,6.6,1.7),at(far,-1,6.6,1.7),at(far,1,6.6,1.7),at(lo,1,6.6,1.7))
      for(let s=far-mod(far-seg.start,4);s>=lo;s-=4){
        for(const side of sides){
          const p=at(s,side,.03),q=at(s,side,4.9),r=at(s,side,6.6,1.7)
          line(p,q,'#485873',.24);line(q,r,'#526588',.22)
          line(q,r,'#b6eef9',.09)
          line(at(s,side,4.7),at(s,side,3.5),rim,.086)
          light(q,rim,.72)
        }
        line(at(s,-1,6.6,1.7),at(s,1,6.6,1.7),'#cceffb',.105)
      }
    }
    // Directional station signs stand at the entry instead of covering the HUD.
    const marker=seg.start+.64
    if(!street&&seg.start<course.goal&&marker>g.p.s-1.2&&marker<g.p.s+23){
      const name=escalator?(speed<0?'REVERSE':'EXPRESS'):stairs?'STAIRS':boost?'BOOST':
        tunnel?'TUNNEL':y0===y1?'SKYWAY':y1>y0?'ASCENT':'DESCENT'
      for(const side of sides){
        if(side<0&&!stairs&&!boost&&!tunnel)continue
        const [x,y,k]=at(marker,side,1.77,.08)
        line(at(marker,side,.16,.08),at(marker,side,1.73,.08),'#1d2846',.094)
        ctx.fillStyle='#0b1022';ctx.fillRect(x-.7*k,y-.191*k,1.4*k,.382*k)
        ctx.fillStyle=rim;ctx.fillRect(x-.68*k,y-.177*k,1.36*k,.018*k)
        ctx.fillRect(x-.68*k,y+.141*k,1.36*k,.021*k)
        ctx.textAlign='center';ctx.textBaseline='middle'
        ctx.font='700 '+Math.max(6,Math.round(k*.206))+'px sans-serif'
        ctx.fillText(name,x,y,k*1.18)
      }
    }
    for(const b of blocks)if(b.s>=Math.max(near,g.p.s-1.25)&&b.s<far)barrier(b)
  }
  const last=segments.at(-1)
  if(end>course.goal&&last.y1>0){
    section({start:course.goal,end:course.goal+27,length:27,kind:'bridge',
      w0:last.w1,w1:11.7,x0:last.x1,x1:last.x1,y0:last.y1,y1:last.y1})
  }
  for(let i=segments.length-1;i>=0;i--)section(segments[i])
  if(g.impact>0){
    const floor=course.at(g.p.s)
    if(floor.y>0||floor.segment.kind!=='road'){
      const [x,y,r]=point(g.p.x,floor.y,g.p.s)
      ctx.translate(x,y);ctx.scale(1,.48)
      ctx.globalAlpha=g.impact*.72
      ctx.globalCompositeOperation='lighter'
      light([0,0,r],'#ffce7b',2.45)
    }
  }
  ctx.restore()
}
