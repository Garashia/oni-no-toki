// Software scenery. The background is raycast at a reduced resolution. The
// skyline, signs, weather and foreground silhouettes use full canvas resolution.
import {Matrix4} from 'three'
import {district,storefronts,streetArt,shrineScale} from './street.js'

const cameraMatrix=new Matrix4()
const mod=(a,b)=>a-b*Math.floor(a/b)
let cache

function canvas(w,h){
  const c=document.createElement('canvas')
  c.width=w;c.height=h
  return c
}
function glow(c,x,y,r,col,power){
  const light=c.createRadialGradient(x,y,0,x,y,r)
  light.addColorStop(0,col)
  light.addColorStop(.3,col+'70')
  light.addColorStop(1,col+'00')
  c.fillStyle=light
  const alpha=c.globalAlpha
  c.globalAlpha=alpha*power
  c.fillRect(x-r,y-r,r*2,r*2)
  c.globalAlpha=alpha
}

function assets(palette){
  const tints=palette.tints
  let seed=749
  const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
  const maps=storefronts(rand,palette,false)
  const walls=maps.fronts.image, signs=maps.signs.image
  const road=canvas(512,2048), c=road.getContext('2d',{willReadFrequently:true})
  c.fillStyle='#0e152a';c.fillRect(0,0,512,2048)
  // Bake a 64-metre strip of wet asphalt. Each ribbon of reflected light is
  // broken up horizontally by the texture of the road.
  c.globalCompositeOperation='lighter'
  for(const s of [-1,1]){
    for(let i=-1;i<10;i++){
      const y=i*256+(s===1?0:128), j=mod(s===1?-i-1:i,8)
      glow(c,256+s*104,y,173,tints[j],.31)
      glow(c,256+s*122,y,88,tints[j],.39)
      glow(c,256+s*51,y+66,85,'#39aaee',.09)
      for(let k=0;k<11;k++){
        const x=256+s*(74+rand()*91)
        c.fillStyle=tints[j];c.globalAlpha=.07+rand()*.235
        c.fillRect(x,y-105-rand()*65,rand()*6+2,157+rand()*150)
      }
      c.globalAlpha=.35
      c.drawImage(signs,j*160,0,160,576,256+s*109-17,y-92,34,175)
      c.globalAlpha=1
      glow(c,256+s*151,y+89,128,'#7fdbff',.38)
    }
  }
  for(let y=0;y<2400;y+=276)glow(c,256,y,170,palette.index?palette.moon:'#ff2651',.092)
  c.globalCompositeOperation='source-over'
  c.fillStyle='#c9cbd073'
  for(let k=0;k<2;k++){
    for(let x=-4;x<=4;x++)c.fillRect(248+32*x,1024*k+38,16,55)
    c.fillRect(104,1024*k+6,304,7)
  }
  for(let y=125;y<2048;y+=171)c.fillRect(254,y,4,66)
  for(const x of [96,414])c.fillRect(x,0,3,2048)
  c.fillStyle='#191d36'
  for(const x of [0,438])c.fillRect(x,0,74,2048)
  c.fillStyle='#50576c'
  for(const x of [72,438])c.fillRect(x,0,4,2048)
  c.fillStyle='#6f502c'
  for(const x of [39,473])c.fillRect(x,0,7,2048)
  c.fillStyle='#0a0b19'
  for(let y=10;y<2048;y+=24){
    c.fillRect(0,y,74,1);c.fillRect(438,y,74,1)
  }
  for(let y=90;y<2048;y+=230){
    c.fillRect(80,y,8,18);c.fillRect(424,y,8,18)
    const x=y%4===0?332:172
    c.save()
    c.fillStyle='#313348'
    c.beginPath();c.arc(x,y,12,0,Math.PI*2);c.fill()
    c.strokeStyle='#737f92';c.lineWidth=1;c.stroke()
    c.strokeStyle='#10182f';c.lineWidth=1.5
    c.beginPath();c.arc(x,y,9,0,Math.PI*2);c.stroke()
    c.fillStyle='#171929'
    for(let k=0;k<5;k++)c.fillRect(x-6,y-6+k*3,12,1)
    c.restore()
  }
  for(let i=0;i<45;i++){
    let x=rand()*353+79,y=rand()*2048
    c.beginPath();c.moveTo(x,y)
    for(let k=0;k<18;k++){
      x+=rand()*6-2;y+=rand()*5-2
      c.lineTo(x,y)
    }
    c.strokeStyle='#06071970';c.stroke()
  }
  const pixel=c.getImageData(0,0,512,2048).data
  const wet=new Uint32Array(512*2048)
  for(let y=0;y<2048;y++){
    const ripple=(rand()-.5)*5
    for(let x=0;x<512;x++){
      const grain=.71+rand()*.42
      const dx=(x>76 && x<435 && Math.abs(x-256)<151)?Math.round((ripple+(rand()-.5)*4.1)*.66):0
      const i=(y*512+x+dx)*4
      wet[y*512+x]=Math.min(255,pixel[i]*grain)|(Math.min(255,pixel[i+1]*grain)<<8)|(Math.min(255,pixel[i+2]*grain)<<16)
    }
  }
  const moon=canvas(512,512), m=moon.getContext('2d')
  glow(m,256,256,256,palette.index?palette.moon:'#ff2038',.83)
  const disk=m.createRadialGradient(259,206,0,256,256,121)
  disk.addColorStop(0,palette.index?palette.horizon:'#aa1321');disk.addColorStop(1,palette.moon)
  m.fillStyle=disk;m.beginPath();m.arc(256,256,117,0,Math.PI*2);m.fill();m.clip()
  for(let i=0;i<2600;i++){
    m.fillStyle=i%3?'#240c2511':'#ffe48214'
    m.fillRect(126+rand()*254,126+rand()*254,rand()*14,rand()*7)
  }
  if(palette.weather==='eclipse'){
    m.fillStyle='#0b0a11';m.beginPath();m.arc(256,256,109,0,Math.PI*2);m.fill()
  }
  // Silhouettes extend below the horizon even on the highest skybridges.
  const skyline=canvas(1024,256), far=skyline.getContext('2d')
  for(let layer=0;layer<2;layer++){
    for(let x=-12;x<1024;){
      const span=7+Math.floor(rand()*18), top=13+layer*22+Math.floor(rand()*35)
      far.fillStyle=layer?'#0e152a':'#1a2239'
      far.fillRect(x,top,span,256-top)
      if(rand()<.26){
        far.fillRect(x+4,top-9,1,10)
        far.fillStyle=palette.ember;far.fillRect(x+4,top-10,1,1)
      }
      far.fillStyle=rand()<.45?palette.ember+'79':'#5686b682'
      for(let y=top+3;y<158;y+=5)for(let n=2;n<span-2;n+=4){
        if(rand()<.29)far.fillRect(x+n,y,2,2)
      }
      x+=span
    }
  }
  const fog=new Uint32Array(65)
  for(let i=0;i<65;i++)fog[i]=Math.round(255*Math.exp(-i*i*.00088))<<24
  const shops=new Uint32Array(walls.getContext('2d').getImageData(0,0,3072,768).data.buffer)
  const raster=canvas(1,1)
  return {palette,moon,skyline,signs,wet,shops,fog,raster,props:streetArt().image,ctx:raster.getContext('2d'),frame:null,last:[]}
}

function projectStreet(ctx,cam,art){
  const width=ctx.canvas.width, height=ctx.canvas.height
  const ratio=Math.min(.74,Math.sqrt(360000/(width*height)))
  const w=Math.max(1,Math.round(width*ratio)),h=Math.max(1,Math.round(height*ratio))
  const {raster,shops,wet,fog}=art
  const e=cam.matrixWorld.elements, p=cam.projectionMatrix.elements
  const X=e[12],Y=e[13],Z=e[14]
  const key=[w,h,X,Y,Z,e[8],e[9],p[0],p[5]]
  if(key.some((a,i)=>Math.abs(a-art.last[i])>.00002 || art.last[i]===undefined)){
    art.last=key
    if(raster.width!==w || raster.height!==h || !art.frame){
      raster.width=w;raster.height=h
      art.frame=art.ctx.createImageData(w,h)
    }
    const pix=new Uint32Array(art.frame.data.buffer)
    // Each scanline shares its ground intersection depth (small camera kick ignored).
    const xStep=e[0]*2/(w*p[0]), zStep=e[2]*2/(w*p[0])
    let index=0
    for(let y=0;y<h;y++){
      const v=(1-(2*y+1)/h)/p[5]
      let rx=e[4]*v-e[8]-e[0]/p[0],rz=e[6]*v-e[10]-e[2]/p[0]
      const ry=e[5]*v-e[9], floor=ry<0?Math.min(64,-Y/ry):64
      const fade=fog[floor|0]
      for(let x=0;x<w;x++,index++,rx+=xStep,rz+=zStep){
        const wx=X+floor*rx
        if(wx<-7.82 || wx>7.82){
          const side=wx<0?-1:1, t=(side*7.82-X)/rx
          const tx=(((Z+t*rz)*side-(side>0?4:0)+1024)*48|0)%3072
          const yWall=Y+t*ry, ht=14.7+((tx/384|0)%4)
          if(yWall>=ht){pix[index]=0;continue}
          const ty=767-(yWall*768/ht|0)
          pix[index]=(shops[ty*3072+tx]&0xffffff)|fog[t|0]
        }else if(floor===64){
          pix[index]=0
        }else{
          const z=(-(Z+floor*rz)*32|0)&2047
          pix[index]=wet[(z<<9)+((wx+8)*32|0)]|fade
        }
      }
    }
    art.ctx.putImageData(art.frame,0,0)
  }
  ctx.drawImage(raster,0,0,width,height)
}

export function drawStreet(ctx,cam,time,progress,alertLevel=0,light,course){
  const palette=district(course), {tints,weather}=palette
  // Keep only the currently played district's large pixel atlases.
  if(cache?.palette!==palette)cache=assets(palette)
  const art=cache
  const goal=course?.goal??160, finish=course?.at(goal)||{x:0,y:0}
  const heightAt=z=>course?.at(Math.max(0,Math.min(goal,-z))).y||0
  const gateScale=shrineScale(finish)
  let onGate=false
  const w=ctx.canvas.width,h=ctx.canvas.height, focal=h*.5*cam.projectionMatrix.elements[5]
  const m=cameraMatrix.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse).elements
  function at(x,y,z){
    if(onGate){x=x*gateScale+finish.x;y+=finish.y}
    const depth=Math.max(.6,m[3]*x+m[7]*y+m[11]*z+m[15])
    return [(.5+.5*(m[0]*x+m[4]*y+m[8]*z+m[12])/depth)*w,
      (.5-.5*(m[1]*x+m[5]*y+m[9]*z+m[13])/depth)*h,focal/depth]
  }
  const [sx,sy,r]=at(cam.position.x,cam.position.y+15.5,cam.position.z-100)
  const sky=ctx.createLinearGradient(0,0,0,h*.38)
  sky.addColorStop(0,palette.night);sky.addColorStop(.6,palette.horizon);sky.addColorStop(1,palette.index?palette.mist:'#1f2845')
  ctx.fillStyle=sky;ctx.fillRect(0,0,w,h)
  ctx.drawImage(art.moon,sx-17.3*r,sy-17.3*r,34.6*r,34.6*r)
  const base=sy+7*r
  ctx.globalAlpha=.52
  ctx.drawImage(art.skyline,sx-64*r,base,128*r,32*r)
  ctx.fillStyle='#0e152a'
  ctx.fillRect(sx-64*r,base+32*r,128*r,Math.max(0,h-base-32*r))
  ctx.globalAlpha=1
  if(cam.position.y>8){
    // Rooftop skyline behind the heights. Anchor every tower in world space.
    for(let i=Math.floor((cam.position.z-55)/8);i<Math.ceil(cam.position.z/8);i++){
      for(const side of [-1,1]){
        const z=i*8, d=cam.position.z-z
        if(d<2 || d>55)continue
        const top=20+mod(i*7+3*side,14)
        const [x,y,k]=at((17+mod(i*5,4))*side,top,z)
        if(x<-4*k||x>w+4*k)continue
        ctx.globalAlpha=Math.exp(-.00078*d*d)
        ctx.fillStyle='#101627';ctx.fillRect(x-3.2*k,y,6.4*k,top*k)
        ctx.fillStyle=palette.ember
        ctx.fillRect(x-3.2*k,y,6.4*k,.12*k)
        for(let j=1;j<top;j+=1.8){
          ctx.fillStyle=mod(i+Math.floor(j),4)?'#344060':tints[mod(i+side+Math.floor(j),8)]
          ctx.fillRect(x-2.8*k,y+j*k,5.6*k,.31*k)
        }
      }
    }
    ctx.globalAlpha=1
  }
  projectStreet(ctx,cam,art)
  // A few small moving highlights at the nearest raindrop positions.
  ctx.strokeStyle='#c3e9ff40';ctx.lineWidth=.71
  if(weather==='rain'||weather==='mist')for(let i=0;i<64;i++){
    const u=mod(i*.920175+Math.sin(i*.7)*.41,1)
    const life=mod(time*(.53+u*.65)+i*.385,1)
    const x=u*10.24-5.12, z=mod(i*.75343*12+progress,12)-progress-10
    const p=at(x,0,z), radius=(.03+life*.124)*p[2]
    if(p[0]<0 || p[0]>w || p[1]>h)continue
    ctx.globalAlpha=(1-life)*.75
    ctx.beginPath();ctx.ellipse(p[0],p[1],radius,radius*Math.min(.71,p[2]*3.3/focal),0,0,Math.PI*2);ctx.stroke()
  }
  ctx.globalAlpha=1
  if(light?.power){
    const [x,y,r]=at(light.x,0,-light.s)
    ctx.save();ctx.translate(x,y);ctx.scale(1,.57)
    ctx.globalCompositeOperation='lighter'
    glow(ctx,0,0,r*2.87,'#ffda9e',light.power*.78/(1+.21*heightAt(-light.s)**2))
    ctx.restore()
  }
  function decal(n,x,y,z,width,height){
    const [a,b,scale]=at(x,y,z)
    ctx.drawImage(art.props,n*256,0,256,512,a-width*scale*.5,b-height*scale*.5,width*scale,height*scale)
  }
  function line(a,b,color,weight){
    ctx.strokeStyle=color;ctx.lineWidth=Math.max(.65,weight)
    ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke()
  }
  function post(x,z,y,top,col,size){
    const a=at(x,y,z),b=at(x,top,z)
    line(a,b,col,size*a[2])
  }
  function wire(a,b,dip,color='#090918'){
    ctx.strokeStyle=color;ctx.lineWidth=Math.max(.68,h*.0013)
    ctx.beginPath();ctx.moveTo(a[0],a[1])
    ctx.quadraticCurveTo((a[0]+b[0])/2,(a[1]+b[1])/2+dip,b[0],b[1]);ctx.stroke()
  }
  const z0=cam.position.z
  for(let i=Math.floor((z0-1)/8);i>=Math.floor((z0-48)/8);i--){
    const z=i*8-1
    if(z0-z>3)for(const s of [-1,1]){
      const nearest=at(s*6.06,7.28,z)
      for(const lift of [7.28,7.56,8.36])wire(at(s*6.06,lift,z),at(s*6.06,lift,z-8),nearest[2]*.62)
      if(i%4===0 && z>-goal+1 && heightAt(z)<.5){
        wire(nearest,at(-s*6.06,7.3,z),nearest[2]*2.31)
        wire(at(s*6.1,7.61,z),at(-s*6.13,7.46,z),nearest[2]*1.97)
      }
    }
  }
  const posts=[]
  for(let i=Math.floor((z0-54)/8);i<=Math.ceil(z0/8);i++){
    for(const s of [-1,1]){
      const z=i*8+(s===1?4:0)
      posts.push({z:z-4,i,s})
    }
  }
  for(let z=-goal-24;z<=-goal;z+=6)if(z0-z<54)posts.push({z,torii:true})
  posts.sort((a,b)=>a.z-b.z)
  for(const {z,i,s,torii} of posts){
    const d=z0-z
    if(d<1.15 || d>52)continue
    ctx.globalAlpha=Math.exp(-.00119*d*d)
    onGate=!!torii
    if(torii){
      const k=at(0,4,z)[2]
      for(const side of [-1,1]){
        const x=side*5.57
        post(x,z,0,7,'#c11529',.63)
        post(x-.18*side,z,0,7,'#fa4530',.088)
        post(x,z,0,1.25,'#111323',.78)
        post(x,z,1.25,1.37,'#f0ad52',.82)
        for(let j=0;j<2;j++){
          const u=x-side*(1+j*.91)
          post(u,z,4.45,5.5,'#131327',.04)
          post(u,z,3.66,4.45,'#ffb963',.42)
          const p=at(u,4,z)
          glow(ctx,p[0],p[1],k*1.25,'#ff3f20',.64)
        }
        line(at(0,6.82,z),at(side*5,6.82,z),'#c71131',k*.53)
        line(at(side*5,6.82,z),at(side*8,7.41,z),'#c71131',k*.53)
        line(at(side*5,7.15,z),at(side*8,7.74,z),'#0c1323',k*.18)
      }
      line(at(-5,7.15,z),at(5,7.15,z),'#0c1323',k*.18)
      line(at(-7,5.56,z),at(7,5.56,z),'#d81730',k*.39)
      post(0,z,5.47,6.83,'#ffbf72',.84)
      post(0,z,5.53,6.76,'#121225',.75)
      decal(2,0,6.13,z,.81,1.32)
      wire(at(-5.56,5.41,z),at(5.56,5.41,z),k*1.3,'#f5d2b2')
      for(let j=-4;j<=4;j++)post(j,z,4.35+.021*j*j,4.8+.021*j*j,'#ffefd9',.11)
      continue
    }
    const n=mod(i*s+(s>0?-1:0),8),col=tints[n]
    const [x,y,k]=at(6.77*s,5.59+(n%3)*.34,z)
    if(x<-3*k || x>w+3*k)continue
    const span=1.22*k, height=(3.8+(n%3)*.23)*k
    const aa=at(7.33*s,3.13,z-3.75),bb=at(7.33*s,3.13,z+3.75)
    line(aa,bb,'#0d0e1b',k*.21)
    line(aa,bb,col,k*.027)
    ctx.fillStyle='#090d20';ctx.fillRect(x-span*.55,y-height*.516,span*1.1,height*1.032)
    ctx.drawImage(art.signs,n*160,0,160,576,x-span*.5,y-height*.5,span,height)
    glow(ctx,x,y,k*2.24,col,.28)
    if(n%2===1){
      for(const a of [-2.5,2.5]){
        const b=z+a, u=6.92*s
        post(u,b,2.24,3.1,'#141327',.044)
        post(u,b,2.25,2.86,'#ff3c25',.357)
        post(u,b,2.37,2.76,'#ff9869',.372)
        decal(5,u,2.55,b,.29,.51)
        const lamp=at(u,2.55,b)
        glow(ctx,lamp[0],lamp[1],lamp[2]*1.1,'#ff352d',.54)
      }
    }
    if(n===1||n===7){
      decal(1,7.07*s,1.05,z-1.32,1.04,1.81)
      const [u,v,r]=at(7.07*s,1.52,z-1.32)
      glow(ctx,u,v,r*1.21,'#60cfff',.41)
    }
    if(n===0||n===2||n===5){
      post(6.37*s,z+.46,.19,.7,'#17243b',.1)
      decal(0,6.37*s,1,z+.46,.56,1.15)
      for(const dz of [-2.2,2.2]){
        const [u,v,r]=at(5.56*s,0,z+dz)
        ctx.fillStyle='#0e1221';ctx.fillRect(u-.24*r,v-.087*r,r*.48,r*.12)
        ctx.fillStyle='#bd1532';ctx.beginPath()
        ctx.moveTo(u-.19*r,v-.08*r);ctx.lineTo(u+.19*r,v-.08*r)
        ctx.lineTo(u+.04*r,v-.73*r);ctx.lineTo(u-.04*r,v-.73*r);ctx.fill()
        ctx.fillStyle='#f1d6ad';ctx.fillRect(u-.102*r,v-.5*r,.204*r,.093*r)
      }
      line(at(5.56*s,.52,z-2.2),at(5.56*s,.52,z+2.2),'#ce9530',.058*k)
    }
    for(const a of [-2.86,0,2.86]){
      post(5.94*s,z+a,.1,.91,'#323b55',.14)
      post(5.94*s,z+a,.77,.9,'#ff6b39',.15)
    }
    line(at(5.94*s,.88,z-2.86),at(5.94*s,.88,z+2.86),'#465168',.081*k)
    line(at(5.94*s,.56,z-2.86),at(5.94*s,.56,z+2.86),'#2c354b',.059*k)
    if(i%2===0){
      const pole=6.14*s,b=z+2.89
      post(pole,b,.07,9.32,'#141b2d',.19)
      post(pole,b,.07,2.2,'#101523',.25)
      for(let j=0;j<4;j++)post(pole,b,.29+j*.41,.44+j*.41,'#e3a539',.264)
      const sensor=at(pole,2.36,b)
      if(b>-goal+1 && heightAt(b)<.65){
        const lamp=at(4.58*s,5.12,b)
        line(lamp,at(pole,5.12,b),'#111527',.133*lamp[2])
        line(at(4.03*s,5.1,b),at(5.12*s,5.1,b),'#d5faff',lamp[2]*.09)
        glow(ctx,lamp[0],lamp[1],lamp[2]*1.37,palette.index?col:'#4dbbff',.57)
      }
      ctx.fillStyle='#0c1223'
      ctx.fillRect(sensor[0]-sensor[2]*.31,sensor[1]-sensor[2]*.16,.62*sensor[2],sensor[2]*.32)
      ctx.fillStyle='#ff3041';ctx.fillRect(sensor[0]-sensor[2]*.16,sensor[1]-sensor[2]*.06,.32*sensor[2],sensor[2]*.12)
      glow(ctx,sensor[0],sensor[1],sensor[2]*(1+alertLevel),'#ff1834',.52+.44*alertLevel)
    }
  }
  ctx.globalAlpha=1
  if(alertLevel>0){
    const red=ctx.createLinearGradient(0,0,0,h)
    red.addColorStop(0,'#ae1226');red.addColorStop(.42,'#ff1c26');red.addColorStop(1,'#650819')
    ctx.fillStyle=red;ctx.globalAlpha=alertLevel*.3;ctx.fillRect(0,0,w,h);ctx.globalAlpha=1
  }
  ctx.strokeStyle='#b4dbff52';ctx.lineWidth=Math.max(.64,h*.001);ctx.beginPath()
  if(weather==='rain'||weather==='mist')for(let i=0;i<172;i++){
    const x=mod(i*.618033-time*.056,1)*w
    const y=mod(i*.3717+time*(.76+(i%7)*.087)+progress*.005,1)*h
    const len=h*.008*(1+i%3)
    ctx.moveTo(x,y);ctx.lineTo(x-len*.19,y+len)
  }
  ctx.stroke()
  ctx.fillStyle=palette.ember+'ba'
  const fall=weather==='snow'||weather==='petals'
  const count=weather==='snow'?188:weather==='fire'?97:39
  for(let i=0;i<count;i++){
    const x=mod(i*.7221+Math.sin(i+time)*.025,1)*w
    const y=mod(i*.3417+time*(fall?.06:weather==='fire'?-.081:-.02)*(1+i%5*.11),1)*h
    const size=1+(i%3)*.58
    ctx.fillRect(x,y,size,fall?size:size*1.25)
  }
}
