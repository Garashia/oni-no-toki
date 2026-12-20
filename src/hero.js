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
      varying vec3 N,V,C,P;
      void main() {
        vec4 p = modelViewMatrix * vec4(position,1.);
        V = -p.xyz;
        N = normalMatrix * normal;
        C = color;
        P = position;
        gl_Position = projectionMatrix * p;
      }`,
    fragmentShader:`
      varying vec3 N,V,C,P;
      void main() {
        vec3 n = normalize(N);
        if (!gl_FrontFacing) n = -n;
        float light = dot(n,vec3(-.56,.78,.29));
        vec3 fill = mix(vec3(.40,.46,.68),vec3(.89,.9,1.),smoothstep(-.15,.05,light));
        fill += vec3(.2,.17,.12)*smoothstep(.68,.76,light);
        vec3 eye = normalize(V);
        float rim = pow(1.-clamp(dot(n,eye),0.,1.),3.);
        vec3 edge = mix(vec3(.22,.66,1.),vec3(1.,.025,.07),smoothstep(-.25,.25,n.x));
        vec3 col = C*fill + edge*rim*.54;
        col.r += max(0.,C.r-C.b)*.45;
        // Hair sheen and cool glints from the wet fabric and brass trim.
        float hair = smoothstep(.51,.80,C.b)*smoothstep(.42,.77,C.r);
        float shine = dot(n,normalize(eye+vec3(-.44,.8,.33)));
        float wet = pow(max(shine,0.),32.);
        float satin = pow(max(shine,0.),9.);
        float band = 1.-smoothstep(.025,.14,abs(n.y-.37+P.x*.4));
        col += vec3(.15,.23,.39)*(wet*.35+satin*.095)*(1.-hair);
        col += hair*(vec3(.19,.16,.14)*band+vec3(.1,.14,.25)*satin);
        col += vec3(.86,.52,.19)*wet*smoothstep(.13,.36,C.g-C.b);
        col += edge*.13*smoothstep(.49,.82,rim);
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
    p.grid(9,2,(u,v)=>{
      const x=.013+.071*u;
      p.add(x*s,-.017+.021*u+(.024*v-.017)*sin(PI*u),-.129+.019*u*u,v===1?0xd7e0fe:ivory);
    });
    for(const [r,z,col] of [[.013,-.131,0x500821],[.0105,-.132,neon],[.0055,-.133,ink]]) {
      p.grid(14,1,(u,v)=>p.add(s*.042+r*sin(PI*2*u)*v,-.011+r*cos(PI*2*u)*v,z,col));
    }
    p.block(s*.036,-.006,-.134,.006,.006,.001,ivory);
    p.line([s*.014,-.012,-.131],[s*.044,.002,-.133],.003,ink);
    p.line([s*.044,.002,-.133],[s*.087,.011,-.117],.005,ink);
    p.line([s*.076,.009,-.119],[s*.098,.019,-.1],.003,ink);
    p.line([s*.018,.016,-.121],[s*.077,.03,-.105],.003,ink);
  }
  // Silver bob. Each tapered lock follows the skull, then turns outward at its tip.
  p.hairStart=p.p.length/3;
  p.shape(0xd6dfec,[[.04,.132,.134,.01],[.108,.116,.121,.009],[.153,.074,.079],[.168,0]],28);
  for(let k=0;k<28;k++) {
    const angle=(k-14)*PI/14;
    const front=Math.abs(angle)>2.14;
    const side=Math.abs(angle)>1.22;
    const tip=(front ? .034 : side ? -.153 : -.135) + .026*sin(k*4.85);
    const tint=[0xf6f8ff,0xdce5ff,ivory,0xc2cde9][k%4];
    p.grid(4,9,(u,v) => {
      const h=1-v;
      const a=angle+(u-.5)*.38*Math.min(v*4+.015,1)+.14*h*h+.08*sin(k*4)*h;
      const rad= Math.sin(Math.min(h*2.76,1.56)) * (.137+.012*sin(PI*u)+.004*sin(k*2)) + h**6*(front?0:.025);
      const y=.167+(tip-.167)*(1-cos(PI*.5*h));
      const color = v<.15?0x7f8fb6 : v<.25?0xbbc6e2 : v>.45&&v<.65 ? ivory : tint;
      p.add(rad*sin(a),y,.008+rad*1.07*cos(a),color);
    });
  }
  for(const s of [-1,1])for(let j=0;j<4;j++) {
    // Tapered side pieces framing the face.
    p.grid(3,9,(u,v)=>{
      const x=.062+j*.013+v*(.018+j*.004)+.019*sin(v*PI);
      const w=(u-.5)*.043*sin(v*PI)**.73;
      p.add(s*(x+w),.136-v*(.237-.016*j),-.132+.018*j+.05*(v-.44)**2+.016*w+.096*(1-v)**3,
        u===0?0x9aa9c9:v>.8?0xc3cce5:ivory);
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
  const sculpt=sculptHead();
  const hair=sculpt.mount(head,clothMat).geometry.attributes.position;
  const fixed=hair.array.slice(),start=sculpt.hairStart;
  hair.setUsage(T.DynamicDrawUsage);
  function flutter(time,wind,twist) {
    for(let i=start;i<hair.count;i++) {
      const x=fixed[i*3],y=fixed[i*3+1],z=fixed[i*3+2];
      const free=clamp((.104-y)*4.4,0,1)**2;
      const wave=sin(time*5+x*14+z*8);
      hair.setXYZ(i,x+free*(.015*wave-.024*wind-.057*twist),
        y+free*(.026*wind+.008*wave+.034*Math.abs(twist)),z+free*(.032*wind+.018*wave));
    }
    hair.needsUpdate=true;
  }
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
    jacket.line([s*.147,.17,.079],[s*.072,-.053,.101],.008,ink);
    jacket.line([s*.14,.18,.082],[s*.068,-.061,.106],.003,brass);
    jacket.line([s*.057,-.01,.112],[s*.172,.018,.065],.0035,crimson);
    for(let i=0;i<3;i++) jacket.block(s*(.13+i*.019),.174,.081-i*.012,.012,.018,.012,brass,.26*s);
    jacket.line([s*.142,.162,-.091],[s*.094,.059,-.145],.011,ink);
    jacket.line([s*.088,.037,-.148],[s*.043,-.03,-.121],.004,brass);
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
  return {body,b,clothMat,flutter};
}

function katana(parent,material) {
  const sword = new T.Group();
  parent.add(sword);
  const metal=new Part();
  metal.shape(ink,[[-.225,0],[-.223,.024, .024,0,brass],[-.197,.023],[-.186,.021],[.082,.021],[.094,.024,.024,0,brass],[.104,.024]]);
  for(let i=0;i<11;i++) {
    const y=-.194+.024*i;
    for(const s of [-1,1])metal.grid(12,1,(u,v)=>{
      const a=u*2*PI;
      metal.add(.023*sin(a),y+.013*sin(2*a)*s+.006*v,.023*cos(a),s===1?scarlet:0x953241);
    });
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
    for(const face of [-1,1]) blade.grid(7,28,(u,v,i,j) => {
      const y=.155+1.305*v;
      const w=(.074-.021*v)*(1-smoothstep(v,.93,1));
      const x=-.071*y*y + (u-.5)*w*width+.002*sin(v*31)*(i===5);
      const tint=[0x5f1226,0xff7078,0xa30723,0xf81539,0xff2934,0xff9e8f,ivory,0xfff3c4][i];
      blade.add(x,y,face*.015*width*sin(u*PI)*(j===28?0:1),color||tint);
    });
    const mesh=blade.mount(sword,material);
    mesh.castShadow=!color;
  };
  const edge=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,toneMapped:false});
  shape(1,null,edge);
  const blade=sword.children.at(-1).geometry.attributes.color;
  const steel=blade.array.slice();
  blade.setUsage(T.DynamicDrawUsage);
  for(const width of [1.8,3.2]) shape(width,scarlet,new T.MeshBasicMaterial({
    vertexColors:true,side:T.DoubleSide,toneMapped:false,transparent:true,opacity:.32/width,
    blending:T.AdditiveBlending,depthWrite:false,forceSinglePass:true
  }));
  sword.userData.shine=(time,hit)=>{
    const sweep=(time*.48)%1.54-.23;
    for(let i=0;i<blade.count;i++) {
      const v=Math.floor(i/8)%29/28;
      const a=clamp(1-Math.abs(sweep-v-.006*(i%8))*12,0,1)**2+.56*hit;
      blade.setXYZ(i,steel[i*3]+a,steel[i*3+1]+.92*a,steel[i*3+2]+.88*a);
    }
    blade.needsUpdate=true;
    sword.children.at(-1).material.opacity=.095+.24*hit;
  };
  return sword;
}

// Split jacket vents pivot at the belt. The lining is visible on hard turns.
function makeCoat(parent,material) {
  const p=new Part();
  const palette=[0xd4a465,ink,cloth,0x242038,charcoal,ink,crimson,scarlet];
  for(let side=0;side<2;side++)p.grid(7,10,(u,v,i,j)=>{
    p.add(0,0,0,j===9?crimson:j===10?brass:palette[i]);
  });
  const coat=p.mount(parent,material);
  coat.frustumCulled=false;
  const g=coat.geometry,points=g.attributes.position;
  points.setUsage(T.DynamicDrawUsage);
  const point=vec();
  return (hips,t,run,swirl,ground)=>{
    for(let side=0;side<2;side++)for(let j=0;j<=10;j++) {
      const s=side?1:-1, u=j*.1;
      const wave=sin(t*5+u*6+s*.83);
      for(let i=0;i<8;i++) {
        const v=[0,.027,.23,.48,.73,.90,.95,1][i];
        const length=u*(.27+.125*(1-v)+.075*(1-side));
        const x=s*(.014+.161*v+u*(.04+.055*v+wave*.024))+.24*swirl*u;
        const z=.128-.086*v*v+length*(.33+.14*wave+.71*run+.43*Math.abs(swirl));
        const y=.064-length*(.98-.36*run-.3*Math.abs(swirl))-.013*sin(v*8+u*3);
        point.set(x,y,z).applyQuaternion(hips.quaternion).add(hips.position);
        points.setXYZ(side*88+j*8+i,point.x,Math.max(ground+.013,point.y),point.z);
      }
    }
    points.needsUpdate=true;
    g.computeVertexNormals();
  };
}

function makeScarf(parent,material,short) {
  const p=new Part(), n=24;
  p.grid(4,n,(u,v,i) => p.add(0,0,0,[crimson,scarlet,neon,scarlet,0xe70727][i]));
  const mesh=p.mount(parent,material);
  mesh.frustumCulled=false;
  const g=mesh.geometry;
  const points=g.attributes.position;
  points.setUsage(T.DynamicDrawUsage);
  return (base,t,run,burst,ground,turn) => {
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
        const angle=sin(turn*.5)*(2.74-2.13*u);
        const dx=x-base.x+width*sin(twist),dz=z-base.z+width*sin(twist)+.016*sin(i*PI/4);
        const spread=smoothstep(ground,.22,.78);
        points.setXYZ(j*5+i,base.x+dx*cos(angle)+dz*sin(angle),
          Math.max(ground+.014+.004*i,y+width*cos(twist)),base.z+dz*cos(angle)-dx*sin(angle)+spread*width);
      }
    }
    points.needsUpdate=true;
    g.computeVertexNormals();
  };
}

// Sample the four blade rails independently so fast cuts remain curved even
// when a low refresh rate leaves only a handful of frames during the swing.
function bladeTrace(parent) {
  const samples=9, subdivisions=4, n=(samples-1)*subdivisions, p=new Part();
  const rails=[.32,.81,1.32,1.46].map(height=>({
    height,curve:new T.CatmullRomCurve3(Array.from({length:samples},()=>vec()),false,'catmullrom',.5)
  }));
  p.grid(3,n,(u,v) => p.add(0,0,0,ivory));
  const mesh=p.mount(parent,new T.MeshBasicMaterial({
    vertexColors:true,transparent:true,toneMapped:false,depthWrite:false,side:T.DoubleSide,
    blending:T.AdditiveBlending,forceSinglePass:true
  }));
  mesh.frustumCulled=false;
  mesh.visible=false;
  const points=mesh.geometry.attributes.position;
  const color=new T.BufferAttribute(new Float32Array(points.count*4),4);
  mesh.geometry.setAttribute('color',color);
  const sample=vec(),strength=[0,.065,.48,.78];
  let moving=false;
  return (sword,active,dt) => {
    if(!active) {
      moving=false;
      mesh.material.opacity*=Math.exp(-dt*26);
      if(mesh.material.opacity<.035)mesh.visible=false;
      return;
    }
    mesh.material.opacity=1;
    mesh.visible=true;
    for(let i=0;i<4;i++) {
      const {height:h,curve}=rails[i];
      const history=curve.points;
      const head=history.pop();
      head.set(-.071*h*h,h,0).applyQuaternion(sword.quaternion).add(sword.position);
      if(!moving) for(const point of history)point.copy(head);
      history.unshift(head);
      for(let j=0;j<=n;j++) {
        const v=j/n, index=j*4+i;
        curve.getPoint(v,sample);
        points.setXYZ(index,sample.x,sample.y,sample.z);
        const alpha=strength[i]*(1-v)**1.4*Math.exp(-v*dt*58);
        color.setXYZW(index,1,i===3?.67:.028,i===3?.57:.13,alpha);
      }
    }
    moving=true;
    points.needsUpdate=color.needsUpdate=true;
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
  const coat=makeCoat(original.body,original.clothMat);
  const sword=katana(root,original.clothMat);
  const trail=bladeTrace(root);
  const right=quat(0,0,-PI/2),left=quat(0,0,PI/2);
  let rig=original, tick=0, stride=0, run=0, request=0, fresh=true;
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
    const slash=action==='slash',launch=action==='launch',attack=slash||launch;
    const spin=slash && combo%3===2, cross=slash && combo%3===1;
    const falling=action==='fall', grounded=action==='down', rising=action==='rise';
    const knocked=falling||grounded||rising;
    const step=(from,to)=>smoothstep(p,from,to);
    const pulse=(from,peak,to)=>step(from,peak)*(1-step(peak,to));
    const breath=sin(tick*2.7), gait=sin(stride);
    const dash=action==='dash'?sin(PI*p)**.49:0;
    const hurt=action==='hurt'?pulse(0,.16,.81):0;
    const recoil=action==='hurt'?pulse(.24,.65,1):0;

    // The centre of the arc is the simulation's contact frame. The body leads
    // the blade into each strike, then the wrist follows through on its own.
    const peak=spin?.45:.32;
    // The first slash finishes in a low left guard. The cross-cut picks up
    // at that guard and lifts the blade across the body before striking.
    const prep=step(0,.145);
    const cut=attack?(cross?.91+.09*prep:prep)*(1-(launch||cross||spin?1:.09)*step(.68,1)):0;
    const swing=step(peak-.18,peak+.18);
    const impact=attack?pulse(peak-.17,peak,peak+.27):0;
    const wind=attack?pulse(0,peak-.17,peak+.01):0;
    const follow=attack?pulse(peak,peak+.26,1):0;
    const sweep=(1-2*swing)*(cross?-1:1);
    const turn=spin?PI*2*(1.055*step(.035,.48)-.055*step(.48,.86)):0;
    const twist=lerp(.18-.2*gait*run,
      launch?-.72+1.18*swing:spin?-.71+.92*swing:-.92*sweep,cut)+.54*hurt;
    const lean=-.05-.3*run-.39*dash+.028*breath+.56*hurt-.48*recoil
      -(launch?.54*wind-.27*follow:.16*wind+.38*impact+.27*follow)-.14*Number(spin)*cut;

    // Falling pivots around the hip. At 68% of the fall the shoulders land,
    // then knees and head rebound. The rise plants a boot before pushing up.
    const floorPose=falling?step(0,.12):grounded?1:rising?1-step(.66,1):0;
    const drop=falling?clamp(p/.68,0,1):1;
    const roll=rising?step(.04,.62):0;
    const kick=falling?pulse(.05,.4,.77):0;
    const bounce=falling?pulse(.68,.78,.98):0;
    const tuck=rising?pulse(0,.44,.88):0;
    const push=rising?pulse(.28,.64,1):0;
    const pitch=1.55*(.14*drop+.86*drop*drop)*(1-roll)-.045*bounce;
    const lift=falling && p<.68?.165*sin(PI*drop):0;
    const fallTwist=.29*(1-roll);
    // Keep decisive contact poses on their keyframes even at lower frame rates.
    const w=fresh || attack || knocked || action==='hurt'?1:1-Math.exp(-dt*25);
    function pose(name,q,knock) {
      if(!b[name]) return;
      if(knock && floorPose>0)q.slerp(knock,floorPose);
      if(vrm) {
        const rest=name.startsWith('right')?right:left;
        if(name.endsWith('UpperArm')) q.multiply(rest);
        else if(name.endsWith('LowerArm')||name.endsWith('Hand'))
          q.premultiply(rest.clone().invert()).multiply(rest);
        if(flip) {q.x*=-1;q.z*=-1;}
      }
      b[name].quaternion.slerp(q,w);
    }

    const downHip=quat(pitch,fallTwist,.05*kick).premultiply(quat(0,0,-.09*(1-roll)));
    const bank=.055*run*gait-.17*sweep*cut-.21*hurt+.14*recoil;
    pose('hips',quat(0,turn+.38*twist+.15*gait*run,.018*breath+.036*run*gait),downHip);
    const upper=quat(.64*lean,.32*twist,bank);
    const chest=quat(.36*lean,.30*twist,.06*hurt);
    const downUpper=quat(.19*kick-.05*bounce-.48*tuck-.36*push,.16*kick,-.075*tuck);
    const downChest=quat(.022*breath-.06*bounce-.38*tuck-.18*push,-.2*tuck,.08*kick);
    if(!b.chest) {upper.multiply(chest);downUpper.multiply(downChest);}
    pose('spine',upper,downUpper);
    pose('chest',chest,downChest);
    pose('head',quat(-.67*lean+.018*breath+.23*hurt,-.76*twist,.032*sin(tick*1.5)+.33*hurt),
      quat(-.07+.26*kick-.26*bounce-.42*tuck+.44*push,.46-.55*roll,.13*(1-roll)));

    for(const s of [-1,1]) {
      const name=s===1?'right':'left';
      const recover=Math.max(0,-s*cos(stride));
      const drive=s*gait;
      const lead=(cross?-s:s)===1;
      let thigh=lerp(.14-s*.19,.27+.79*drive,run);
      let knee=lerp(-.27,-.33-.95*recover,run);
      // The supporting knee absorbs the dive, the trailing foot turns outward.
      const bend=launch?.99*wind+.21*impact:spin?.77*cut:.42*cut+.45*impact;
      thigh=lerp(thigh,lead?.33+bend:-.11+.17*bend,cut);
      knee=lerp(knee,lead?-.63-.58*bend:-.3-.35*bend,cut);
      thigh=lerp(thigh,s===1?.98:-.31,dash);
      knee=lerp(knee,s===1?-1.26:-.31,dash);
      if(air){thigh=s===1?-.07+.29*cut:1.02;knee=s===1?-.68:-1.25;}
      const raised=s===1;
      const fallenThigh=(raised?.53:.17)+(raised?.64:.31)*kick+.14*bounce+(raised?.72:1.08)*tuck+.44*push;
      const fallenKnee=(raised?-1.02:-.31)-.31*kick-.22*bounce-(raised?.78:1.46)*tuck-.43*push;
      pose(name+'UpperLeg',quat(thigh+.23*hurt+.21*recoil,-s*(.08+.24*cut),s*(.155-.095*run+.16*cut)),
        quat(fallenThigh,-s*.17,s*(raised?.33:.2)));
      pose(name+'LowerLeg',quat(knee-.31*hurt-.45*recoil),quat(fallenKnee));
      pose(name+'Foot',quat(-(thigh+knee)*.81+run*(.11-.67*recover)-(air?.27:0),0,-s*.075),
        quat(-.09+.47*push+.22*tuck,0,-s*.18));
    }

    // The free hand counterbalances wide cuts and braces during recovery.
    pose('leftUpperArm',quat(lerp(-.17+run*(.67*gait-.29),-.61-.34*sweep,cut)-.42*dash+.49*hurt,
      -.16*cut,-.21-.13*run-(spin?1.11:.55)*cut-.94*hurt),
      quat(.24+.85*kick+.08*bounce-.74*tuck+.7*push,-.13,-.73-.56*kick+.4*push));
    pose('leftLowerArm',quat(.39+run*(.68+.23*gait)+.41*cut+.52*dash+.88*recoil),
      quat(.43+.54*kick+.37*tuck));
    pose('leftHand',quat(.19,0,-.16),quat(.05+.79*push));
    const shoulder=quat(-.29-run*(.22+.22*gait)-.41*dash+.58*hurt,0,.29+.14*run+.96*hurt);
    const elbow=quat(.47+.16*run+.45*recoil,-.05,.059);
    const attackYaw=launch?.48-.72*swing:spin?1.38-1.24*step(.11,.53):.93*sweep+.19;
    const attackLift=launch?.39+2.27*swing:spin?1.27+.18*impact:cross?.8+1.50*prep-1.68*swing:1.46+.66*(1-2*swing);
    shoulder.slerp(quat(attackLift-.22,-attackYaw,.11),cut);
    elbow.slerp(quat(.28+.64*wind+.27*follow,.13-.34*sweep,-.11),cut);
    pose('rightUpperArm',shoulder,quat(.12+.54*kick+.15*bounce+.13*push,.05,1.17+.36*kick-.41*push));
    pose('rightLowerArm',elbow,quat(.06+.39*kick+.21*push,-.1,.14));
    pose('rightHand',quat(.1-.23*impact,0,.03-.27*wind),quat(.1,0,-.18));

    // Solve ground contact after the entire pose, on either kind of rig.
    body.position.set(.07*cut*sweep-.09*hurt,0,.1*hurt-.16*impact+.08*wind+.12*floorPose);
    let floor=Infinity;
    for(const foot of [b.leftFoot,b.rightFoot]) {
      for(const z of [-.16,.056]) {
        const y=vrm?local(foot).y-.092:local(foot,0,-.102,z).y;
        floor=Math.min(floor,y);
      }
    }
    if(knocked) {
      for(const [key,radius] of [['head',.167],['hips',.125],['chest',.137],
        ['leftUpperArm',.08],['rightUpperArm',.08],['leftLowerArm',.07],['rightLowerArm',.07],
        ['leftHand',.076],['rightHand',.096]]) {
        if(b[key])floor=Math.min(floor,local(b[key]).y-radius);
      }
    }
    body.position.y=air && !knocked ? -.08 : clamp(-floor,-1.25,.14)+lift;
    vrm?.update(dt);

    const hand=vrm?local(b.rightHand,flip?-.063:.063,0,0):local(b.rightHand,0,-.059,0);
    sword.position.copy(hand);
    const bladeYaw=launch?.79-1.6*swing:spin?1.87-1.63*step(.04,.4)-1.22*follow:1.78*sweep;
    const bladeLift=launch?-.57+1.62*swing+.59*step(.32,.56):spin?-.11+.25*swing:cross?-.79+1.73*prep-1.88*swing:.79*(1-2*swing);
    const stanceYaw=2.19+.26*run+.22*dash;
    const yaw=lerp(lerp(stanceYaw,bladeYaw,cut)-turn,.84+.83*kick+.43*tuck,floorPose);
    const elev=lerp(lerp(-.39+.02*breath+.16*run+.34*dash+.65*hurt,bladeLift,cut),
      -.18+.72*kick+.12*bounce-.21*push,floorPose);
    // Lift the cutting edge at the end of a low slash rather than clipping it through the street.
    const elevation=Math.max(elev,Math.asin(clamp((.13-.10*floorPose-hand.y)/1.46,-.93,.12)));
    const aim=vec(sin(yaw)*cos(elevation),sin(elevation),-cos(yaw)*cos(elevation));
    const target=new T.Quaternion().setFromUnitVectors(up,aim).multiply(quat(0,.27+.82*cut-.9*floorPose));
    grip.slerp(target,w);
    sword.quaternion.copy(grip);
    sword.userData.shine(tick,impact);
    trail(sword,attack && p>(spin?.16:.10) && p<(spin?.7:.55),dt);
    if(!vrm) {
      const knot=body.worldToLocal(b.chest.localToWorld(vec(-.023,.25,.116)));
      const swirl=spin?sin(turn*.5):cut*sweep*.63;
      coat(b.hips,tick,run,swirl,-body.position.y);
      original.flutter(tick,run,swirl);
      for(const stream of scarf) stream(knot,tick,run,Math.max(dash,cut,kick),-body.position.y,turn);
    }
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
