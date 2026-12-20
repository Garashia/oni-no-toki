// Original player rig and optional local VRM avatar. World units are metres.
import * as T from 'three';

const {sin, cos, PI} = Math;
const {lerp, clamp, smoothstep} = T.MathUtils;
const vec = (x=0,y=0,z=0) => new T.Vector3(x,y,z);
const quat = (x=0,y=0,z=0) => new T.Quaternion().setFromEuler(new T.Euler(x,y,z,'YXZ'));
const up = vec(0,1,0);
const scarlet = 0xff203e, crimson = 0xa00726, neon = 0xff463f;
const ink = 0x0c0a18, charcoal = 0x1d1a2c, cloth = 0x2b293e, piping = 0x474458;
const silver = 0xc0c7d9, ivory = 0xfffbff, brass = 0xfec88c;

// A cool fill, a two-tone key and neon rims keep the player legible under street lights.
function cel() {
  return new T.ShaderMaterial({
    vertexColors:true, side:T.DoubleSide,
    vertexShader:`
      varying vec3 N,V,C;
      void main() {
        vec4 p = modelViewMatrix * vec4(position,1.);
        V = -p.xyz;
        N = normalMatrix * normal;
        C = color;
        gl_Position = projectionMatrix * p;
      }`,
    fragmentShader:`
      varying vec3 N,V,C;
      void main() {
        vec3 n = normalize(N);
        if (!gl_FrontFacing) n = -n;
        float light = dot(n,vec3(-.56,.78,.29));
        vec3 fill = mix(vec3(.40,.46,.68),vec3(.89,.9,1.),smoothstep(-.15,.05,light));
        fill += vec3(.2,.17,.12)*smoothstep(.68,.76,light);
        float rim = pow(1.-max(dot(n,normalize(V)),0.),3.);
        vec3 edge = mix(vec3(.22,.66,1.),vec3(1.,.025,.07),smoothstep(-.25,.25,n.x));
        vec3 col = C*fill + edge*rim*.54;
        col.r += max(0.,C.r-C.b)*.45;
        gl_FragColor = vec4(col,1.);
        #include <colorspace_fragment>
      }`
  });
}

// Batch all trim and contours on each rigid limb into a single draw.
class Part {
  p = []; c = []; i = [];
  add(x,y,z,color) {
    this.p.push(x,y,z);
    const rgb = new T.Color(color);
    this.c.push(rgb.r,rgb.g,rgb.b);
  }
  grid(cols,rows,sample) {
    const start = this.p.length/3;
    for (let j=0;j<=rows;j++) for(let i=0;i<=cols;i++) {
      const k = start + j*(cols+1)+i;
      sample(i/cols,j/rows,i,j);
      if(i<cols && j<rows) this.i.push(k,k+1,k+cols+1,k+1,k+cols+2,k+cols+1);
    }
  }
  // Cross sections from bottom to top. y, half width/depth, z offset, tint, x offset.
  shape(color,rings,n=14) {
    this.grid(n,rings.length-1,(u,v,i,j) => {
      const [y,rx,rz=rx,z=0,tint=color,x=0] = rings[j];
      this.add(x+rx*sin(2*PI*u),y,z+rz*cos(2*PI*u),tint);
    });
  }
  line(a,b,r,color) {
    const start=vec(...a), d=vec(...b).sub(start);
    const side=vec(0,0,1).cross(d);
    if(side.lengthSq()<1e-9) side.set(1,0,0);
    side.normalize().multiplyScalar(r);
    const front=side.clone().cross(d).normalize().multiplyScalar(r);
    this.grid(6,1,(u,v) => {
      const p=start.clone().addScaledVector(d,v).addScaledVector(side,sin(2*PI*u)).addScaledVector(front,cos(2*PI*u));
      this.add(p.x,p.y,p.z,color);
    });
  }
  block(x,y,z,w,h,d,col,roll=0) {
    const geo=new T.BoxGeometry(w,h,d).rotateZ(roll).translate(x,y,z);
    const k=this.p.length/3;
    for (let i=0;i<geo.attributes.position.count;i++) this.add(...vec().fromBufferAttribute(geo.attributes.position,i).toArray(),col);
    for(const i of geo.index.array) this.i.push(k+i);
    geo.dispose();
  }
  mount(parent,material) {
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));
    g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));
    g.setIndex(this.i);
    g.computeVertexNormals();
    const mesh = new T.Mesh(g,material);
    mesh.castShadow=true;
    parent.add(mesh);
    return mesh;
  }
}

function sculptHead() {
  const p=new Part();
  p.shape(0xffdfcc,[[-.133,.018,.03,-.048],[-.11,.058,.066,-.035],[-.055,.096,.097,-.02],[.015,.111,.11,-.01],[.111,.091,.097],[.145,.015]]);
  // High black respirator, accented by two parallel slashes at the jaw.
  p.shape(charcoal,[[-.14,.031,.048,-.046],[-.096,.086,.096,-.024,ink],[-.054,.103,.117,-.016],[-.046,.104,.113,-.016,ink]]);
  for(const s of [-1,1]) {
    for (let n=0;n<2;n++) p.line([s*(.042+.016*n),-.097,-.109+.011*n],[s*(.057+.016*n),-.066,-.111+.011*n],.003,scarlet);
    p.block(s*.047,-.011,-.111,.063,.023,.012,ivory,s*.14);
    p.block(s*.039,-.009,-.121,.023,.026,.004,scarlet);
    p.block(s*.039,-.006,-.124,.009,.019,.003,ink);
    p.block(s*.033,-.003,-.126,.007,.006,.002,ivory);
    p.line([s*.015,-.002,-.127],[s*.084,.008,-.112],.005,ink);
    p.line([s*.018,.016,-.121],[s*.077,.03,-.105],.003,ink);
  }
  // Silver bob. Each tapered lock follows the skull, then turns outward at its tip.
  p.shape(0xd6dfec,[[.04,.132,.134,.01],[.108,.116,.121,.009],[.153,.074,.079],[.168,0]],28);
  for(let k=0;k<28;k++) {
    const angle=(k-14)*PI/14;
    const front=Math.abs(angle)>2.14;
    const side=Math.abs(angle)>1.22;
    const tip=(front ? .024 : side ? -.145 : -.124) + .022*sin(k*4.85);
    const tint=[0xf6f8ff,0xe3eaff,ivory,0xd6ddee][k%4];
    p.grid(4,9,(u,v) => {
      const h=1-v;
      const a=angle+(u-.5)*.38*Math.min(v*4+.015,1)+.14*h*h+.08*sin(k*4)*h;
      const rad= Math.sin(Math.min(h*2.76,1.56)) * (.137+.012*sin(PI*u)+.004*sin(k*2)) + h**6*(front?0:.025);
      const y=.167+(tip-.167)*(1-cos(PI*.5*h));
      const color = v<.15?0x9eacc9 : v<.25?0xc8cfe5 : v>.45&&v<.65 ? ivory : tint;
      p.add(rad*sin(a),y,.008+rad*1.07*cos(a),color);
    });
  }
  // Finer locks blow toward the longer end of the scarf.
  for (let k=0;k<12;k++) {
    const s=k%2 ? 1 : -1;
    p.grid(2,10,(u,v)=>{
      const a=.73+1.05*v+.19*sin(k*1.47);
      const w=(u-.5)*.046*(.005+sin(v*PI));
      const x=.15*sin(a)+.015*cos(k*3.3)+v**3*(s<0?.071:.025);
      const y=.15-.26*v+.035*sin(k*5.11)*v;
      const z=.116*cos(a)+.046*cos(k*.89)+.077*v;
      p.add(s*(x+w*.47),y+w*.38,z+w*(1-.48*v),u===.5 ? ivory : 0xbac2df);
    });
  }
  for (let j=0;j<2;j++) p.line([.134,.039+.026*j,-.079],[.153,.018+.023*j,.029],.008,j?ink:brass);
  return p;
}

// A small gold chrysanthemum sewn around the curve of each sleeve.
function embroider(part,side) {
  for(let k=0;k<12;k++) {
    const angle=k*PI/6;
    part.grid(2,4,(u,v)=>{
      const d=.004+.037*v;
      const w=(u-.5)*.012*sin(PI*v);
      const a=side*.92+(cos(angle)*d-sin(angle)*w)/.079;
      const y=-.053+sin(angle)*d+cos(angle)*w;
      const radius=(y<-.057?.08+.12*(y+.057):.08+.14*(y+.057));
      part.add(sin(a)*radius,y,cos(a)*radius,u===.5?0xe5b778:0x86573c);
    });
  }
}

function makeBody() {
  const body=new T.Group(), b={};
  const clothMat=cel();
  function bone(name,parent,x,y,z=0) {
    const node=new T.Group();
    node.name=name;
    parent.add(node);
    node.position.set(x,y,z);
    return b[name]=node;
  }
  const hips=bone('hips',body,0,.969);
  const spine=bone('spine',hips,0,.074);
  const chest=bone('chest',spine,0,.17);
  const head=bone('head',chest,0,.421,-.013);
  sculptHead().mount(head,clothMat);
  const waist=new Part();
  waist.shape(charcoal,[[-.067,.119,.083],[-.015,.173,.115],[.07,.157,.103],[.155,.12,.084]]);
  waist.shape(ink,[[.032,.174,.12],[.084,.165,.116],[.091,.154,.105,0,piping]]);
  waist.block(0,.056,-.119,.076,.04,.014,silver);
  waist.block(.108,.019,.101,.086,.089,.052,ink);
  waist.block(.108,.041,.13,.084,.025,.01,piping);
  waist.block(.108,.021,.137,.019,.02,.01,scarlet);
  for(const s of [-1,1]) waist.block(.06*s,.058,.116,.012,.067,.015,crimson);
  waist.mount(hips,clothMat);
  const torso=new Part();
  torso.shape(ink,[[-.071,.141,.101],[.012,.121,.085],[.203,.16,.11]]);
  torso.shape(cloth,[[.026,.148,.101,0,ink],[.035,.148,.105,0,scarlet],[.049,.159,.112,0,ink],[.065,.169,.118],[.093,.15,.111],[.166,.147,.103],[.24,.129,.084]]);
  torso.mount(spine,clothMat);
  const jacket=new Part();
  jacket.shape(cloth,[[-.1,.143,.108],[-.027,.16,.114],[.057,.189,.139,-.013],[.123,.208,.132,-.009],[.195,.215,.103],[.226,.167,.094],[.26,.1,.071]]);
  jacket.shape(ink,[[.188,.166,.116],[.232,.139,.123],[.287,.128,.117],[.293,.115,.107,0,piping]]);
  jacket.shape(crimson,[[.199,.11,.119],[.23,.148,.145,0,scarlet],[.251,.156,.136],[.277,.143,.135,0,scarlet],[.3,.14,.136,0,neon],[.316,.097,.102,0,crimson],[.325,.065,.071]]);
  jacket.line([0,-.08,-.116],[0,.065,-.152],.006,silver);
  jacket.line([0,.065,-.152],[0,.213,-.11],.006,silver);
  // Broken moon crest on the back panel.
  jacket.grid(32,1,(u,v) => {
    const a=2*PI*(.87*u+.08),r=.057+.011*v;
    jacket.add(sin(a)*r,.083+cos(a)*r,.13,scarlet);
  });
  for(let n=-1;n<2;n++) jacket.line([-.037+.023*n,.025,.137],[.037+.023*n,.14,.136],.005,n===0?ivory:silver);
  for(const s of [-1,1]) {
    jacket.line([s*.087,.197,.094],[s*.205,.193,.059],.012,scarlet);
    jacket.line([s*.113,.148,.097],[s*.114,.044,.104],.005,piping);
    jacket.line([s*.119,.121,-.113],[s*.061,.042,-.148],.007,crimson);
  }
  jacket.mount(chest,clothMat);
  for(const s of [-1,1]) {
    const side=s===1?'right':'left';
    const thigh=bone(side+'UpperLeg',hips,s*.092,-.009);
    const shin=bone(side+'LowerLeg',thigh,0,-.425);
    const ankle=bone(side+'Foot',shin,0,-.432);
    const arm=bone(side+'UpperArm',chest,s*.21,.174);
    const elbow=bone(side+'LowerArm',arm,0,-.291);
    const hand=bone(side+'Hand',elbow,0,-.262);

    const pants=new Part();
    pants.shape(charcoal,[[-.462,0],[-.429,.061,.066],[-.361,.069,.078],[-.319,.082,.081],[-.303,.072,.084],[-.175,.088,.1],[-.072,.089,.107],[0,.085,.091],[.028,.034]]);
    for (const y of [-.235,-.117]) pants.shape(ink,[[y,.09,.105],[y+.029,.092,.107]]);
    pants.block(s*.09,-.159,.02,.051,.139,.109,cloth);
    pants.block(s*.112,-.115,.02,.015,.042,.104,ink);
    pants.block(s*.112,-.158,.078,.02,.054,.008,s===1?scarlet:silver);
    pants.line([.067*s,-.293,.045],[.056*s,-.403,.037],.006,crimson);
    pants.mount(thigh,clothMat);

    const boots=new Part();
    boots.shape(ink,[[-.461,.048],[-.394,.051,.058],[-.361,.055,.057,0,piping],[-.343,.049,.057],[-.244,.059,.073,.009],[-.142,.071,.079,.008,cloth],[-.057,.063,.072],[0,.06,.067],[.038,.035]]);
    boots.shape(piping,[[-.157,.077,.089,.006],[-.127,.077,.09,.006],[-.118,.072,.083,.006,ink]]);
    boots.line([0,-.321,.063],[0,-.131,.099],.009,scarlet);
    boots.block(0,-.026,-.071,.09,.11,.024,cloth);
    boots.mount(shin,clothMat);

    const foot=new Part();
    foot.shape(ink,[[-.102,.061,.129,-.052],[-.089,.067,.134,-.052,crimson],[-.078,.067,.135,-.052],[-.04,.067,.125,-.052,cloth],[.007,.057,.073,-.011],[.063,.055,.056]]);
    foot.block(0,-.052,.071,.082,.021,.012,scarlet);
    foot.mount(ankle,clothMat);

    const sleeve=new Part();
    sleeve.shape(cloth,[[-.325,.049],[-.294,.056,.069],[-.268,.074,.072],[-.243,.066,.067],[-.217,.071,.076],[-.138,.061,.065],[-.057,.076,.076],[.004,.083,.077],[.045,.066,.062],[.066,.033],[.07,0]]);
    sleeve.shape(s===1 ? ink:crimson,[[-.181,.069,.073],[-.124,.068,.072]]);
    sleeve.line([s*.019,.033,.074],[s*.022,-.134,.064],.006,scarlet);
    sleeve.block(s*.069,-.151,0,.014,.024,.055,silver);
    embroider(sleeve,s);
    sleeve.mount(arm,clothMat);

    const bracer=new Part();
    bracer.shape(ink,[[-.276,.037],[-.225,.047,.045],[-.194,.042],[-.142,.055,.05],[-.085,.059,.063,0,piping],[-.036,.068],[.015,.047]]);
    bracer.shape(s===1?scarlet:piping,[[-.239,.045,.046],[-.22,.049,.049]]);
    bracer.line([s*.034,-.187,.032],[s*.043,-.063,.051],.008,s===1?scarlet:silver);
    bracer.mount(elbow,clothMat);
    const glove=new Part();
    glove.shape(charcoal,[[-.106,.027,.031],[-.087,.043,.051],[-.036,.043,.056],[.016,.033,.035]],9);
    for(let j=0;j<3;j++) glove.block(s*.039,-.071+j*.019,-.002,.009,.009,.059,piping);
    glove.mount(hand,clothMat);
  }
  return {body,b,clothMat};
}

function katana(parent,material) {
  const sword = new T.Group();
  parent.add(sword);
  const metal=new Part();
  metal.shape(ink,[[-.225,0],[-.223,.024, .024,0,brass],[-.197,.023],[-.186,.021],[.082,.021],[.094,.024,.024,0,brass],[.104,.024]]);
  for(let i=0;i<11;i++) {
    const y=-.194+.024*i;
    metal.shape(i%2?crimson:scarlet,[[y,.021],[y+.006,.024],[y+.011,.021]],8);
  }
  metal.shape(charcoal,[[.10,.034],[.109,.097,.088],[.115,.105,.095,0,brass],[.126,.105,.095,0,brass],[.132,.097,.088],[.137,.035,.029,0,ink],[.178,.033,.022,0,brass]],24);
  for(let i=0;i<12;i++) {
    const angle=i*PI/6;
    metal.line([.041*cos(angle),.137,.033*sin(angle)],[.089*cos(angle),.135,.078*sin(angle)],.005,brass);
  }
  metal.mount(sword,material);
  // A curved, single-edged blade. Several shells act as a compact glow on mobile.
  const shape=(width,color,material) => {
    const blade=new Part();
    const profile=[[.145,.058],[.23,.061],[.54,.059],[.89,.053],[1.22,.047],[1.39,.04],[1.46,0]];
    for(const face of [-1,1]) blade.grid(4,6,(u,v,i,j) => {
      const [y,w] = profile[j];
      const x=-.071*y*y + (u-.5)*w*width;
      const tint=[0xff3459,0xff1634,0xff4260,0xfffbec,0xfffddc][i];
      blade.add(x,y,face*.011*width*sin(u*PI)*(j===6?0:1),color||tint);
    });
    const mesh=blade.mount(sword,material);
    mesh.castShadow=!color;
  };
  shape(1,null,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,toneMapped:false}));
  for(const width of [1.8,3.4]) shape(width,scarlet,new T.MeshBasicMaterial({
    vertexColors:true,side:T.DoubleSide,toneMapped:false,transparent:true,opacity:.32/width,
    blending:T.AdditiveBlending,depthWrite:false,forceSinglePass:true
  }));
  return sword;
}

function makeScarf(parent,material,short) {
  const p=new Part(), n=24;
  p.grid(4,n,(u,v,i) => p.add(0,0,0,[crimson,scarlet,neon,scarlet,0xe70727][i]));
  const mesh=p.mount(parent,material);
  mesh.frustumCulled=false;
  const g=mesh.geometry;
  const points=g.attributes.position;
  points.setUsage(T.DynamicDrawUsage);
  return (base,t,run,burst) => {
    for(let j=0;j<=n;j++) {
      const u=j/n, w=t*4.7-u*6+(short?1.8:0), d=u*(short?.76:1.12);
      const twist=sin(w)*.73-.48;
      const sway=sin(w*.67)*.16+sin(w*1.3)*.12;
      for(let i=0;i<=4;i++) {
        const width=(i-2)*(short?.023:.039)*(1-.36*u);
        const l=d + (i-2)*.022*u**9;
        const x=base.x+l*((short?-.58:-.88)+sway+.38*run+.18*burst);
        const y=base.y+l*(.17*sin(w)+.08*cos(w*.65)-.49*u+.52*run+(short?-.12:.08)+.27*burst);
        const z=base.z+l*(.53+.65*run+.11*cos(w*.8)+.21*burst);
        points.setXYZ(j*5+i,x+width*sin(twist),y+width*cos(twist),z+width*sin(twist)+.016*sin(i*PI/4));
      }
    }
    points.needsUpdate=true;
    g.computeVertexNormals();
  };
}

function bladeTrace(parent) {
  const n=9,p=new Part();
  p.grid(3,n,(u,v) => p.add(0,0,0,ivory));
  const mesh=p.mount(parent,new T.MeshBasicMaterial({
    vertexColors:true,transparent:true,toneMapped:false,depthWrite:false,side:T.DoubleSide,
    blending:T.AdditiveBlending,forceSinglePass:true
  }));
  mesh.frustumCulled=false;
  const points=mesh.geometry.attributes.position;
  const color=new T.BufferAttribute(new Float32Array(points.count*4),4);
  mesh.geometry.setAttribute('color',color);
  let seen=0;
  return (sword,active,dt) => {
    if(!active && !seen) {mesh.visible=false;return;}
    seen=active?n:Math.max(0,seen-1);
    for(let j=n;j>0;j--) for(let i=0;i<4;i++) {
      const k=j*4+i;
      points.copyAt(k,points,k-4);
      color.setXYZW(k,1,i===3?.7:.02,i===3?.68:.07,color.getW(k-4)*Math.exp(-dt*16));
    }
    for(let i=0;i<4;i++) {
      const h=[.25,.88,1.31,1.43][i];
      const p=vec(-.071*h*h,h,0).applyQuaternion(sword.quaternion).add(sword.position);
      points.setXYZ(i,p.x,p.y,p.z);
      color.setXYZW(i,1,.15,.16,active?[0,.09,.52,.8][i]:0);
    }
    if(!mesh.visible) for(let i=4;i<points.count;i++) points.copyAt(i,points,i%4);
    points.needsUpdate=color.needsUpdate=true;
    mesh.visible=seen>0;
  };
}

// VRoid Studio uses the binary VRM format. Keep every resource local to this file.
async function readAvatar(file) {
  if(!file || !/\.vrm$/i.test(file.name)) throw Error('VRoid Studio から書き出した .vrm を選択してください。');
  if(file.size>100*1024*1024) throw Error('100 MB 以下の VRM を選択してください。');
  const buffer=await file.arrayBuffer();
  const header=new DataView(buffer);
  if(buffer.byteLength<20 || header.getUint32(0,true)!==0x46546c67 || header.getUint32(4,true)!==2 ||
     header.getUint32(8,true)!==buffer.byteLength || header.getUint32(16,true)!==0x4e4f534a)
    throw Error('有効な VRM ファイルを選択してください。');
  let json;
  try {
    json=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,20,header.getUint32(12,true))));
  } catch {throw Error('VRM ファイルのヘッダーを確認できません。');}
  if(!json.extensions?.VRM && !json.extensions?.VRMC_vrm)
    throw Error('VRM 0.x または 1.0 のモデルが必要です。');
  if([...(json.buffers||[]),...(json.images||[])].some(ref=>ref.uri && !ref.uri.startsWith('data:')))
    throw Error('外部の素材を参照しているモデルは読み込めません。');
  const [{GLTFLoader},{VRMLoaderPlugin,VRMUtils}]=await Promise.all([
    import('three/addons/loaders/GLTFLoader.js'),import('@pixiv/three-vrm')
  ]);
  const manager=new T.LoadingManager();
  manager.setURLModifier(url=>{
    if(!/^(blob:|data:)/.test(url)) throw Error('外部ファイルは読み込めません。');
    return url;
  });
  const loader=new GLTFLoader(manager);
  loader.register(parser=>new VRMLoaderPlugin(parser));
  let model;
  try {model=await loader.parseAsync(buffer,'');}
  catch {throw Error('VRM を読み込めません。書き出し設定を確認してください。');}
  const vrm=model.userData.vrm;
  if(!vrm?.humanoid) {
    VRMUtils.deepDispose(model.scene);
    throw Error('人型のボーンが見つかりません。');
  }
  const body=vrm.scene;
  const get=name=>vrm.humanoid.getNormalizedBoneNode(name);
  const bones=['hips','spine','chest','head'];
  for(const side of ['left','right']) for(const suffix of ['UpperArm','LowerArm','Hand','UpperLeg','LowerLeg','Foot'])
    bones.push(side+suffix);
  const b=Object.fromEntries(bones.map(name=>[name,get(name)]));
  const dispose=()=>{body.removeFromParent();VRMUtils.deepDispose(body);};
  if(bones.some(name=>!b[name] && name!=='chest')) {
    dispose();
    throw Error('アバターに必要な関節が不足しています。');
  }
  const headHeight=b.head.getWorldPosition(vec()).y;
  if(!Number.isFinite(headHeight) || headHeight<.01) {
    dispose();
    throw Error('モデルの高さを取得できません。');
  }
  const scale=1.634/headHeight;
  // Normalised joints are in the source rig's axes. VRM 1 faces +Z, VRM 0 faces -Z.
  const flip=vrm.meta.metaVersion!=='0';
  if(flip) body.rotation.y=PI;
  body.scale.setScalar(scale);
  body.traverse(o=>{if(o.isMesh){o.frustumCulled=false;o.castShadow=true;}});
  for(const finger of ['Index','Middle','Ring','Little']) {
    for(const joint of ['Proximal','Intermediate','Distal']) {
      const bone=get('right'+finger+joint);
      if(bone) bone.rotation.z=flip?1.06:-1.06;
    }
  }
  return {body,b,vrm,scale,flip,dispose};
}

export function createHero() {
  const root = new T.Group();
  const original=makeBody();
  root.add(original.body);
  const scarf=[false,true].map(short=>makeScarf(original.body,original.clothMat,short));
  const sword=katana(root,original.clothMat);
  const trail=bladeTrace(root);
  const right=quat(0,0,-PI/2),left=quat(0,0,PI/2);
  let rig=original, tick=0, stride=0, run=0, request=0, fresh=true, previous='idle';
  let grip=quat();
  const local = (node,x=0,y=0,z=0) => root.worldToLocal(node.localToWorld(vec(x,y,z)));

  function update(dt=0,state={}) {
    if(state.frozen && !fresh) return;
    dt=clamp(dt,0,.08);
    tick+=dt;
    const {action='idle',phase=0,combo=0,air=false}=state;
    const {b,body,vrm,flip}=rig;
    const speed=clamp(state.speed||0,0,1);
    run=lerp(run,speed,fresh?1:1-Math.exp(-dt*15));
    stride+=dt*(8+7*run);
    const p=clamp(phase,0,1);
    const slash=action==='slash',launch=action==='launch';
    const attack=slash||launch;
    const cut=attack ? smoothstep(p,0,.16)*(1-smoothstep(p,.74,1)) : 0;
    const swing=smoothstep(p,.12,.66);
    const reverse=combo%3===1;
    const sweep=(1-2*swing)*(reverse?-1:1);
    const dash=action==='dash'?sin(PI*p)**.49:0;
    const hurt=action==='hurt'?sin(PI*p):0;
    const inAir=air?1:0;
    const breath=sin(tick*2.7);
    const gait=sin(stride);
    const twist=lerp(.18-.2*gait*run,launch?-.6+.91*swing:-.81*sweep,cut);
    const lean=-.05-.3*run-.39*dash-.09*cut+.5*hurt+.028*breath;
    const w=fresh?1:1-Math.exp(-dt*(attack || previous==='slash'||previous==='launch'?55:23));
    function pose(name,q) {
      if(!b[name]) return;
      if(vrm) {
        // The built-in rig has hanging arms. VRM starts in a T-pose.
        const rest=name.startsWith('right')?right:left;
        if(name.endsWith('UpperArm')) q.multiply(rest);
        else if(name.endsWith('LowerArm')||name.endsWith('Hand'))
          q.premultiply(rest.clone().invert()).multiply(rest);
        if(flip) {q.x*=-1;q.z*=-1;}
      }
      b[name].quaternion.slerp(q,w);
    }
    pose('hips',quat(0,.32*twist+.15*gait*run,.018*breath+.036*run*gait));
    const upper=quat(.64*lean,.36*twist,.03*run*gait-.105*sweep*cut);
    const chest=quat(.36*lean,.32*twist,.17*hurt);
    if(!b.chest) upper.multiply(chest);
    pose('spine',upper);
    pose('chest',chest);
    pose('head',quat(-.69*lean+.018*breath,-.8*twist,.032*sin(tick*1.5)+.23*hurt));

    // Opposed knee drives and quicker heel recovery on the airborne half of the stride.
    for(const s of [-1,1]) {
      const name=s===1?'right':'left';
      const recover=Math.max(0,-s*cos(stride));
      const drive=s*gait;
      const still=.14-s*.19+.09*cut;
      let thigh=lerp(still,.27+.79*drive,run);
      let knee=lerp(-.27-.13*cut,-.33-.95*recover,run);
      thigh=lerp(thigh,s===1?.98:-.31,dash);
      knee=lerp(knee,s===1?-1.26:-.31,dash);
      if(air){thigh=s===1?-.07:1.02;knee=s===1?-.68:-1.25;}
      pose(name+'UpperLeg',quat(thigh+.13*hurt,-s*.08,s*(.155-.095*run+.13*cut)));
      pose(name+'LowerLeg',quat(knee-.19*hurt));
      pose(name+'Foot',quat(-(thigh+knee)*.73+run*(.11-.67*recover)-.27*inAir,0,-s*.075));
    }
    // Follow the supporting shoe, so the feet do not slide vertically on pose changes.
    body.position.y=0;
    let floor=Infinity;
    for(const foot of [b.leftFoot,b.rightFoot]) {
      for(const z of [-.16,.056]) {
        const y=vrm?local(foot,0,0,0).y-.092:local(foot,0,-.102,z).y;
        floor=Math.min(floor,y);
      }
    }
    body.position.y=air?-.08:clamp(-floor,-.23,.1);

    // Off hand counterbalances the slash. The sword arm tracks the arc of the cut.
    pose('leftUpperArm',quat(lerp(-.17+run*(.67*gait-.29),-.61-.34*sweep,cut)-.42*dash,
      -.16*cut,-.21-.13*run-.55*cut-.42*hurt));
    pose('leftLowerArm',quat(.39+run*(.68+.23*gait)+.41*cut+.52*dash));
    pose('leftHand',quat(.19,0,-.16));
    const shoulder=quat(-.29-run*(.22+.22*gait)-.41*dash+.2*hurt,0,.29+.14*run+.47*hurt);
    const elbow=quat(.47+.16*run,-.05,.059);
    const attackYaw=launch?.51-.73*swing:1.02*sweep+.22;
    const attackLift=launch?.6+1.79*swing:1.47+(combo%3===2?.15:.51*sweep);
    shoulder.slerp(quat(attackLift-.28,-attackYaw,.12),cut);
    elbow.slerp(quat(.32+.34*(1-swing),.34-.41*sweep,-.11),cut);
    pose('rightUpperArm',shoulder);
    pose('rightLowerArm',elbow);
    pose('rightHand',quat(.1,0,.03));
    vrm?.update(dt);

    // Keep the grip at the palm, independent of the model's bind pose and scale.
    const hand=vrm?local(b.rightHand,flip?-.063:.063,0,0):local(b.rightHand,0,-.059,0);
    sword.position.copy(hand);
    const bladeYaw=launch?1.44-1.62*swing:1.78*sweep;
    const bladeLift=launch?-.38+1.93*swing:combo%3===2?.07:.59*sweep;
    const yaw=lerp(2.19+.26*run+.22*dash,bladeYaw,cut);
    const elevation=lerp(-.39+.02*breath+.16*run+.34*dash+.42*hurt,bladeLift,cut);
    const aim=vec(sin(yaw)*cos(elevation),sin(elevation),-cos(yaw)*cos(elevation));
    const target=new T.Quaternion().setFromUnitVectors(up,aim).multiply(quat(0,.27+.82*cut));
    grip.slerp(target,w);
    sword.quaternion.copy(grip);
    trail(sword,attack&&p>.12&&p<.69,dt);
    if(!vrm) {
      const knot=body.worldToLocal(b.chest.localToWorld(vec(-.023,.25,.116)));
      for(const stream of scarf) stream(knot,tick,run,Math.max(dash,cut));
    }
    previous=action;
    fresh=false;
  }

  function swap(next) {
    rig.dispose?.();
    original.body.visible=next===original;
    rig=next;
    if(next!==original) root.add(next.body);
    fresh=true;
    run=0;
    update(0);
  }
  async function loadVRM(file) {
    const version=++request;
    const avatar=await readAvatar(file);
    if(version!==request) {
      avatar.dispose();
      return;
    }
    swap(avatar);
  }
  function reset() {
    ++request;
    swap(original);
  }
  update(0);
  return {root,update,loadVRM,reset};
}
