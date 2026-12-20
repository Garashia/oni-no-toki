import * as THREE from 'three'

// The two pavements share a strip of eight shopfronts. The road mirrors the
// strip in the fragment shader so there is no second scene render on mobile.
const N = 8, W = 384, H = 768, HEIGHT = 16
const COLORS = ['#ff3b51','#32edff','#ff2740','#ff872e','#5dafff','#f52b62','#f73132','#1cc9ff']
const NAMES = ['朱雀堂','月光電機','赤鬼横丁','鳥ノ屋','東都薬局','夜光劇場','鬼火飯店','青葉通り']
const SIGNS = ['御守','月光','百鬼夜行','やきとり','薬局','夜光座','中華','青葉']
// Shared by the renderer and the low-power canvas fallback. The first
// district keeps the existing wet shopping street and red full moon.
const districts=[
  ['#222948','#150e27','#442439','#ff4238','#ff582b','rain',COLORS],
  ['#143455','#050f2b','#13668a','#64edff','#4acbff','rain',
    ['#43f7ff','#357fff','#86ffee','#9b98ff','#008fff','#99ecff','#5cc9ff','#2d81ff']],
  ['#513548','#291a39','#a75230','#ffbf59','#ffa045','dust',
    ['#ffaf30','#ffa26e','#ffd688','#ff6a22','#efab68','#e25466','#ffe5ae','#f9945b']],
  ['#332357','#0e0d39','#582b81','#d394ff','#e685ff','petals',
    ['#bd66ff','#ff6de0','#a184fa','#e9ccff','#816fff','#ea8dff','#687fff','#e457fe']],
  ['#103f3e','#061c30','#126253','#75ffbd','#73fa82','mist',
    ['#61e992','#54ffbe','#e8e77d','#57d3a7','#78ffe7','#85db49','#32cb95','#dbff96']],
  ['#395b7e','#142348','#5691b7','#dcfaff','#d9f7ff','snow',
    ['#9ad9ff','#defcff','#92aaff','#afd8fe','#6eabff','#c1fbff','#80bbfc','#6b9be7']],
  ['#4c2058','#200933','#842374','#ff63ce','#fc3ba7','rain',
    ['#ff2489','#00ecff','#ff1caa','#ff74f8','#2ee5ff','#ff48bd','#c84ae1','#ff4790']],
  ['#502436','#250f1d','#912e14','#ff660e','#ff6f12','fire',
    ['#ff4a16','#ff751e','#ff3913','#f4aa36','#f85d2b','#ff3034','#ffb33c','#ff5322']],
  ['#332b2b','#080910','#5b3916','#ffcb79','#ffcf75','eclipse',
    ['#f5b646','#b88056','#ffd481','#cc9246','#dacfa7','#ffb735','#b28650','#ffdf99']]
].map(([mist,night,horizon,moon,ember,weather,tints],index)=>
  ({index,mist,night,horizon,moon,ember,weather,tints}))
export const district = course => districts[course?.theme] || districts[0]
// A custom route can end up to 3m off-axis. Narrow the gate so the outer
// pillar still stands over pavement and the other clears the playable lane.
export const shrineScale = finish => 1-Math.abs(finish.x)/5.55

const ink = '#10162a'
const font = '"Yu Gothic", "Hiragino Sans", "Noto Sans CJK JP", sans-serif'
const serif = '"Yu Mincho", "Hiragino Mincho ProN", "Noto Serif CJK JP", serif'
function texture(width, height, paint, repeat = false) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  paint(canvas.getContext('2d',{willReadFrequently:true}), width, height)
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

export function storefronts(rand, palette=district(), reflections=true) {
  const colors=palette.tints
  const fronts = texture(N*W, H, c => {
    const rect = (color,x,y,w,h) => { c.fillStyle = color; c.fillRect(x,y,w,h) }
    for (let i=0; i<N; i++) {
      const col = colors[i]
      const panes=palette.index?[palette.ember,col,palette.moon,palette.horizon]:['#58b2da','#f1b188','#7ae1fd','#315d97']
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
          window.addColorStop(0,lit?panes[Math.floor(rand()*4)]:'#1d2946')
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
      if(i===4){
        rect('#a3adc6',W-90,644,60,96)
        rect('#152c46',W-87,648,54,45)
        for(let j=0;j<3;j++)for(let n=0;n<6;n++){
          rect([col,'#effaff','#61c6de'][Math.floor(rand()*3)],W-85+n*8,650+j*14,5,9)
          rect('#cfffff',W-86,660+j*14,50,2)
        }
        rect('#db3546',W-87,695,54,8); rect(ink,W-75,721,34,10)
        neon(c,'#54ceff',W-60,665,140,.32)
      }
      // Decals, price tickets, scuffs and water stains along each entry.
      rect('#0608199d',17,620,W-34,9)
      rect('#0a0c1cc4',12,729,W-24,14)
      const dirt=c.createLinearGradient(0,645,0,741)
      dirt.addColorStop(0,'#0b122200');dirt.addColorStop(1,'#030719b2')
      rect(dirt,2,645,W-4,97)
      for(let a=0;a<38;a++){
        const x=rand()*W
        rect('#03071638',x,618,1+rand()*3,6+rand()*89)
      }
      for(let a=0;a<5;a++){
        if((i+2*a)%4===1 || (i+a)%3===2)continue
        const x=33+64*a,y=684+(a+i)%4*5
        rect('#172332',x,y,32,27)
        rect(a%2?'#998e86':'#732337',x+1,y+1,30,25)
        for(let n=0;n<4;n++)rect(a%2?'#242e40':'#c6aa8e',x+5,y+5+n*5,21-(n%3)*3,2)
      }
      if(i%3===0){
        c.save();c.translate(127,677);c.rotate(-.18)
        rect('#b1a489',-39,-13,78,25)
        c.fillStyle='#642136';c.font='bold 17px '+font;c.fillText('一時閉鎖',0,6)
        c.restore()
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
      const col=colors[i], chars=Array.from(SIGNS[i])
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
      c.fillText(['奉納','修理受付','東都','炭火焼','処方箋','上映中','本店','商店街'][i],80,525)
      const line = 420/chars.length
      c.font='900 '+Math.min(105,line-5)+'px '+(i%2?font:serif)
      c.fillStyle=i%3===0?'#fff4cc':i%3===1?'#beffff':'#ffd1cb'
      chars.forEach((str,k)=>c.fillText(str,80,74+line*(k+.5)))
      c.restore()
    }
  })
  if(!reflections)return {fronts,signs}
  // A blurred emissive copy of the storefronts is the reflection probe.
  const reflection = texture(2048,512,(c,w,h)=>{
    c.drawImage(fronts.image,0,0,w,h)
    for(let i=0;i<N;i++){
      const x=(i+.5)*w/N
      c.drawImage(signs.image,i*160,0,160,576,x-27,245,54,157)
      neon(c,colors[i],x,397,160,.86)
      neon(c,colors[i],x,320,114,.58)
    }
    const clone = document.createElement('canvas')
    clone.width=w; clone.height=h
    clone.getContext('2d',{willReadFrequently:true}).drawImage(c.canvas,0,0)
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
      uniform float alert, clock, districtId;
      uniform vec3 moonColor, highSky, lowSky;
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
        if(districtId>.5)color=mix(lowSky,highSky,smoothstep(-.03,.42,uv.y));
        vec3 red=vec3(1.,.028,.037);
        vec3 light=districtId<.5?red:mix(moonColor,red,alert*.75);
        color*=.55+vapor;
        color+=light*(.48+.22*alert)*exp(-max(0.,r-.078)*14.)*(.18+.92*vapor);
        color+=red*.18*alert;
        vec3 rock=texture2D(grain,p*4.).rgb;
        float crater=rock.b*.6+rock.g*.31+rock.r*.09;
        vec3 disk=mix(vec3(.39,.002,.008),vec3(1.24,.052,.025),crater+smoothstep(.057,.086,r)*.42);
        if(districtId>.5)disk=light*(.55+crater*.77+smoothstep(.054,.086,r)*.58);
        if(districtId>7.5){
          // Thin backlit corona and dark occulting disk above the ninth gate.
          float rays=.61+.39*sin(atan(p.y,p.x)*64.+rock.g*5.);
          color+=light*exp(-abs(r-.081)*35.)*(.18+rays*.46);
          disk=mix(vec3(.004,.003,.008),light*2.1,smoothstep(.073,.079,r));
        }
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

// Displaced paving, utility covers and road damage. Kept in a separate
// material map so the neon reflections can respond to its surface relief.
function paving(rand){
  const map=texture(768,2048,(c,w,h)=>{
    c.fillStyle='#808080';c.fillRect(0,0,w,h)
    for(let i=0;i<65;i++){
      let x=rand()*w,y=rand()*h
      const angle=rand()*Math.PI*2
      c.beginPath();c.moveTo(x,y)
      for(let j=0;j<14;j++){
        x+=Math.cos(angle)*5+rand()*11-5.5;y+=Math.sin(angle)*6+rand()*11-5.5
        c.lineTo(x,y)
      }
      c.lineWidth=3;c.strokeStyle='#37373755';c.stroke()
      c.lineWidth=.95;c.strokeStyle='#181818d0';c.stroke()
    }
    for(let i=0;i<6;i++){
      const x=i%2===0?214:552,y=110+320*i
      c.save();c.translate(x,y)
      for(const [r,tint] of [[26,'#161616'],[25,'#a2a2a2'],[23,'#373737'],[21,'#6b6b6b'],[19,'#303030']]){
        c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.fillStyle=tint;c.fill()
      }
      for(let j=0;j<16;j++){
        c.rotate(Math.PI/8)
        c.fillStyle='#929292';c.fillRect(-1,11,2,6)
        c.fillStyle='#777';c.fillRect(0,5,1.5,4)
      }
      c.restore()
    }
    for(let y=57;y<h;y+=289){
      for(const x of [33,w-51]){
        c.fillStyle='#131313';c.fillRect(x,y,18,42)
        c.fillStyle='#777'
        for(let j=0;j<10;j++)c.fillRect(x,y+2+j*4,18,1.5)
      }
    }
    // Two chevrons and a scuffed speed limit stencilled into a lane.
    c.fillStyle='#d3d3d3';c.font='900 68px sans-serif'
    c.save();c.translate(220,646);c.scale(1,1.8);c.fillText('30',-38,0);c.restore()
    for(let y of [266,319]){
      c.beginPath();c.moveTo(501,y);c.lineTo(548,y-22);c.lineTo(595,y)
      c.strokeStyle='#d7d7d7';c.lineWidth=13;c.stroke()
    }
  },true)
  map.colorSpace=THREE.NoColorSpace
  return map
}

function addRoad(scene,uniforms){
  const road = new THREE.Mesh(new THREE.PlaneGeometry(12,380),new THREE.ShaderMaterial({
    uniforms,
    vertexShader:`
      varying vec3 world;
      void main(){
        world=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,
    fragmentShader:`
      uniform sampler2D grain, reflection, paving;
      uniform vec3 impact;
      uniform float floorHeight;
      uniform float clock, alert;
      uniform vec3 mist, moonColor;
      uniform float districtId, goal;
      varying vec3 world;
      float line(float x,float center,float width){
        float t=abs(x-center)-width;
        return 1.-smoothstep(-.014,.014,t);
      }
      // A jittered rain impact in each square. Derive a signed normal
      // perturbation from the expanding crest and the trailing ring.
      vec3 rainRing(vec2 q,float t){
        q=mat2(.843,.538,-.538,.843)*q;
        vec2 key=floor(q);
        vec3 seed=fract(key.xyx*vec3(.1031,.1030,.0973));
        seed+=dot(seed,seed.yxz+33.33);
        seed=fract((seed.xxy+seed.yzz)*seed.zyx);
        float life=t*(.64+seed.y*.58)+seed.z*5.72;
        vec2 shift=fract(seed.xy+floor(life)*vec2(.35,.62));
        vec2 d=fract(q)-.5-(shift-.5)*.48;
        float phase=fract(life);
        float radius=length(d);
        float edge=radius-phase*(.18+seed.x*.125);
        float f=(1.-phase)*(1.-smoothstep(.15,.253,radius))*smoothstep(.13,.36,seed.z);
        float ring=(1.-smoothstep(.003,.024,abs(edge)))*f;
        float tail=(1.-smoothstep(.004,.016,abs(edge+.058)))*f;
        return vec3(d*(ring-tail)/max(radius,.02),ring+.57*tail);
      }
      void main(){
        vec3 ray=world-cameraPosition;
        float dist=length(ray);
        vec2 p=world.xz;
        vec3 grit=texture2D(grain,p*.27).rgb;
        vec3 puddle=texture2D(grain,p*vec2(.069,.125)).rgb;
        vec3 noise=texture2D(grain,p*vec2(.049,.23)+clock*.013).rgb;
        vec3 micro=texture2D(grain,p*.653).rgb;
        float wet=smoothstep(.404,.585,.76*puddle.b+.24*grit.b);
        float rough=(.71-wet*.55)*(.31+.69*smoothstep(2.,12.,dist));
        vec3 ripple=rainRing(p*1.65,clock)*(1.-smoothstep(6.,16.,dist))*(.27+wet*.84);
        float dx=ray.x+(grit.g-.5)*(.14+rough*.55)+(puddle.b-.5)*.14+ripple.x*.46;
        float side=sign(dx);
        float k=clamp((7.38-side*p.x)/max(abs(dx),.01),0.,24.);
        vec2 uv=vec2((side*(p.y+ray.z*k)+(side>0.?-4.:0.))/64.,-ray.y*k/16.);
        uv+=rough*vec2((grit.r-.5)*.08+(noise.g-.5)*.07,(puddle.r-.5)*.28+(grit.g-.5)*.63+(noise.b-.5)*.28);
        uv+=ripple.xy*vec2(.025,.126);
        vec3 reflected=texture2D(reflection,vec2(uv.x,clamp(uv.y,.01,.99)),-1.1).rgb;
        reflected*=1.-smoothstep(.58,1.1,uv.y);
        vec3 road=vec3(.004,.009,.019)*(.61+grit.r*.47+puddle.b*.56);
        float x=abs(p.x);
        float wheel=1.-smoothstep(.08,.24,abs(abs(x-2.52)-.82)+(noise.b-.5)*.18);
        float stripe=line(x,4.98,.068)+line(x,5.42,.033);
        float crossing=(1.-step(.46,fract((p.x+.18)/1.04)))*line(mod(p.y+3.,40.),.9,.9)*step(x,4.76);
        float stopLine=line(mod(p.y+3.,40.),2.64,.105)*step(x,4.76);
        float paint=clamp(stripe+crossing+stopLine,0.,1.)*smoothstep(.25,.59,.5*grit.r+.5*puddle.g);
        road+=vec3(.17,.213,.24)*paint*(.53+.47*grit.g);
        float middle=line(x,0.,.05)*step(.48,fract((p.y+1.2)/6.))*step(4.,mod(p.y+3.,40.));
        road+=middle*vec3(.21,.126,.045)*grit.r;
        float center=exp(-abs(dx*3./dist+.018+(grit.g-.5)*.16)*5.);
        float hot=exp(-abs(x-4.62)*1.45);
        float cone=exp(-abs(mod(p.y+.92-(p.x>0.?4.:0.),16.)-8.)*.37);
        vec3 red=vec3(1.,.012,.018);
        vec3 light=districtId<.5?red:moonColor;
        float fresnel=.37+.63*pow(clamp(1.-abs(ray.y)/dist,0.,1.),2.);
        road+=reflected*(.17+wet*.71+grit.r*.45)*(.86-paint*.28)*(.52+fresnel);
        road*=1.-wheel*.18;
        road+=vec3(.055,.091,.155)*ripple.z*(.43+wet);
        road+=vec3(.06,.102,.146)*smoothstep(.86,.99,micro.r)*(1.-wet)*hot;
        road+=light*center*(.073+.13*wet)*(.18+grit.r*.82)*smoothstep(2.,15.,dist);
        road+=vec3(.072,.19,.26)*hot*cone*(.5+wet);
        road+=red*.19*exp(-abs(p.y+goal)*.24);
        // Mirrored lamp heads. At grazing angles their image breaks into
        // horizontal glints on rough ground and converges on smooth pools.
        float projection=1.+5.04/cameraPosition.y;
        vec2 lamp=world.xz+ray.xz*(projection-1.);
        float lampZ=mod(lamp.y+(lamp.x>0.?-11.08:-7.08)+8.,16.)-8.;
        vec2 delta=vec2(abs(lamp.x)-4.62,lampZ);
        delta+=vec2(.45,1.75)*(noise.rg-.5)*(1.+rough*4.)+ripple.xy*.62;
        float strip=exp(-abs(delta.x)*2.6-abs(delta.y)*.49);
        road+=vec3(.28,.69,.99)*strip*(.3+wet*.72+micro.r*.41);
        float dim=texture2D(paving,vec2((p.x+6.)/12.,p.y/32.)).r;
        road*=smoothstep(.04,.51,dim)*.83+.17;
        road+=vec3(.23,.246,.24)*max(0.,dim-.505)*(.43+grit.g);
        vec2 hit=p-impact.xy;
        vec2 mirror=world.xz+ray.xz*(1./cameraPosition.y)-impact.xy;
        float hotSpot=exp(-dot(hit,hit)*.35)*.27+exp(-abs(mirror.x)*2.1-abs(mirror.y)*.8)*1.6;
        road+=(impact.z/(1.+floorHeight*floorHeight*.21))*vec3(1.,.77,.42)*hotSpot*(.36+wet*.72+micro.g*.34);
        // Grounding shadows along the kerb, under the guard rail and lamp posts.
        road*=1.-.64*smoothstep(5.13,5.67,x);
        road*=1.-.51*smoothstep(4.43,5.61,x)*exp(-abs(mod(p.y+.92-(p.x>0.?4.:0.),16.)-8.)*1.8);
        road=mix(road,road*vec3(1.3,.38,.48)+red*(.045+.15*hot+.11*center)*(.52+grit.g),alert);
        float fog=1.-exp(-.00081*dist*dist);
        gl_FragColor=vec4(mix(road,mist,fog),1.);
        #include <colorspace_fragment>
      }`
  }))
  road.renderOrder=5
  road.rotation.x=-Math.PI/2
  road.position.z=-166
  scene.add(road)
}

// The accent atlas is packed horizontally by prop. UVs are kept a few
// texels inside each border to keep adjacent signs out of the mipmaps.
export function streetArt(){
  return texture(2048,512,c=>{
    for(let j=0;j<8;j++){
      c.save();c.translate(j*256,0)
      const rect=(col,x,y,w,h)=>{c.fillStyle=col;c.fillRect(x,y,w,h)}
      const label=(text,col,x,y,size,f=font)=>{
        c.fillStyle=col;c.font='900 '+size+'px '+f;c.textAlign='center';c.fillText(text,x,y)
      }
      rect('#151726',0,0,256,512)
      if(j===0){
        // A temporary street closure notice.
        rect('#dbcdb1',4,5,248,502);rect('#961023',13,15,230,78)
        label('警 告','#fff4d1',128,75,55)
        for(let k=0;k<4;k++)label('立入禁止'[k],'#391520',128,197+79*k,81,serif)
        rect('#941926',23,466,210,8)
      }else if(j===1){
        // Vending machine display with individual rows of cans and bottles.
        rect('#832437',0,0,256,512);rect('#d8dfed',9,13,238,251)
        for(let k=0;k<3;k++){
          rect('#102841',16,26+75*k,224,58)
          for(let a=0;a<8;a++){
            const x=20+28*a, y=32+75*k
            rect(COLORS[(a*3+k)%8],x,y+12,18,35)
            rect('#fff6eb',x,y+24,18,8)
            rect('#c7eafa',x+4,y+6,10,6)
            rect('#14ceff',x,y+54,16,4)
          }
          rect('#e9ffff',14,26+75*k,228,5)
        }
        rect('#1c1f2e',135,270,106,77);rect('#55ffd6',151,286,60,11)
        rect('#575675',179,319,45,10)
        rect('#61102a',23,379,210,71);rect('#131824',27,389,202,49)
        label('冷たい','#ffe3e0',69,315,27)
        neon(c,'#61ccfb',128,115,191,.42)
      }else if(j===2){
        rect('#080b18',3,6,250,500);rect('#c89a52',18,17,220,478);rect('#181323',24,23,208,466)
        label('鬼','#ffe7a9',127,219,171,serif)
        label('門','#ffe7a9',127,413,171,serif)
      }else if(j===3){
        // Stationary police barricade with reflective tape.
        rect('#d49824',0,0,256,512)
        for(let k=-1;k<4;k++){
          c.beginPath();c.moveTo(86*k,0);c.lineTo(86*k+46,0);c.lineTo(86*k+90,512)
          c.lineTo(86*k+44,512);c.fillStyle='#201824';c.fill()
        }
      }else if(j===4){
        rect('#074259',8,6,240,500)
        rect('#92dacf',17,20,221,2);rect('#92dacf',17,488,221,2)
        label('東 都 市','#ddfef5',128,72,36)
        for(let a=0;a<3;a++)label('百鬼町'[a],'#ebfff7',128,184+85*a,80)
        label('1–07','#ebfff7',128,451,64)
      }else if(j===5){
        const arc=c.createLinearGradient(0,0,256,0)
        arc.addColorStop(0,'#88112b');arc.addColorStop(.52,'#ff9546');arc.addColorStop(1,'#88112b')
        rect(arc,0,0,256,512)
        for(let y=6;y<512;y+=18)rect('#380a182e',0,y,256,5)
        label('酒','#2e101d',128,225,137,serif)
        label('処','#2e101d',128,384,137,serif)
      }else if(j===6){
        rect('#233153',7,8,242,496)
        rect('#0c172b',26,122,204,208)
        label('捜 索 中','#ffd9cf',128,91,48)
        label('？','#db4564',128,265,143)
        for(let i=0;i<7;i++)rect('#8291a6',28,353+16*i,200-(i%3)*15,5)
      }else{
        rect('#101322',7,8,242,496)
        for(let y=0;y<4;y++){
          rect('#34374f',20,12+y*124,215,118)
          label(['一階','二階','三階','四階'][y],'#f1cda7',128,71+y*124,42)
          label(['喫茶','雀荘','診療所','美容室'][y],'#8bbcda',128,107+y*124,26)
        }
      }
      c.restore()
    }
  })
}

// Vertex-budget-friendly shading for the many small structural meshes.
// The same primary sources illuminate both raised geometry and the asphalt.
function fixtureMaterial(uniforms){
  return new THREE.ShaderMaterial({
    uniforms,
    vertexShader:`
      varying vec3 tint, wp, face;
      void main(){
        tint=instanceColor;
        vec4 world=instanceMatrix*vec4(position,1.);
        face=normalize(mat3(instanceMatrix)*normal);
        wp=world.xyz;
        gl_Position=projectionMatrix*viewMatrix*world;
      }`,
    fragmentShader:`
      varying vec3 tint, wp, face;
      uniform float alert,clock;
      uniform sampler2D grain, reflection;
      uniform vec3 impact,mist;
      uniform float floorHeight;
      void main(){
        vec3 n=normalize(face);
        vec3 view=normalize(cameraPosition-wp);
        float fresnel=pow(1.-clamp(dot(n,view),0.,1.),3.);
        float distanceTo=length(wp-cameraPosition);
        float side=sign(wp.x);
        float sx=abs(wp.x);
        float lampZ=mod(wp.z+.92-(side>0.?4.:0.),16.)-8.;
        vec3 toLamp=vec3(4.62*side-wp.x,5.04-wp.y,-lampZ);
        vec3 L=normalize(toLamp);
        float proximity=6./(3.6+dot(toLamp,toLamp));
        float spec=pow(max(0.,dot(n,normalize(view+L))),28.);
        float ao=.51+.49*smoothstep(.02,.47,wp.y);
        float speck=texture2D(grain,(wp.xz+wp.y*vec2(.27,.61))*.37).g;
        float lum=max(max(tint.r,tint.g),tint.b);
        float lit=smoothstep(.27,.7,lum);
        vec3 col=tint*(.56+.22*n.y+.36*n.z+.17*speck);
        vec3 cool=vec3(.28,.64,.98);
        vec3 cherry=vec3(1.,.02,.086);
        col+=cool*proximity*(max(dot(L,n),0.)*(.092+tint*.54)+.44*spec);
        col+=fresnel*mix(cool,cherry,.48+alert*.48)*(.015+.025*speck);
        col+=cherry*(alert*.079+.035)*exp(-abs(lampZ)*.62);
        col=mix(col,tint*(.8+.35*max(0.,n.y)+.25*n.z),lit);
        if(wp.y<.18 && sx>5.76){
          vec2 uv=vec2((side*wp.z+(side>0.?-4.:0.))/64.,(7.8-sx)*.15);
          vec3 mirror=texture2D(reflection,uv+vec2(0.,.045*speck)).rgb;
          col+=mirror*(.21+.21*speck);
          vec2 tiled=fract(wp.xz*2.);
          col*=.53+.47*smoothstep(.012,.033,min(tiled.x,tiled.y));
          if(abs(sx-6.76)<.16){
            float tactile=length(fract(wp.xz*15.)-.5);
            col+=vec3(.19,.091,.012)*(.54+.55*smoothstep(.18,.36,tactile));
          }
        }
        vec3 toFlash=vec3(impact.x-wp.x,1.25+floorHeight-wp.y,impact.y-wp.z);
        col+=vec3(1.,.78,.48)*impact.z*(.13+.6*max(0.,dot(n,normalize(toFlash))))/(1.+.14*dot(toFlash,toFlash));
        float fog=1.-exp(-distanceTo*distanceTo*.00082);
        gl_FragColor=vec4(mix(col*ao,mist,fog),1.);
        #include <colorspace_fragment>
      }`
  })
}

function architecture(scene, maps, rand, uniforms, course, palette) {
  const colors=palette.tints, goal=uniforms.goal.value
  const finish=course?.at(goal)||{x:0,y:0}
  const heightAt=z=>course?.at(Math.max(0,Math.min(goal,-z))).y||0
  const sections=Math.ceil((goal+40)/8)
  const span=sections*8+8, midpoint=12-span*.5
  // Keep opaque fittings instanced and compile all signage onto shared quads.
  const cube=[], poles=[], arcs=[], visors=[], lamps=[], adverts=[], walls=[]
  const plates=[], clutter=[], cones=[], sheets=[], mistBanks=[]
  function panel(x,y,z,w,h,id,tint='#ffffff',brightness=1){
    plates.push([x-w/2,z,x+w/2,z,y-h/2,y+h/2,(id+.012)/8,(id+.988)/8,tint,brightness])
  }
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
    b(7.05,.005,midpoint,2.84,.27,span,'#161d34')
    b(5.68,.1,midpoint,.16,.15,span,'#3d4961')
    b(5.85,.147,midpoint,.17,.015,span,dark)
    for(let i=0;i<sections;i++){
      const z=offset+8-8*i
      const j=(side*(z-offset)/8+(side<0?0:-1)+N*8)%N
      const col=colors[j]
      const wallX=7.73+rand()*.43
      const height=HEIGHT+(rand()-.67)*5
      const z1=side<0?z:z-8,z2=side<0?z-8:z
      const s=z-4
      // The higher paths expose the roofs. Add stair towers, tank racks and
      // a second, more distant skyline at varied heights around those paths.
      if(heightAt(s)>6 || heightAt(s-12)>10 || heightAt(s+12)>10){
        b(wallX+2.5,height,s,5.14,.16,8.05,steel)
        b(wallX+.05,height+.31,s,.125,.64,8,bright)
        b(wallX+.05,height+.64,s,.14,.053,8,col)
        if(i%3===1){
          for(const dz of [1.06,-1.06]){
            const x=side*(wallX+2.33)
            post(x,height+1.45,s+dz,.84,2.28,'#35445b')
            for(const offset of [.64,1.45,2.51])post(x,height+offset,s+dz,.866,.078,bright)
            post(x,height+2.73,s+dz,.22,.32,steel)
          }
        }else{
          b(wallX+2.62,height+1.44,s,3.77,2.91,4.32,'#1c2941')
          b(wallX+2.59,height+2.934,s,4,.113,4.43,bright)
          b(wallX+.72,height+1.99,s,.071,.42,3.48,col)
          post(side*(wallX+1.55),height+5.28,s,.041,4.72,steel)
          post(side*(wallX+1.55),height+7.62,s,.079,.164,col)
          halo(side*(wallX+1.55),height+7.62,s+.1,1,1,col,.63)
        }
        const farX=16+(i*3+j)%7, top=21+(i*7+3*j)%16
        b(farX,top*.5,s,4.6,top,7.95,'#101627')
        for(let row=16;row<top-1;row+=2.2){
          b(farX-2.34,row,s,.114,.375,7.45,(i+row|0)%3===0?col:steel)
          b(farX,row,s+4.02,4.07,.375,.078,(i+row|0)%4===0?col:steel)
        }
        b(farX,top,s,4.82,.114,8,col)
      }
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
      if(j%4===2){
        b(7.22,4.18,s,.95,.112,6.81,'#121a2c')
        for(let k=0;k<7;k++){
          b(6.77,4.69,s+1*(k-3),.037,1,.04,dark)
        }
        b(6.77,5.19,s,.068,.052,6.81,steel)
        b(6.77,4.6,s,.038,.036,6.81,dark)
      }
      // Shop entries and utility runs. A recessed doorway, exposed conduits,
      // cooling units, fluted metal shutters and street numbers break the strip.
      const inner=wallX-.18
      b(inner,1.42,z-7.5,.23,2.8,.22,'#0d1629')
      b(inner,1.42,z-5.74,.23,2.8,.22,'#131827')
      b(inner-.13,.18,z-6.60,.63,.12,1.92,steel)
      b(inner-.44,.214,z-6.60,.057,.023,1.71,'#ab9968')
      b(inner-.32,2.76,z-6.6,.36,.058,1.24,'#aef6fe')
      post(side*inner,4.52,z-.41,.048,8.74,bright)
      for(const y of [2.02,4.68])b(inner,y,z-.41,.166,.066,.19,dark)
      if(j%2===1){
        b(inner-.22,4.74,z-1.4,.49,.66,1.15,'#465370')
        b(inner-.47,4.74,z-1.4,.026,.5,.95,dark)
        for(let k=0;k<5;k++)b(inner-.49,4.57+.084*k,z-1.4,.03,.035,.91,steel)
        b(inner-.47,4.3,z-1.4,.84,.075,1.46,dark)
      }
      // Partially lowered bamboo screens and split noren curtains.
      if(j===0||j===3||j===5){
        for(let k=0;k<6;k++){
          const dz=z-1.3-k*.83
          b(wallX-.8,2.43,dz,.043,.79+rand()*.11,.794,j===3?'#8c2029':'#1b3151',0,0,.033*rand())
          b(wallX-.84,2.132,dz,.025,.026,.77,'#e5c7a5')
        }
      }
      if(j===1||j===7){
        const vending=side*(wallX-.72)
        box(vending,1.05,s-1.78,1.03,1.82,.74,'#6a2035')
        box(vending,1.97,s-1.78,1.06,.058,.81,'#364056')
        panel(vending,1.05,s-1.395,1,1.793,1)
        halo(vending,1.52,s-1.36,2.28,1.93,'#61d4ff',.57)
      }
      if(j%2===0){
        const shop=side*(wallX-.67)
        box(shop,1.27,s+1.4,.61,1.42,.26,dark)
        panel(shop,1.27,s+1.541,.58,1.39,j===2?6:7,'#e5eaff')
      }
      // Discarded paperwork and litter gathered near the storm drains.
      for(let k=0;k<11;k++){
        const r=rand(), dx=3.75+r*1.83
        const tint=['#9c715e','#51344c','#b6b4ac','#651641','#a65335','#393236'][k%6]
        const l=k===1?.167:.021+.061*rand()
        sheets.push([side*dx,.009+rand()*.008,z-8*rand(),l,l*.68,1,tint,-.04*rand(),Math.PI*rand(),-Math.PI/2])
      }
      if(j===1||j===2||j===6){
        for(let k=0;k<4;k++){
          const x=side*(6.3+.49*rand()),pz=s+2.2+.38*k
          const r=.18+.16*rand()
          clutter.push([x,.13+r*.63,pz,r,r*.87,r*.84,k===2?'#4d4761':'#18243f',0,rand()*2,rand()*.16])
          b(side*x,.15+r*1.43,pz,.093,.12,.122,'#253453',.16)
        }
      }
      // Sealed side entrances. The red lane itself remains clear.
      if(j===0 || j===2 || j===5){
        const u=side*6.47,pz=s+.67
        box(u,.99,pz,.57,1.17,.086,dark)
        panel(u,1,pz+.056,.55,1.14,0,'#ffe9d3')
        for(const k of [-1,1])box(u+k*.227,.41,pz-.04,.058,.74,.083,steel,0,0,.27)
        for(const k of [-1,1]){
          const x=side*5.56,q=s+2.26*k
          box(x,.046,q,.47,.07,.47,dark)
          cones.push([x,.416,q,.198,.702,.198,'#dd2023',0,0,0])
          post(x,.48,q,.112,.094,'#ffe5ca')
          post(x,.659,q,.07,.066,'#ffd7b5')
        }
        for(let l=0;l<7;l++){
          const start=s-2.23+l*.637,end=start+.637
          plates.push([side*5.562,side>0?start:end,side*5.562,side>0?end:start,.447,.562,3.01/8,3.99/8,'#ffd99a',1])
        }
      }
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
          panel(px,py,pz+.19,.224,.455,5)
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
      if(i%6===4 && s>-goal+1 && heightAt(s-.5)<.8){
        // Crosswalk controller on a short cantilever. Its three hoods stay
        // above the walking lane and leave the centre silhouette unobstructed.
        const pz=s-.5
        post(side*5.99,2.53,pz,.077,5.06,steel)
        b(4.87,4.74,pz,2.27,.084,.12,steel)
        b(3.83,4.63,pz,1.27,.45,.21,'#091123')
        for(let q=0;q<3;q++){
          const x=3.41+q*.408
          b(x,4.64,pz+.13,.307,.29,.092,'#162039')
          b(x,4.66,pz+.2,.208,.211,.06,q===2?'#ff3043':'#192138')
          b(x,4.79,pz+.23,.325,.038,.26,dark)
        }
        halo(side*4.226,4.65,pz+.28,1.73,1.48,'#ff1732',.84)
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
        if(i%4===0 && p>-goal+5 && Math.max(heightAt(p),heightAt(p-side*4))<.5){
          for(let k=0;k<2;k++)cable(side*6.27,7.5+k*.21,p,-side*6.27,7.5+k*.21,p-side*4,1.1+rand()*.84)
        }
        panel(side*6.27,1.67,p+.158,.205,.47,4)
        b(6.24,3.68,p,.54,.78,.5,'#171d2b')
        // The overhanging traffic arm and lamp are only present at grade.
        if(p>-goal+1 && heightAt(p)<.65){
          for(let n=0;n<3;n++){
            const x=side*(5.28+n*.21)
            box(x,3.04,p,.18,.16,.19,dark)
            post(x,3.14,p,.07,.13,n===0?'#cc2340':'#26445c')
          }
          // A black surveillance dome suspended from the sensor arm.
          b(5.57,3.28,p,1.47,.09,.112,steel)
          b(5.11,3.33,p,.29,.26,.44,'#515a77',0,.28*side,-.29)
          b(5.11,3.30,p+.204,.24,.175,.061,dark,0,.28*side,-.29)
          b(5.09,3.29,p+.252,.044,.044,.044,'#ff6043')
          halo(side*5.09,3.29,p+.29,.52,.44,'#ff2834',.84)
          mistBanks.push([4.62*side,p+.1,1])
          mistBanks.push([4.99*side,p+4.3,0])
          b(6.24,3.68,p+.259,.4,.6,.022,steel)
          b(5.45,5.13,p,1.7,.084,.119,dark)
          b(4.62,5.12,p,1.18,.17,.42,steel)
          b(4.62,5.04,p+.042,1.06,.085,.37,'#d3fbff')
          halo(side*4.62,5.03,p+.32,4.3,2.76,palette.index?col:'#50bfff',.71)
        }
        // Red sensor lights and high-visibility road edge markers.
        b(5.96,2.35,p,.54,.39,.45,dark)
        b(5.96,2.35,p+.248,.34,.17,.045,'#ff5254')
        beacon(side*5.96,2.35,p+.3)
        halo(side*5.96,2.35,p+.3,2.4,1.82,'#ff202c',.49)
      }
    }
  }
  // Shrine threshold. A line of gates beyond the finish recedes into the mist.
  const firstGate={boxes:cube.length,poles:poles.length,halos:visors.length,plates:plates.length,wires:arcs.length}
  for(let i=0;i<5;i++){
    const z=-goal-i*6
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
    panel(0,6.23,z+.46,.8,1.33,2)
    for(let k=-1;k<2;k++)cable(-5.6,5.43+k*.025,z,5.6,5.43+k*.025,z,.61)
    for(let k=-4;k<5;k++){
      const y=4.82+.61*(k/5.6)**2
      box(k,y-.133,z,.14,.29,.033,'#ffefdb',-.46)
      box(k+.061,y-.335,z,.14,.235,.033,'#ffefdb',.46)
    }
  }

  // Move the complete torii assembly (beams, ropes, lanterns, glows and
  // signage) as a unit, leaving the city at its original street elevation.
  const scale=shrineScale(finish), translate=x=>x*scale+finish.x
  for(const [list,from] of [[cube,firstGate.boxes],[poles,firstGate.poles]]){
    for(let i=from;i<list.length;i++){
      list[i][0]=translate(list[i][0]);list[i][1]+=finish.y
      list[i][3]*=scale
      if(list===poles)list[i][5]*=scale
    }
  }
  for(const [list,from] of [[visors,firstGate.halos],[plates,firstGate.plates]]){
    for(let i=from;i<list.length;i++){
      list[i][0]=translate(list[i][0]);list[i][2]=translate(list[i][2])
      list[i][4]+=finish.y;list[i][5]+=finish.y
    }
  }
  for(let i=firstGate.wires;i<arcs.length;i+=3){arcs[i]=translate(arcs[i]);arcs[i+1]+=finish.y}

  const fittings=fixtureMaterial(uniforms)
  function instances(geometry,list){
    const mesh=new THREE.InstancedMesh(geometry,fittings,list.length)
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
  instances(new THREE.CylinderGeometry(.21,1,1,9),cones)
  instances(new THREE.IcosahedronGeometry(1,0),clutter)
  instances(new THREE.PlaneGeometry(),sheets)
  mist(scene,mistBanks,uniforms)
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
  batch(plates,streetArt())
  batch(visors,flare,true)
  return batch(lamps,flare,true)
}

// A narrow cone of suspended rain catches each lamp, while cool steam
// curls out of street-level drains. All volumes share one indexed draw.
function mist(scene,banks,uniforms){
  const pos=[],uv=[],mode=[],index=[]
  for(let i=0;i<banks.length;i++){
    const [x,z,cone]=banks[i]
    const b=i*4,y0=cone?.03:.07,h=cone?5.02:1.8,l=cone?2.3:4.68,r=cone?.43:3.82
    pos.push(x-l,y0,z,x+l,y0,z,x+r,h,z,x-r,h,z)
    uv.push(0,0,1,0,1,1,0,1)
    mode.push(cone,cone,cone,cone)
    index.push(b,b+1,b+2,b,b+2,b+3)
  }
  const geometry=new THREE.BufferGeometry()
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(pos,3))
  geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2))
  geometry.setAttribute('mode',new THREE.Float32BufferAttribute(mode,1))
  geometry.setIndex(index)
  const material=new THREE.ShaderMaterial({
    uniforms,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    vertexShader:`
      attribute float mode;
      varying vec3 sampleUV;
      varying vec3 world;
      void main(){
        world=position;
        sampleUV=vec3(uv,mode);
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      uniform sampler2D grain;
      uniform float clock,alert,districtId;
      uniform vec3 moonColor;
      varying vec3 sampleUV;
      varying vec3 world;
      void main(){
        vec2 uv=sampleUV.xy;
        float d=cameraPosition.z-world.z;
        float amount=smoothstep(2.,7.,d)*(1.-smoothstep(16.,41.,d));
        float w=1.-smoothstep(.04,.5,abs(uv.x-.5));
        vec2 flow=world.xy*vec2(.083,.164)+vec2(world.z*.16-clock*.043,-clock*.025);
        vec3 fog=texture2D(grain,flow).rgb;
        float turbulence=.15+.85*smoothstep(.18,.78,fog.b*.67+fog.g*.33);
        if(sampleUV.z>.5){
          amount*=w*w*(.052+.29*uv.y*uv.y)*smoothstep(0.,.24,uv.y)*(.4+.6*turbulence);
        }else{
          float haze=1.-smoothstep(.05,.91,abs(uv.y-.12)*1.1);
          amount*=w*haze*turbulence*.31;
        }
        vec3 color=mix(districtId<.5?vec3(.16,.41,.78):moonColor,vec3(1.,.095,.16),alert);
        gl_FragColor=vec4(color,amount);
        #include <colorspace_fragment>
      }`
  })
  scene.add(new THREE.Mesh(geometry,material))
}

function weather(scene,rand,uniforms,palette){
  const {weather}=palette
  const rainstorm=weather==='rain'||weather==='mist'
  const snow=weather==='snow'
  const drift=snow||weather==='petals'
  const count=snow?1100:weather==='fire'?560:weather==='mist'?380:224
  // Weather follows distance, but each particle is fixed in world space
  // until it wraps behind the camera.
  for(const rain of (rainstorm?[true,false]:[false])){
    const positions=[],tips=[]
    for(let i=0;i<(rain?1300:count);i++){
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
        uniform float clock, progress, altitude;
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
            p.y=mod(p.y+clock*(.36+seed*.53)*${drift?'-2.6':weather==='fire'?'3.3':'1.'},12.);
            p.x+=sin(clock*.75+p.z)*${drift?'1.45':'.67'};
            power=.55+.45*sin(seed*40.+clock*2.);
          `}
          p.y+=altitude;
          vec4 mv=viewMatrix*vec4(p,1.);
          float z=-mv.z;
          power*=smoothstep(1.,4.,z)*(1.-smoothstep(13.,33.,z));
          gl_PointSize=clamp((12.+39.*tip)/max(1.,z),1.,6.)*${drift?'1.52':'1.'};
          gl_Position=projectionMatrix*mv;
        }`,
      fragmentShader:`
        varying float power;
        uniform float alert,districtId;
        uniform vec3 particleColor;
        void main(){
          ${rain?`
            gl_FragColor=vec4(mix(vec3(.19,.33,.64),vec3(.61,.19,.27),alert),power);
          `:`
            float glow=clamp(1.-2.*distance(gl_PointCoord,vec2(.5)),0.,1.);
            gl_FragColor=vec4(districtId<.5?vec3(1.,.092,.008):particleColor,power*glow);
          `}
          #include <colorspace_fragment>
        }`
    })
    const particles=rain?new THREE.LineSegments(geometry,mat):new THREE.Points(geometry,mat)
    particles.frustumCulled=false
    scene.add(particles)
  }
}

export function createStreet(scene,course) {
  const palette=district(course)
  let seed=749
  function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  const dusk=new THREE.Color(palette.mist), danger=new THREE.Color('#561c35')
  scene.background=dusk.clone()
  scene.fog=new THREE.FogExp2(dusk,.0285)
  const maps=storefronts(rand,palette)
  const uniforms={
    grain:{value:noiseMap(rand)}, reflection:{value:maps.reflection},
    impact:{value:new THREE.Vector3()},paving:{value:paving(rand)},
    goal:{value:course?.goal??160}, districtId:{value:palette.index},floorHeight:{value:0},altitude:{value:0},
    moonColor:{value:new THREE.Color(palette.moon)}, particleColor:{value:new THREE.Color(palette.ember)},
    lowSky:{value:new THREE.Color(palette.horizon)}, highSky:{value:new THREE.Color(palette.night)},
    mist:{value:scene.fog.color}, alert:{value:0},clock:{value:0},progress:{value:0}
  }
  addSky(scene,uniforms)
  addRoad(scene,uniforms)
  const sensors=architecture(scene,maps,rand,uniforms,course,palette)
  weather(scene,rand,uniforms,palette)
  return (dt,time,progress,alertLevel=0,light)=>{
    uniforms.impact.value.set(light?.x||0,-(light?.s??progress),light?.power||0)
    uniforms.clock.value=time
    uniforms.progress.value=progress
    uniforms.floorHeight.value=course?.at(progress).y||0
    uniforms.altitude.value=Math.max(0,uniforms.floorHeight.value-1)
    uniforms.alert.value=alertLevel
    scene.fog.color.copy(dusk).lerp(danger,alertLevel)
    sensors.opacity=.14+.74*alertLevel+.12*Math.sin(time*10)
  }
}
