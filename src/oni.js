// The watcher and its pursuers share a painted mask atlas. The smaller figures
// are skinned as one rigid-segment mesh each, including the claws and costume.
import * as T from 'three'

const {PI,sin,cos,pow} = Math
const {smoothstep,lerp} = T.MathUtils
const tau = PI * 2
const ink=0x0b0916, night=0x211933, indigo=0x35334d, steel=0x5e627d, gem=0xff1641,
  blood=0x9c0323, cord=0xce082c, bone=0xffefd6, brass=0xe69953
let atlas, glow, shadePattern

function paintMask(){
  if(atlas) return atlas
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=768
  const c=canvas.getContext('2d')
  c.scale(3,3)
  c.translate(128,128)
  const fill=(col,path)=>{c.fillStyle=col;c.fill(new Path2D(path))}
  const grad=c.createLinearGradient(0,-118,0,124)
  for(const [t,v] of [[0,'#888296'],[.18,'#fff9ea'],[.39,'#e6cec6'],[.61,'#fff7e6'],[1,'#a39aab']]) grad.addColorStop(t,v)
  c.fillStyle=grad; c.fillRect(-128,-128,256,256)
  const black='#100b1b', red='#bc0628', shade='#735469', white='#fff9df'
  for(const s of [-1,1]){
    c.save()
    c.scale(s,1)
    // Layered horn roots, fine fractures in the enamel, central flame.
    fill(black,'M49 -113L99 -118 105 -14 83 -15 92 -50Q50 -44 49 -113')
    fill(red,'M54 -101Q41 -69 60 -59Q39 -63 41 -81Q36 -64 47 -52Q18 -60 36 -102Z')
    fill(shade,'M25 -100L22 -81 29 -63 19 -44 25 -62 21 -66 14 -59 20 -68 18 -79Z')
    fill(red,'M0 -120L13 -93 7 -65 16 -75 0 -31Z')
    fill(black,'M0 -102L5 -87 0 -60Z')
    fill('#ffdf87','M0 -99L2 -89 0 -77Z')
    // Ink-black eye wells with vermilion eyeliner, a gold-white light, and brow.
    fill(shade,'M5 -44Q5 -27 21 -32Q53 -56 81 -51Q56 -42 72 -14L51 5 13 18 4 -12Z')
    fill(white,'M2 -45Q17 -8 39 -36Q55 -43 71 -40L15 -18 3 -10Z')
    fill(black,'M7 -35Q19 -14 43 -34Q80 -54 91 -44Q72 -43 78 -38L89 -40 70 -28Q58 8 21 5L12 11 19 -1Q4 -6 7 -35')
    fill(red,'M15 -21Q22 -10 48 -24L75 -35 67 -23Q52 7 24 1L38 -2Q15 -4 15 -21')
    fill('#ff1530','M20 -16L61 -28Q46 2 20 -11')
    fill('#ffeb9e','M25 -14L55 -25Q46 -4 25 -14')
    fill('#ffffff','M31 -14L51 -22Q43 -9 31 -14')
    fill('#48112e','M37 -21L42 -16 40 -8 37 -12Z')
    fill(white,'M20 -33Q35 -59 74 -52Q41 -51 20 -33')
    // Carved cheekbones, forked warpaint and snarling nose.
    fill(shade,'M78 -27L69 -6 33 10Q63 4 78 -11L65 6 86 -2 92 -21 106 21 61 51 47 42 31 47 30 27 49 14 74 6 78 -4 88 -27Z')
    fill(white,'M70 -7Q71 3 28 17Q37 26 84 3L62 8Z')
    fill(red,'M95 -9Q93 12 65 15L75 20 46 28 62 26 52 41Q76 29 75 24L85 28Q104 16 95 -9')
    fill(black,'M6 17Q16 4 26 16L28 27Q27 35 11 27L2 30 16 23Q31 25 20 17Z')
    fill(shade,'M1 -19L10 -7 7 7 16 12 0 18 3 6Z')
    fill(white,'M0 -18L4 1 1 12 0 18Z')
    fill(red,'M2 32Q39 35 37 21Q45 46 83 32Q62 46 68 62L49 93 51 108 32 91 -1 100Z')
    // A deep crescent mouth with a sharp dark edge instead of a flat snout.
    fill(black,'M-1 40Q9 27 25 37Q46 46 74 36Q61 43 59 58L45 91 21 88 -1 95Z')
    fill('#700f2a','M0 64Q37 59 49 69L35 86 0 91Z')
    fill(black,'M56 47Q70 55 79 46L68 64 54 73 61 63Z')
    fill(black,'M3 103L19 95 35 100 49 94 40 105 55 107 24 112 6 124 15 108Z')
    fill(red,'M0 102L8 111 0 122Z')
    for(let k=0;k<3;k++){
      const x=1+k*10
      const t=39+k*1.2
      fill('#fff2d6',`M${x} ${t}l9 1 -3 14 -5 2Z`)
      fill('#ddc2b1',`M${x} ${88-2*k}l9 -2 -5 -13Z`)
    }
    c.restore()
  }
  // Reserve one texel island for vertex-tinted, unpainted surfaces.
  c.fillStyle='#fff'; c.fillRect(-128,-128,28,28)
  atlas=new T.CanvasTexture(canvas)
  atlas.colorSpace=T.SRGBColorSpace
  return atlas
}

function flareMap(){
  if(glow) return glow
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=128
  const c=canvas.getContext('2d'), g=c.createRadialGradient(64,64,0,64,64,64)
  g.addColorStop(0,'#fffbd6');g.addColorStop(.11,'#ff1935');g.addColorStop(.36,'#ff001868');g.addColorStop(1,'#cd002000')
  c.fillStyle=g;c.fillRect(0,0,128,128)
  glow=new T.CanvasTexture(canvas)
  glow.colorSpace=T.SRGBColorSpace
  return glow
}

class Model{
  p=[]; uv=[]; col=[]; ids=[]; tris=[]
  joint=0; x=0; y=0; z=0
  at(joint,x=0,y=0,z=0){ this.joint=joint;this.x=x;this.y=y;this.z=z }
  point(x,y,z,tint,light=1,u=.04,v=.96){
    const c=new T.Color(tint)
    this.p.push(this.x+x,this.y+y,this.z+z)
    this.uv.push(u,v)
    this.col.push(c.r*light,c.g*light,c.b*light)
    this.ids.push(this.joint,0,0,0)
  }
  grid(cols,rows,sample){
    for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
      const a=this.p.length/3,b=a+cols+1
      sample(i/cols,j)
      if(i<cols&&j<rows) this.tris.push(a,b,a+1,a+1,b,b+1)
    }
  }
  // Profile of an elliptical surface, in rows of x y z, width, depth, tint.
  rings(rows,n=10,fold=0){
    this.grid(n,rows.length-1,(t,j)=>{
      const [x,y,z,w,d,color]=rows[j],a=t*tau
      const k=1+fold*sin(a*5+j*.7)
      const edge=pow(Math.abs(sin(a)),6)
      this.point(x+sin(a)*w*k,y,z+cos(a)*d*k,color,
        (.78-.22*sin(a)+edge*.65)*(k>1?.8:1))
    })
  }
  // Sweep cross sections perpendicular to a strand's tangent.
  strand(rows,n=8){
    const p=rows.map(r=>new T.Vector3(...r.slice(0,3)))
    let last=new T.Vector3(0,0,1)
    const axis=rows.map((r,i)=>{
      const dir=p[Math.min(i+1,p.length-1)].clone().sub(p[Math.max(0,i-1)]).normalize()
      if(Math.abs(dir.dot(last))>.99)last=new T.Vector3(1,0,0)
      const side=dir.clone().cross(last).normalize()
      last=side.clone().cross(dir)
      return [side,last]
    })
    this.grid(n,rows.length-1,(t,j)=>{
      const [x,y,z,r,col]=rows[j],a=t*tau
      const offset=axis[j][0].clone().multiplyScalar(sin(a)).addScaledVector(axis[j][1],cos(a))
      this.point(x+offset.x*r,y+offset.y*r,z+offset.z*r,col,.64+.28*offset.z-.24*offset.x+.1*offset.y)
    })
  }
  geometry(skin=false){
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(this.p,3))
    g.setAttribute('color',new T.Float32BufferAttribute(this.col,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(this.uv,2))
    if(skin){
      const weights=new Float32Array(this.ids.length)
      for(let i=0;i<weights.length;i+=4) weights[i]=1
      g.setAttribute('skinIndex',new T.Uint16BufferAttribute(this.ids,4))
      g.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4))
    }
    g.setIndex(this.tris)
    return g
  }
}

function mask(m,scale,large){
  // A low relief surface with XY projection keeps both brushstrokes and
  // facial proportions intact around the raised brow and carved cheekbones.
  const outline=[[1.13,.02,.07],[1.08,.43,.33],[.93,.76,.54],[.68,.9,.68],[.41,.98,.72],
    [.2,.93,.75],[0,.96,.76],[-.17,1,.82],[-.32,.88,.81],[-.46,.74,.78],
    [-.63,.69,.78],[-.85,.6,.75],[-1.06,.54,.68],[-1.17,.39,.58],[-1.22,.19,.52],[-1.235,.02,.45]]
  const rows=large?64:27
  m.grid(large?48:22,rows,(t,j)=>{
    const y=lerp(1.13,-1.235,j/rows),i=outline.findIndex(([v])=>v<=y)
    const a=outline[Math.max(i-1,0)],b=outline[i<0?outline.length-1:i]
    const f=i===0?0:(y-a[0])/(b[0]-a[0])
    const u=t*2-1,x=u*lerp(a[1],b[1],f),w=Math.abs(x)
    const base=lerp(a[2],b[2],f)*Math.sqrt(1-u*u)
    const bell=(v,spread)=>Math.exp(-((v/spread)**2))
    const brow=bell(y-.22-w*.33,.12)*bell(w-.41,.4)
    const socket=bell(y-.13-w*.13,.16)*bell(w-.41,.27)
    const nose=bell(w,.2)*bell(y+.11,.35)
    const z=base+.16*brow-.113*socket+.26*nose+.12*bell(y+.1,.13)*bell(w-.6,.25)
    const shade=1-.55*u*u-.25*socket+.3*nose-.24*u+.24*brow
    m.point(x*scale,y*scale,z*scale,0xffffff,shade,.5+x/2.56,.5+y/2.56)
  })
  for(const s of [-1,1]){
    const strand=(rows,n=8)=>m.strand(rows.map(([x,y,z,r,c])=>[s*x*scale,y*scale,z*scale,r*scale,c]),n)
    // Ivory horns taper to a sharp, swept silhouette above the temple.
    strand([[.51,.63,.2,.32,ink],[.7,.84,.31,.27,night],[.77,.91,.36,.27,brass],
      [.8,.96,.37,.25,blood],[.87,1.04,.39,.22,bone],[1.04,1.22,.43,.164,bone],
      [1.16,1.46,.46,.1,bone],[1.21,1.72,.52,.05,0xfff9ea],[1.205,1.98,.61,.001,bone]],large?13:7)
    strand([[.88,.03,.01,.24,night],[1.08,.09,.03,.22,blood],[1.38,.46,-.09,.001,bone]])
    // Pairs of lower and upper canines close in opposite directions.
    strand([[.42,-.415,.57,.08,0xa28480],[.425,-.469,.68,.095,bone],[.437,-.64,.78,.06,bone],[.4,-.88,.85,0,bone]])
    strand([[.3,-.89,.66,.073,0xad9086],[.3,-.836,.72,.068,bone],[.31,-.7,.79,.043,bone],[.28,-.56,.81,0,bone]])
    if(large){
      strand([[.41,-.79,.55,.13,ink],[.43,-1,.38,.113,night],[.25,-1.14,.35,.07,brass],[0,-1.17,.37,.06,night]])
      strand([[1,.05,.07,.092,brass],[1.02,-.2,.07,.04,cord],[1.01,-.29,.066,.091,brass],
        [1,-.4,.068,.044,cord],[1.02,-.67,.053,.084,gem],[1.06,-.94,-.07,0,blood]])
    }
  }
}

function lacquer(fog=true){
  return new T.MeshBasicMaterial({vertexColors:true,map:paintMask(),side:T.DoubleSide,fog,toneMapped:false})
}

function glint(x){
  const s=new T.Sprite(new T.SpriteMaterial({map:flareMap(),transparent:true,
    blending:T.AdditiveBlending,depthWrite:false,fog:false,toneMapped:false}))
  s.position.set(x*.39,.163,.83)
  s.scale.set(1.1,.8,1)
  return s
}

// A bank of curled strips animates in a single draw. Each trail stays tied
// to its point on the hood while the loose end responds to the turn.
function fringe(parent){
  const m=new Model(), count=26,steps=12
  for(let i=0;i<count;i++){
    m.grid(2,steps,(t,j)=>{
      const color=i%6===1?(t===.5?gem:blood):t===.5?ink:i%3===0?steel:night
      m.point(0,0,0,color,1-j/steps*.65)
    })
  }
  const g=m.geometry(),p=g.attributes.position
  const ribbons=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,fog:false,toneMapped:false}))
  ribbons.frustumCulled=false
  parent.add(ribbons)
  return (time,a)=>{
    for(let i=0;i<count;i++){
      const side=(i%2?1:-1),seed=.5*i,outer=sin(seed*7)*.35+.65
      const wave=time*3.2+seed*2.5
      for(let j=0;j<=steps;j++){
        const t=j/steps, w=(1-t*t)*(i%6===1?.066:.14)
        const x=side*(.92*outer+t*(.57+a*.33)*outer+.23*t*sin(4*t+wave))
        const y=.54+.19*cos(seed)-t*(1.62+outer*.49+.52*sin(seed*4))+t*t*(.42*sin(wave+4*t)+a*.55)
        const z=-.25-.11*sin(seed)-.45*t+.38*sin(wave+t*6)*t
        const k=(i*(steps+1)+j)*3
        p.setXYZ(k,x-w,y,z)
        p.setXYZ(k+1,x,y,z+.065*(1-t))
        p.setXYZ(k+2,x+w,y,z+.03)
      }
    }
    p.needsUpdate=true
  }
}

export function createWatcher(){
  const root=new T.Group(), m=new Model()
  mask(m,1,true)
  m.rings([[0,1.26,-.21,.02,.02,night],[0,1.15,-.26,.6,.58,indigo],
    [0,.8,-.26,.93,.82,night],[0,.4,-.27,1.09,.91,ink],
    [0,.03,-.29,1.04,.9,ink],[0,-.39,-.29,.9,.77,night],
    [0,-.93,-.25,.71,.61,ink],[0,-1.17,-.17,.44,.53,ink],
    [0,-1.19,-.17,0,0,ink]],30,.06)
  for(let i=0;i<28;i++){
    const a=tau*i/28,x=sin(a),z=cos(a),f=sin(4*a)
    const tint=i%3===0?indigo:night
    m.strand([[.12*x,1.15,-.16+.16*z,.155,night],[.56*x,1.02,-.2+.5*z,.22,tint],
      [.85*x,.75,-.25+z*.75,.154,night],[1.03*x,.4,-.28+.83*z,.085,tint],
      [1.13*x,.02+.22*f,-.31+.85*z,.001,ink]],5)
  }
  // Braided cords and an annular seal are visible while the oni faces away.
  for(const s of [-1,1]){
    const braid=[]
    for(let i=0;i<=30;i++){
      const a=i/30*1.77
      braid.push([s*1.14*sin(a),-.12+.38*a+.038*sin(a*31),-.31-.995*cos(a),.065,i%2?gem:cord])
    }
    m.strand(braid,7)
    m.strand([[0,-.09,-1.33,.085,brass],[.39*s,-.36,-1.26,.065,gem],
      [.5*s,-.61,-1.14,.082,cord],[.35*s,-.67,-1.12,.072,gem],[0,-.12,-1.36,.06,brass]])
    m.strand([[0,-.14,-1.32,.056,gem],[s*.23,-.9,-1.06,.04,cord],
      [s*.24,-.96,-1,.061,brass],[s*.26,-1.07,-.98,.036,cord],
      [s*.32,-1.28,-.92,.078,gem],[s*.36,-1.5,-.79,0,blood]])
  }
  for(const r of [.36,.43]){
    const ring=[]
    for(let i=0;i<=36;i++){
      const a=i/36*tau
      ring.push([r*sin(a),.46+r*cos(a),-1.32+.05*cos(a),r>.4?.015:.035,r>.4?brass:cord])
    }
    m.strand(ring,5)
  }
  for(const s of [-1,1])m.strand([[0,.75,-1.34,.009,brass],[s*.14,.46,-1.34,.088,gem],[0,.17,-1.34,.009,brass]])
  const model=new T.Mesh(m.geometry(),lacquer(false))
  root.add(model)
  const flow=fringe(model), eyes=[glint(-1),glint(1)]
  model.add(...eyes)
  let turn=0,impact=0,look=false
  function update(dt,time,alertLevel,watching){
    const a=watching?1:smoothstep(alertLevel,.36,1)
    if(watching&&!look)impact=1
    look=watching
    turn=a>=turn?a:Math.max(a,turn-dt*3.45)
    impact=Math.max(0,impact-dt*2.8)
    model.rotation.order='YXZ'
    model.rotation.y=(1-turn)*PI+.05*sin(time*2)*(1-turn)
    model.rotation.z=.065*sin(time*1.7)+.23*impact**2
    model.rotation.x=.1+.08*sin(time*2.1)+.16*turn
    model.position.y=-.45+.12*sin(time*2.1)-impact*.24
    model.position.z=turn*.51+impact*.65
    model.scale.setScalar(1.34+.125*turn+.22*impact)
    for(const eye of eyes){
      eye.material.opacity=(.93+.07*sin(10*time))*smoothstep(turn,.78,1)
      eye.scale.x=1.16+impact*2.3
    }
    flow(time,turn)
  }
  update(0,0,0,false)
  return {root,update}
}

function shadeRig(){
  const m=new Model(), joints=[]
  function joint(parent,x,y,z){
    const i=joints.push({parent,x,y,z})-1
    m.at(i,x,y,z)
    return i
  }
  const body=joint(-1,0,.91,0)
  m.rings([[0,-.38,-.09,.37,.28,ink],[0,-.2,0,.33,.2,night],[0,.03,0,.205,.17,ink],
    [0,.17,0,.178,.14,night],[0,.4,.01,.302,.17,indigo],[0,.54,.01,.32,.15,night],
    [0,.65,.015,.13,.105,ink]],16,.105)
  // High neck, waist sash, and a pleated, split cloak.
  m.rings([[0,-.041,0,.226,.179,ink],[0,0,0,.227,.183,blood],[0,.054,0,.219,.181,cord],
    [0,.069,0,.219,.181,brass],[0,.074,0,.206,.171,ink]],12)
  for(const s of [-1,1]){
    m.strand([[s*.26,.51,.079,.048,steel],[s*.16,.37,.164,.031,night],[0,.21,.152,.034,indigo],
      [-s*.16,.05,.132,.022,steel]],5)
    m.strand([[s*.251,.53,.074,.023,cord],[s*.166,.37,.19,.013,gem],[0,.21,.184,.015,blood]],5)
    for(let k=0;k<4;k++){
      const offset=PI*(k+.5)/4,u=s*sin(offset),v=cos(offset)
      m.strand([[u*.22,.44,v*.09-.09,.122,night],[u*.31,.18,v*.16-.17,.112,ink],
        [u*.33,-.12,v*.16-.24,.107,k%2===1?night:indigo],[u*.43,-.33,v*.18-.33,.083,night],
        [u*.5,-.61-.09*sin(k*5),v*.17-.51,.001,k%2===1?ink:blood]],5)
    }
  }
  m.rings([[0,.456,.032,.243,.213,ink],[0,.506,.031,.28,.25,blood],
    [0,.56,.01,.27,.22,cord],[0,.62,.008,.22,.174,ink]],12,.085)
  const head=joint(body,0,1.654,.131)
  m.rings([[0,-.215,-.077,.23,.19,ink],[0,-.109,-.051,.197,.158,night],
    [0,.072,-.046,.204,.166,ink],[0,.178,-.056,.16,.143,indigo],[0,.215,-.081,.097,.122,night],
    [0,.241,-.138,.001,.001,indigo]],12)
  m.z+=.083
  mask(m,.151,false)
  const legs=[],arms=[]
  for(const s of [-1,1]){
    const upper=joint(body,s*.303,1.411,0)
    m.rings([[0,.102,0,.035,.035,steel],[0,.035,0,.151,.157,indigo],[s*.025,-.081,0,.166,.16,night],
      [s*.027,-.101,0,.164,.16,blood],[s*.03,-.144,0,.16,.153,ink],
      [0,-.289,0,.085,.087,night],[0,-.342,0,.083,.08,ink]],9,.04)
    const lower=joint(upper,s*.303,1.073,0)
    m.rings([[0,.06,0,.064,.065,ink],[0,0,0,.084,.09,steel],[0,-.042,0,.097,.096,night],
      [0,-.16,0,.079,.079,indigo],[0,-.202,0,.067,.07,blood],
      [0,-.23,0,.067,.067,brass],[0,-.29,0,.068,.068,ink],[0,-.365,.02,.08,.078,night],
      [0,-.412,.05,.059,.06,ink]],9)
    m.strand([[s*.061,.085,0,.01,gem],[s*.131,-.075,0,.043,blood],[s*.119,-.21,0,.011,gem]],5)
    for(let k=-1;k<=1;k++){
      const x=.048*k,l=.58+.078*(1-Math.abs(k))
      m.strand([[x,-.355,.07,.025,blood],[x*1.25,-.458,.105,.025,gem],
        [x*1.46,-.55,.175,.011,0xff966b],[x*1.53,-l,.24,.001,bone]],5)
    }
    arms.push({s,upper,lower})
    const thigh=joint(body,s*.125,.91,0)
    m.rings([[0,.038,0,.08,.08,ink],[0,-.14,0,.146,.129,night],
      [0,-.31,0,.114,.112,indigo],[0,-.39,0,.082,.088,ink]],9,.07)
    const shin=joint(thigh,s*.125,.522,0)
    m.rings([[0,.073,0,.079,.076,night],[0,.013,.016,.099,.094,indigo],
      [0,-.092,0,.091,.087,night],[0,-.111,0,.092,.086,blood],[0,-.142,0,.094,.088,ink],
      [0,-.26,0,.071,.076,night],[0,-.363,.006,.07,.075,ink],
      [0,-.387,.011,.077,.077,steel],[0,-.432,.049,.097,.143,ink],
      [0,-.488,.066,.103,.166,night],[0,-.492,.066,0,0,ink]],9)
    legs.push({s,thigh,shin})
  }
  return {geometry:m.geometry(true),joints,arms,legs,body,head}
}

export function createShade(){
  shadePattern??=shadeRig()
  const {geometry,joints,body,head,arms,legs}=shadePattern
  const root=new T.Group(),mat=lacquer(),mesh=new T.SkinnedMesh(geometry,mat)
  const bones=joints.map(()=>new T.Bone())
  joints.forEach(({parent,x,y,z},i)=>{
    const b=bones[i]
    b.position.set(x,y,z)
    if(parent===-1)mesh.add(b)
    else{
      bones[parent].add(b)
      b.position.sub(joints[parent])
    }
  })
  root.add(mesh)
  mesh.bind(new T.Skeleton(bones))
  mesh.frustumCulled=false
  const flare=glint(0)
  flare.position.set(0,.023,.208)
  flare.scale.set(.47,.11,1)
  bones[head].add(flare)
  const offset=Math.random()*tau, sole=new T.Vector3()
  let cycle=0,walk=0
  function update(dt,time,{speed,attack,hit,air}){
    walk=lerp(walk,speed,1-Math.exp(-dt*21))
    const pace=air?0:walk
    cycle+=dt*(2.3+pace*9.5)
    const step=cycle+offset, breath=sin(time*3+offset),lunge=smoothstep(attack,.72,1),
      raise=smoothstep(attack,0,.67),flinch=hit*.52
    const torso=bones[body],headJoint=bones[head]
    torso.position.z=lunge*.17
    torso.rotation.set(.19+.15*pace-.21*raise+.39*lunge-flinch,.17*sin(step)*pace-.19*raise,
      .035*breath+.16*flinch)
    headJoint.rotation.set(-.27+.036*breath-.11*pace+.21*raise,.17*sin(step+PI)*pace,-.07*breath)
    for(const {s,upper,lower} of arms){
      const swing=sin(step)*s*pace
      const r=bones[upper].rotation
      r.x=-.13-.65*swing-.51*raise-1.26*lunge+.4*flinch
      r.z=s*(.31+.11*breath+.94*raise-1.25*lunge+.3*flinch)
      r.y=-s*.22
      bones[lower].rotation.x=-.65-.34*swing-.73*raise+1.17*lunge
      bones[lower].rotation.z=-s*.12
    }
    // Solve the hip height from the lowest toe or heel on both boots.
    // Keep an airborne target free of ground correction during a launch.
    let footY=0
    for(const {s,thigh,shin} of legs){
      const stride=sin(step)*s*pace
      const bend=air?.6+.26*s:.19+.65*Math.max(0,-s*cos(step))*pace
      bones[thigh].rotation.set(-.31-.67*stride-.31*bend-.23*s*raise-(air?.36*s:0),0,s*.137)
      bones[shin].rotation.x=bend+.21*raise
      if(!air) for(const z of [-.08,.221]){
        sole.set(0,-.488,z).applyQuaternion(bones[shin].quaternion).add(bones[shin].position)
          .applyQuaternion(bones[thigh].quaternion).add(bones[thigh].position)
          .applyQuaternion(torso.quaternion)
        footY=Math.min(footY,sole.y)
      }
    }
    torso.position.y=air?.89:-footY+.005*breath
    mat.color.setRGB(1+hit*30+raise*.44,1+hit*18,1+hit*19)
    flare.material.opacity=.52+.07*breath+.41*raise
    flare.scale.x=.47+.33*raise
  }
  update(0,0,{speed:0,attack:0,hit:0,air:false})
  return {root,update}
}
