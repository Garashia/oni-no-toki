import * as THREE from 'three'

// The two pavements share a strip of eight shopfronts. The road mirrors the
// strip in the fragment shader so there is no second scene render on mobile.
const N = 8, W = 384, H = 768, HEIGHT = 16
const COLORS = ['#ff3b51','#32edff','#ff2740','#ff872e','#5dafff','#f52b62','#f73132','#1cc9ff']
const NAMES = ['朱雀堂','月光電機','赤鬼横丁','鳥ノ屋','東都薬局','夜光劇場','鬼火飯店','青葉通り']
const SIGNS = ['御守','月光','百鬼夜行','やきとり','薬局','夜光座','中華','青葉']
const ink = '#10162a'
const font = '"Yu Gothic", "Hiragino Sans", "Noto Sans CJK JP", sans-serif'
const serif = '"Yu Mincho", "Hiragino Mincho ProN", "Noto Serif CJK JP", serif'
function texture(width, height, paint, repeat = false) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  paint(canvas.getContext('2d'), width, height)
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  if (repeat) tex.wrapS = tex.wrapT = THREE.RepeatWrapping
  return tex
}

function neon(c, color, x, y, radius, intensity = 1) {
  const light = c.createRadialGradient(x,y,0,x,y,radius)
  light.addColorStop(0, color)
  light.addColorStop(.25, color + '61')
  light.addColorStop(1, color + '00')
  c.globalCompositeOperation = 'lighter'
  c.globalAlpha = intensity
  c.fillStyle = light
  c.fillRect(x-radius,y-radius,2*radius,2*radius)
  c.globalCompositeOperation = 'source-over'
  c.globalAlpha = 1
}

export function storefronts(rand) {
  const fronts = texture(N*W, H, c => {
    const rect = (color,x,y,w,h) => { c.fillStyle = color; c.fillRect(x,y,w,h) }
    for (let i=0; i<N; i++) {
      const col = COLORS[i]
      c.save()
      c.translate(i*W, 0)
      c.beginPath(); c.rect(0,0,W,H); c.clip()
      rect(['#1f2741','#182136','#222441','#142137'][i%4],0,0,W,H)
      for (let y=0; y<H; y+=11) rect('#06091c62',0,y,W,1)
      for (let x=0; x<W; x+=32) rect('#05081f44',x,0,1,H)
      // Four storeys, with blinds, dark mullions, silhouettes and window frames.
      const cols = (i%3)+3, span = (W-32)/cols
      for (let f=0; f<4; f++) {
        const y=f*144+22
        for (let k=0; k<cols; k++) {
          const x = 24 + k*span, w=span-16, h=61+8*(i%3)
          const lit=rand()<.35
          rect('#090d1a',x-5,y-6,w+10,h+14)
          rect('#374660',x-3,y-2,w+6,h+6)
          const window = c.createLinearGradient(0,y,0,y+h)
          window.addColorStop(0,lit?['#58b2da','#f1b188','#7ae1fd','#315d97'][Math.floor(rand()*4)]:'#1d2946')
          window.addColorStop(1,lit?'#202a4a':'#0d1326')
          rect(window,x,y,w,h)
          const shade=rand()*h*.62
          rect('#070e24bf',x,y,w,shade)
          for(let a=shade;a<h;a+=6) rect('#0206194d',x,y+a,w,2)
          if(lit) rect('#bdffff9a',x+7,y+shade+3,w-17,3)
          rect(ink,x+w*.5-2,y,4,h)
          rect(ink,x,y+h*.7,w,3)
          if((f+i)%3===1){
            rect(ink,x-6,y+h-26,w+12,4)
            for(let j=x-6;j<x+w+8;j+=11) rect(ink,j,y+h-26,2,33)
          }
        }
        rect('#354362',0,y+100,W,3)
        rect('#0b1122',0,y+103,W,9)
      }
      for (let n=0; n<12000; n++)
        rect(n%2?'#10112f3a':'#5260ad15',rand()*W,rand()*H,1+rand()*3,rand()*6)
      // Street-level shops, shutters, posters and vending machines.
      rect('#070b1b',0,559,W,209)
      rect('#11162b',10,621,W-20,130)
      for(let k=0; k<5; k++){
        const x = k*66+25
        if(i%3===0 && k<3){
          rect('#323a50',x,620,66,120)
          for(let y=622;y<738;y+=5)rect('#161a30',x,y,66,2)
          rect('#111828',x,732,66,7)
        }else{
          const glass = c.createLinearGradient(0,620,0,719)
          glass.addColorStop(0,col + '8a')
          glass.addColorStop(1,'#0d1326')
          rect(glass,x,620,60,106)
          for(let j=0; j<3; j++){
            for(let n=0;n<6;n++) rect(rand()>.5?'#ece9ce4f':'#090f1f9f',x+1+10*n,647+23*j,8,-4-rand()*13)
            rect(ink,x,647+23*j,60,4)
          }
          rect('#0e1326',x+26,618,5,108)
          rect('#a2b7ce',x+10,668,2,20)
        }
      }
      rect(col,14,565,W-28,50)
      rect(i%2?'#0b1022':'#2c0b1e',17,568,W-34,44)
      c.fillStyle=i%2?col:'#fff8de'
      c.font='900 35px '+(i%2?font:serif)
      c.textAlign='center'
      c.shadowColor=col; c.shadowBlur=10
      c.fillText(NAMES[i].split('').join(' '),W/2,603)
      c.shadowBlur=0
      rect('#0d1427',5,615,W-10,5)
      for (let a=18; a<W; a+=89) neon(c,col,a,598,160,.13)
      rect('#091227',0,741,W,27)
      if(i%2===0){
        rect('#a3adc6',W-90,644,60,96)
        rect('#152c46',W-87,648,54,45)
        for(let j=0;j<3;j++)for(let n=0;n<6;n++){
          rect([col,'#effaff','#61c6de'][Math.floor(rand()*3)],W-85+n*8,650+j*14,5,9)
          rect('#cfffff',W-86,660+j*14,50,2)
        }
        rect('#db3546',W-87,695,54,8); rect(ink,W-75,721,34,10)
        neon(c,'#54ceff',W-60,665,140,.32)
      }
      // Wall-mounted vents, service hatches, and rain pipes.
      for (let n=0; n<2; n++) {
        const x=n?W-16:10, y=510-n*144
        rect('#0a0d20',x-5,0,12,H)
        rect('#3e4561',x-4,0,6,H)
        for(let j=8;j<H;j+=60) rect(ink,x-5,j,10,5)
        const a=n?x-80:x+12
        rect('#070d23',a-3,y,70,41)
        rect('#384363',a,y-5,63,36)
        for(let j=0;j<8;j++) rect('#141d3a',a+3,y+j*3,29,2)
        c.fillStyle=ink
        c.beginPath(); c.arc(a+46,y+13,13,0,2*Math.PI); c.fill()
        for(let j=0;j<6;j++) rect('#475068',a+36+j*4,y+2,1,23)
      }
      c.restore()
    }
  },true)
  fronts.anisotropy = 4
  const signs = texture(160*N,576,c=>{
    for(let i=0;i<N;i++){
      c.save()
      c.translate(i*160,0)
      const col=COLORS[i], chars=Array.from(SIGNS[i])
      c.fillStyle=ink; c.fillRect(0,0,160,576)
      c.fillStyle=col; c.fillRect(3,3,154,570)
      c.fillStyle=i%3===0? '#2b091b':i%3===1?'#051d32':'#240a1b'
      c.fillRect(7,8,146,560)
      c.shadowColor=col; c.shadowBlur=20
      c.strokeStyle=col; c.lineWidth=4; c.strokeRect(15,20,130,536)
      c.lineWidth=2
      c.fillStyle=col
      c.fillRect(29,34,102,30); c.fillRect(29,510,102,30)
      c.textAlign='center'
      c.textBaseline='middle'
      c.font='900 17px '+font; c.fillStyle=ink
      c.fillText('第  '+(i+1)+'  区',80,50)
      c.fillText('営業中',80,525)
      const line = 420/chars.length
      c.font='900 '+Math.min(105,line-5)+'px '+(i%2?font:serif)
      c.fillStyle=i%3===0?'#fff4cc':i%3===1?'#beffff':'#ffd1cb'
      chars.forEach((str,k)=>c.fillText(str,80,74+line*(k+.5)))
      c.restore()
    }
  })
  // A blurred emissive copy of the storefronts is the reflection probe.
  const reflection = texture(2048,512,(c,w,h)=>{
    c.drawImage(fronts.image,0,0,w,h)
    for(let i=0;i<N;i++){
      const x=(i+.5)*w/N
      c.drawImage(signs.image,i*160,0,160,576,x-27,245,54,157)
      neon(c,COLORS[i],x,397,160,.86)
      neon(c,COLORS[i],x,320,114,.58)
    }
    const clone = document.createElement('canvas')
    clone.width=w; clone.height=h
    clone.getContext('2d').drawImage(c.canvas,0,0)
    c.filter='blur(4px)'; c.drawImage(clone,0,0)
  },true)
  return {fronts,signs,reflection}
}

// Periodic value noise with three roughness scales packed into RGB.
function noiseMap(rand){
  const n=256, data=new Uint8Array(n*n*4)
  const coarse=Float32Array.from({length:n*n},rand)
  const at=(i,j,s)=>coarse[(i%s)*n+(j%s)]
  function value(x,y,s){
    const u=x*s/n, v=y*s/n, a=u|0, b=v|0, f=u-a, g=v-b
    return ((1-f)*at(a,b,s)+f*at(a+1,b,s))*(1-g)+((1-f)*at(a,b+1,s)+f*at(a+1,b+1,s))*g
  }
  for(let x=0;x<n;x++) for(let y=0;y<n;y++){
    const i=4*(x*n+y)
    data[i]=255*rand()
    data[i+1]=255*(.57*value(x,y,64)+.43*value(x,y,128))
    data[i+2]=255*(.4*value(x,y,8)+.35*value(x,y,16)+.25*value(x,y,32))
    data[i+3]=255
  }
  const map=new THREE.DataTexture(data,n,n)
  map.wrapS=map.wrapT=THREE.RepeatWrapping
  map.magFilter=THREE.LinearFilter
  map.minFilter=THREE.LinearMipmapLinearFilter
  map.generateMipmaps=true
  map.needsUpdate=true
  return map
}

function addSky(scene,uniforms){
  const sky = new THREE.Mesh(new THREE.BoxGeometry(2,2,2),new THREE.ShaderMaterial({
    uniforms,side:THREE.BackSide,depthWrite:false,
    vertexShader:`
      varying vec3 vDir;
      void main(){
        vDir=position;
        vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position=p.xyww;
      }`,
    fragmentShader:`
      uniform sampler2D grain;
      uniform float alert, clock;
      varying vec3 vDir;
      float hash(float x){return fract(sin(x*53.27)*1933.123);}
      void main(){
        vec3 dir=normalize(vDir);
        vec2 uv=dir.xy;
        vec2 p=uv-vec2(.003,.153);
        float r=length(p);
        vec3 cloud=texture2D(grain,uv*vec2(.9,6.)+vec2(clock*.0017,0.)).rgb;
        float vapor=cloud.b*.64+cloud.g*.28+cloud.r*.08;
        vec3 color=mix(vec3(.042,.065,.148),vec3(.002,.003,.025),smoothstep(.035,.34,uv.y));
        vec3 red=vec3(1.,.028,.037);
        color*=.55+vapor;
        color+=red*(.48+.22*alert)*exp(-max(0.,r-.078)*14.)*(.18+.92*vapor);
        color+=red*.18*alert;
        vec3 rock=texture2D(grain,p*4.).rgb;
        float crater=rock.b*.6+rock.g*.31+rock.r*.09;
        vec3 disk=mix(vec3(.39,.002,.008),vec3(1.24,.052,.025),crater+smoothstep(.057,.086,r)*.42);
        color=mix(color,disk,1.-smoothstep(.080,.081,r));
        color*=1.-.57*smoothstep(.56,.77,vapor);
        for(int i=0;i<2;i++){
          float k=float(i);
          vec2 cell=uv*vec2(47.-11.*k,143.-30.*k)+17.*k;
          float b=floor(cell.x);
          float h=(.032+.058*hash(b))*(1.13-.32*k);
          float x=fract(cell.x);
          if(uv.y<h){
            color=vec3(.023,.026,.068)*(1.-.45*k);
            if(fract(cell.y)<.4 && fract(x*5.)<.37 && hash(floor(cell.y)*13.+b+floor(x*5.))<.25)color+=vec3(.022,.07,.124);
          }else if(abs(x-.55)<.02 && uv.y<h+.024 && hash(b)>.52){
            color=uv.y>h+.021?red:vec3(.023,.026,.068);
          }
        }
        // The distant keep is a silhouette of staggered, swept eaves.
        float dx=abs(uv.x+.018);
        for(int layer=0;layer<4;layer++){
          float j=float(layer);
          float y=uv.y-.063-j*.012;
          float w=.036-.005*j;
          float q=dx/w;
          if(q<.65 && y>-.027 && y<.002) {
            color=vec3(.022,.021,.047);
            if(y<-.002 && y>-.007 && fract(q*6.)<.55)color=vec3(.34,.058,.02);
          }
          if(q<1. && y>-.002 && y<.002+.016*pow(1.-q,3.)+.004*q*q*q)
            color=vec3(.012,.014,.03);
        }
        if(dx<.0011 && uv.y<.122 && uv.y>.104)color=vec3(.015,.015,.032);
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`
  }))
  sky.frustumCulled=false
  sky.renderOrder=100
  scene.add(sky)
}

function addRoad(scene,uniforms){
  const road = new THREE.Mesh(new THREE.PlaneGeometry(12,229),new THREE.ShaderMaterial({
    uniforms,
    vertexShader:`
      varying vec3 world;
      void main(){
        world=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,
    fragmentShader:`
      uniform sampler2D grain, reflection;
      uniform float clock, alert;
      uniform vec3 mist;
      varying vec3 world;
      float line(float x,float center,float width){
        float t=abs(x-center)-width;
        return 1.-smoothstep(-.014,.014,t);
      }
      void main(){
        vec3 ray=world-cameraPosition;
        float dist=length(ray);
        vec2 p=world.xz;
        vec3 grit=texture2D(grain,p*.27).rgb;
        vec3 puddle=texture2D(grain,p*vec2(.069,.125)).rgb;
        vec3 noise=texture2D(grain,p*vec2(.049,.23)+clock*.013).rgb;
        float wet=smoothstep(.27,.74,.68*puddle.b+.32*grit.b);
        float rough=(.66-wet*.46)*(.2+.8*smoothstep(2.,12.,dist));
        float dx=ray.x+(grit.g-.5)*.38+(puddle.b-.5)*.14;
        float side=sign(dx);
        float k=clamp((7.38-side*p.x)/max(abs(dx),.01),0.,24.);
        vec2 uv=vec2((side*(p.y+ray.z*k)+(side>0.?-4.:0.))/64.,-ray.y*k/16.);
        uv+=rough*vec2((grit.r-.5)*.08+(noise.g-.5)*.07,(puddle.r-.5)*.28+(grit.g-.5)*.63+(noise.b-.5)*.28);
        vec3 reflected=texture2D(reflection,vec2(uv.x,clamp(uv.y,.01,.99)),-1.1).rgb;
        reflected*=1.-smoothstep(.58,1.1,uv.y);
        vec3 road=vec3(.004,.009,.019)*(.61+grit.r*.47+puddle.b*.56);
        float x=abs(p.x);
        float stripe=line(x,4.98,.068)+line(x,5.42,.033);
        float crossing=(1.-step(.46,fract((p.x+.18)/1.04)))*line(mod(p.y+3.,40.),.9,.9)*step(x,4.76);
        float stopLine=line(mod(p.y+3.,40.),2.64,.105)*step(x,4.76);
        float paint=clamp(stripe+crossing+stopLine,0.,1.)*smoothstep(.25,.59,.5*grit.r+.5*puddle.g);
        road+=vec3(.17,.213,.24)*paint*(.53+.47*grit.g);
        float middle=line(x,0.,.05)*step(.48,fract((p.y+1.2)/6.))*step(4.,mod(p.y+3.,40.));
        road+=middle*vec3(.21,.126,.045)*grit.r;
        float center=exp(-abs(dx*3./dist+.018+(grit.g-.5)*.16)*5.);
        float hot=exp(-abs(x-4.62)*1.45);
        float cone=exp(-abs(mod(p.y+10.+side*2.,16.)-8.)*.37);
        vec3 red=vec3(1.,.012,.018);
        road+=reflected*(.18+wet*.55+grit.r*.46)*(.86-paint*.28);
        road+=red*center*(.073+.13*wet)*(.18+grit.r*.82)*smoothstep(2.,15.,dist);
        road+=vec3(.072,.19,.26)*hot*cone*(.5+wet);
        road+=red*.19*exp(-abs(p.y+160.)*.24);
        road=mix(road,road*vec3(1.3,.38,.48)+red*(.045+.15*hot+.11*center)*(.52+grit.g),alert);
        float fog=1.-exp(-.00081*dist*dist);
        gl_FragColor=vec4(mix(road,mist,fog),1.);
        #include <colorspace_fragment>
      }`
  }))
  road.renderOrder=5
  road.rotation.x=-Math.PI/2
  road.position.z=-94
  scene.add(road)
}

function architecture(scene, maps, rand) {
  // Merge textured planes and instance repeated props. All scenery is unlit
  // with baked signage so the player's moving lights cost nothing here.
  const cube=[], poles=[], arcs=[], visors=[], lamps=[], adverts=[], walls=[]
  const color = new THREE.Color()
  const point = new THREE.Object3D()
  const box = (x,y,z,w,h,d,tint,rz=0,ry=0,rx=0) => cube.push([x,y,z,w,h,d,tint,rz,ry,rx])
  const post = (x,y,z,r,h,tint) => poles.push([x,y,z,r,h,r,tint,0,0,0])
  const halo = (x,y,z,w,h,col,strength=1) => visors.push([x-w/2,z,x+w/2,z,y-h/2,y+h/2,0,1,col,strength])
  const beacon = (x,y,z) => lamps.push([x-1.3,z,x+1.3,z,y-1.6,y+1.6,0,1,'#ff173d',1])
  const cable = (x,y,z,x1,y1,z1,dip) => {
    for(let i=0;i<10;i++)for(let k=i;k<i+2;k++){
      const t=k/10
      arcs.push(x+t*(x1-x), y+t*(y1-y)-4*t*(1-t)*dip, z+t*(z1-z))
    }
  }
  const dark='#090f1e', steel='#29344c', bright='#596581', red='#cc102e'
  for (const side of [-1,1]){
    const offset=side>0?4:0
    const b=(x,...args)=>box(side*x,...args)
    // Curb, pavement, slot drain, and roadside crash barriers.
    b(7.05,.005,-89,2.84,.27,208,'#161d34')
    b(5.68,.1,-89,.16,.15,208,'#3d4961')
    b(5.85,.147,-89,.17,.015,208,dark)
    for(let i=0;i<25;i++){
      const z=offset+8-8*i
      const j=(side*(z-offset)/8+(side<0?0:-1)+N*4)%N
      const col=COLORS[j]
      const wallX=7.73+rand()*.43
      const height=HEIGHT+(rand()-.67)*5
      const z1=side<0?z:z-8,z2=side<0?z-8:z
      const s=z-4
      b(wallX+2.55,height*.5,s,5,height,7.95,'#131a31')
      walls.push([side*wallX,z1,side*wallX,z2,.07,height,j/N,(j+1)/N,'#e0e5f3',1])
      b(wallX-.045,1.84,z,.31,3.65,.24,steel)
      for(let k=0;k<3;k++){
        const y=height*(.278+k*.187)
        b(wallX-.15,y,s,.52,.095,8.02,dark)
        b(wallX-.25,y-.08,s,.32,.052,8.02,steel)
      }
      b(wallX-.38,height*.196,s,1,.185,7.4,ink)
      b(wallX-.88,height*.196-.062,s,.033,.037,7.35,col)
      b(wallX-.88,height*.196+.079,s,.033,.032,7.35,bright)
      b(7,.142,z,.18,.012,7.95,'#5a483f')
      // Multiple heights of two-sided neon projecting signs.
      const cy=5.24+rand()*1.68, sx=wallX-1.05, sw=1.02+rand()*.38, sh=3.4+rand()*1.47
      for(let k of [-1,1])b(sx+.2,cy+k*sh*.345,s,1.85,.105,.19,steel)
      b(sx,cy,s,sw+.12,sh+.12,.37,dark)
      b(sx-sw*.5-.056,cy,s,.014,sh-.06,.19,col)
      adverts.push([side*sx-sw*.5,s+.19,side*sx+sw*.5,s+.19,cy-sh*.5,cy+sh*.5,(j+.005)/N,(j+.995)/N,'#ffffff',1])
      halo(side*sx,cy,s+.23,sw*3.75,sh*1.73,col,.45)
      halo(side*(wallX-.97),2,s+.6,3,4,col,.25)
      if (j%3===0 || j===5){
        for(const dz of [-2.4,2.4]){
          const px=side*(wallX-.87), py=height*.196-.49, pz=s+dz
          post(px,py,pz,.177,.56,'#ff2537')
          post(px,py,pz,.182,.43,'#ff513b')
          post(px,py,pz,.184,.29,'#ff8a5f')
          for(const y of [-.302,.302])post(px,py+y,pz,.124,.074,dark)
          post(px,py+.377,pz,.013,.184,dark)
          halo(px,py,pz+.19,2.14,2.73,'#ff2016',.84)
        }
      }
      if (j%3!==0){
        b(5.93,.795,s,.12,.17,5.8,'#353c52')
        b(5.93,.884,s,.084,.02,5.8,'#8198a6')
        b(5.93,.536,s,.065,.058,5.77,steel)
        for(let k of [-2.69,0,2.69]){
          b(5.93,.511,s+k,.15,.81,.15,steel)
          b(5.845,.784,s+k,.024,.11,.23,'#ff7840')
        }
      }else{
        for(let k=0;k<3;k++){
          const p=s+2.3-k*2.3
          post(side*5.84,.52,p,.073,.91,'#a42332')
          post(side*5.84,.831,p,.078,.104,'#ffe2b8')
        }
      }
      if(i%2===0){
        // Steel utility poles, cross-arms, ceramics, hanging cable bundles.
        const p=z-.92
        post(side*6.27,4.7,p,.104,9.4,steel)
        post(side*6.27,1.14,p,.147,2.2,dark)
        for(let k=0;k<4;k++)post(side*6.27,.42+.39*k,p,.15,.14,'#e1a538')
        for(const y of [7.38,8.78]){
          b(6.27,y,p,1.86,.079,.11,dark)
          for(const x of [5.53,5.93,6.65,7.02]){
            post(side*x,y+.11,p,.054,.22,bright)
            cable(side*x,y+.2,p,side*x,y+.2,p-16,.98+rand()*.47)
          }
        }
        if(i%4===0){
          for(let k=0;k<2;k++)cable(side*6.27,7.5+k*.21,p,-side*6.27,7.5+k*.21,p-side*4,1.1+rand()*.84)
        }
        b(6.24,3.68,p,.54,.78,.5,'#171d2b')
        b(6.24,3.68,p+.259,.4,.6,.022,steel)
        b(5.45,5.13,p,1.7,.084,.119,dark)
        b(4.62,5.12,p,1.18,.17,.42,steel)
        b(4.62,5.04,p+.042,1.06,.085,.37,'#d3fbff')
        halo(side*4.62,5.03,p+.32,4.3,2.76,'#50bfff',.71)
        // Red sensor lights and high-visibility road edge markers.
        b(5.96,2.35,p,.54,.39,.45,dark)
        b(5.96,2.35,p+.248,.34,.17,.045,'#ff5254')
        beacon(side*5.96,2.35,p+.3)
        halo(side*5.96,2.35,p+.3,2.4,1.82,'#ff202c',.49)
      }
    }
  }
  // Shrine threshold. A line of gates beyond the finish recedes into the mist.
  for(let i=0;i<5;i++){
    const z=-160-i*6
    for(const s of [-1,1]){
      const x=s*5.55
      post(x,3.58,z,.32,7.12,red)
      post(x,.68,z,.415,1.36,dark)
      post(x,1.36,z,.426,.122,'#cc8a40')
      post(x,6.71,z,.465,.17,dark)
      post(x,6.87,z,.498,.125,'#dfac59')
      box(x-s*.215,3.94,z+.24,.083,5,.095,'#ff5c39')
      box(s*6.63,7.14,z,3.62,.54,.98,red,s*.17)
      box(s*6.63,7.45,z,3.95,.17,1.34,dark,s*.17)
      box(s*6.63,6.934,z,3.62,.068,1.01,'#ff7846',s*.17)
      halo(x,3,z+.64,4.3,9,'#ff202c',.35)
      for(const l of [1,2]){
        const u=x-s*l*.87
        post(u,4.92,z,.016,1.04,dark)
        post(u,4.19,z,.218,.81,'#ff6646')
        post(u,4.19,z,.224,.63,'#ffc774')
        post(u,4.625,z,.195,.084,dark)
        post(u,3.748,z,.195,.084,dark)
        halo(u,4.19,z+.27,2.5,3.1,'#ff4b1d',.83)
      }
    }
    box(0,6.84,z,10.12,.58,1.02,red)
    box(0,7.14,z,10.3,.18,1.37,dark)
    box(0,6.6,z,10.12,.058,1.07,'#ff7846')
    box(0,5.68,z,14,.34,.48,red)
    box(0,5.52,z,14,.05,.52,'#ff663d')
    box(0,6.23,z,.92,1.49,.78,'#f3be6a')
    box(0,6.23,z+.05,.82,1.38,.8,dark)
    for(let k=-1;k<2;k++)cable(-5.6,5.43+k*.025,z,5.6,5.43+k*.025,z,.61)
    for(let k=-4;k<5;k++){
      const y=4.82+.61*(k/5.6)**2
      box(k,y-.133,z,.14,.29,.033,'#ffefdb',-.46)
      box(k+.061,y-.335,z,.14,.235,.033,'#ffefdb',.46)
    }
  }

  function instances(geometry,list){
    const mesh=new THREE.InstancedMesh(geometry,new THREE.MeshBasicMaterial({toneMapped:false}),list.length)
    list.forEach(([x,y,z,w,h,d,tint,rz,ry,rx],index)=>{
      point.position.set(x,y,z)
      point.scale.set(w,h,d)
      point.rotation.set(rx,ry,rz)
      point.updateMatrix()
      mesh.setMatrixAt(index,point.matrix)
      mesh.setColorAt(index,color.set(tint))
    })
    scene.add(mesh)
  }
  instances(new THREE.BoxGeometry(),cube)
  instances(new THREE.CylinderGeometry(1,1,1,10),poles)
  const wires=new THREE.BufferGeometry()
  wires.setAttribute('position',new THREE.Float32BufferAttribute(arcs,3))
  scene.add(new THREE.LineSegments(wires,new THREE.LineBasicMaterial({color:'#060b19'})))
  const flare=texture(128,128,c=>neon(c,'#ffffff',64,64,64))
  function batch(planes,map,light=false){
    const positions=[],uvs=[],colors=[],indices=[]
    planes.forEach(([x,z,x2,z2,y,y2,u,v,col,power],i)=>{
      positions.push(x,y,z, x2,y,z2, x2,y2,z2, x,y2,z)
      uvs.push(u,0,v,0,v,1,u,1)
      color.set(col).multiplyScalar(power)
      for(let j=0;j<4;j++) colors.push(color.r,color.g,color.b)
      const a=i*4; indices.push(a,a+1,a+2,a,a+2,a+3)
    })
    const g=new THREE.BufferGeometry()
    g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3))
    g.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2))
    g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3))
    g.setIndex(indices)
    const mat=new THREE.MeshBasicMaterial({map,vertexColors:true,toneMapped:false,
      transparent:light,depthWrite:!light,blending:light?THREE.AdditiveBlending:THREE.NormalBlending})
    // Additive sprites must fade to black rather than adding fog pixels.
    if (light) mat.onBeforeCompile=shader=>{
      shader.fragmentShader=shader.fragmentShader.replace('#include <fog_fragment>',
        'gl_FragColor.a *= 1. - smoothstep(12.,42.,vFogDepth);')
    }
    scene.add(new THREE.Mesh(g,mat))
    return mat
  }
  batch(walls,maps.fronts)
  batch(adverts,maps.signs)
  batch(visors,flare,true)
  return batch(lamps,flare,true)
}

function weather(scene,rand,uniforms){
  // Weather follows distance, but each particle is fixed in world space
  // until it wraps behind the camera.
  for(const rain of [true,false]){
    const positions=[],tips=[]
    for(let i=0;i<(rain?1300:224);i++){
      const x=rand()*19-9.5,y=rand()*12,z=rand()*36
      positions.push(x,y,z)
      if(rain){positions.push(x,y,z);tips.push(0,1)}
      else tips.push(rand())
    }
    const geometry=new THREE.BufferGeometry()
    geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3))
    geometry.setAttribute('tip',new THREE.Float32BufferAttribute(tips,1))
    const mat=new THREE.ShaderMaterial({
      uniforms, transparent:true, blending:THREE.AdditiveBlending, depthWrite:false,
      vertexShader:`
        uniform float clock, progress;
        attribute float tip;
        varying float power;
        void main(){
          vec3 p=position;
          p.z=mod(p.z+progress,36.)-progress-31.;
          float seed=fract(position.x*2.+position.y*9.);
          ${rain?`
            p.y=mod(p.y-clock*(9.+seed*5.),12.);
            p.y+=tip*(seed*.18+.15);
            p.x-=p.y*.16;
            power=(1.-tip)*(.16+seed*.26);
          `:`
            p.y=mod(p.y+clock*(.36+seed*.53),12.);
            p.x+=sin(clock*.75+p.z)*.67;
            power=.55+.45*sin(seed*40.+clock*2.);
          `}
          vec4 mv=viewMatrix*vec4(p,1.);
          float z=-mv.z;
          power*=smoothstep(1.,4.,z)*(1.-smoothstep(13.,33.,z));
          gl_PointSize=clamp((12.+39.*tip)/max(1.,z),1.,6.);
          gl_Position=projectionMatrix*mv;
        }`,
      fragmentShader:`
        varying float power;
        uniform float alert;
        void main(){
          ${rain?`
            gl_FragColor=vec4(mix(vec3(.19,.33,.64),vec3(.61,.19,.27),alert),power);
          `:`
            float glow=clamp(1.-2.*distance(gl_PointCoord,vec2(.5)),0.,1.);
            gl_FragColor=vec4(1.,.092,.008,power*glow);
          `}
          #include <colorspace_fragment>
        }`
    })
    const particles=rain?new THREE.LineSegments(geometry,mat):new THREE.Points(geometry,mat)
    particles.frustumCulled=false
    scene.add(particles)
  }
}

export function createStreet(scene) {
  let seed=749
  function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  const dusk=new THREE.Color('#222948'), danger=new THREE.Color('#561c35')
  scene.background=dusk.clone()
  scene.fog=new THREE.FogExp2(dusk,.0285)
  const maps=storefronts(rand)
  const uniforms={
    grain:{value:noiseMap(rand)}, reflection:{value:maps.reflection},
    mist:{value:scene.fog.color}, alert:{value:0},clock:{value:0},progress:{value:0}
  }
  addSky(scene,uniforms)
  addRoad(scene,uniforms)
  const sensors=architecture(scene,maps,rand)
  weather(scene,rand,uniforms)
  return (dt,time,progress,alertLevel=0)=>{
    uniforms.clock.value=time
    uniforms.progress.value=progress
    uniforms.alert.value=alertLevel
    scene.fog.color.copy(dusk).lerp(danger,alertLevel)
    sensors.opacity=.14+.74*alertLevel+.12*Math.sin(time*10)
  }
}
