// CPU path for browsers that have Canvas 2D but no WebGL 2. Only the actor's
// on-screen rectangle gets a depth buffer. The scene draws actors far to near.
import { Matrix4, AdditiveBlending, BackSide } from 'three';

const geometryCache = new WeakMap(), textureCache = new WeakMap();
const palettes = new WeakMap(), view = new Matrix4(), temp = new Matrix4();
const srgb = new Float32Array(4097);
for (let i=0;i<=4096;i++) {
  const x=i/4096;
  srgb[i]=255*(x<.0031308 ? x*12.92 : 1.055*Math.pow(x,1/2.4)-.055);
}
function channel(x) {
  // Factors above one are used by the oni's damage flash.
  return x>1 ? 255*Math.sqrt(x) : srgb[Math.max(0,Math.round(x*4096))];
}

function texture(map) {
  const image=map?.image;
  if(!image?.width || !image.height) return null;
  if(textureCache.has(image)) return textureCache.get(image);
  let result=null;
  try {
    const scale=Math.min(1,1024/Math.max(image.width,image.height));
    const el=document.createElement('canvas');
    const w=el.width=Math.max(1,Math.round(image.width*scale));
    const h=el.height=Math.max(1,Math.round(image.height*scale));
    const ctx=el.getContext('2d',{willReadFrequently:true});
    ctx.drawImage(image,0,0,w,h);
    result={w,h,rgba:ctx.getImageData(0,0,w,h).data};
  } catch { /* If the browser cannot read the source, use the base colour. */ }
  textureCache.set(image,result);
  return result;
}

// VRM material primitives often share an entire vertex stream. Compact each
// index list once, so a small lock of hair doesn't skin the whole head again.
function batch(g) {
  let data=geometryCache.get(g);
  if(data) return data;
  const src=g.index?.array;
  const order=src ? Uint32Array.from(new Set(src)) :
    Uint32Array.from({length:g.attributes.position.count},(_,i)=>i);
  let tris=order;
  if(src) {
    const indices=new Map();
    for(let i=0;i<order.length;i++) indices.set(order[i],i);
    tris=Uint32Array.from(src,i=>indices.get(i));
  }
  // x, y, reciprocal depth, r, g, b, alpha, u, v
  data={order,tris,p:new Float32Array(order.length*9)};
  geometryCache.set(g,data);
  return data;
}

let pass=0;
function bonesFor(mesh) {
  const skel=mesh.skeleton;
  let pal=palettes.get(skel);
  if(!pal) {
    pal={pass:0,matrices:new Float32Array(skel.bones.length*16)};
    palettes.set(skel,pal);
  }
  if(pal.pass!==pass || !pal.bind.equals(mesh.bindMatrix)) {
    skel.update();
    pal.pass=pass;
    pal.bind=mesh.bindMatrix;
    view.multiply(mesh.bindMatrixInverse);
    for(let i=0;i<skel.bones.length;i++) {
      temp.fromArray(skel.boneMatrices,i*16).premultiply(view).multiply(mesh.bindMatrix);
      temp.toArray(pal.matrices,i*16);
    }
  }
  return pal.matrices;
}

function project(mesh,mat,camera,bounds) {
  const {order,p,tris}=batch(mesh.geometry);
  const {position,normal,color,uv,skinIndex,skinWeight}=mesh.geometry.attributes;
  const pr=camera.projectionMatrix.elements;
  view.multiplyMatrices(camera.matrixWorldInverse,mesh.matrixWorld);
  const skin=mesh.isSkinnedMesh && skinIndex && skinWeight;
  const m=skin ? bonesFor(mesh) : view.elements;
  const r=mat.color?.r??1, g=mat.color?.g??1, b=mat.color?.b??1;
  const toon=normal && !mat.isMeshBasicMaterial && !mat.isMToonMaterial;
  const tex=uv && texture(mat.map);
  const hasColor=mat.vertexColors && color;
  const flat=hasColor && !toon && !tex;
  const fx=bounds.hw*pr[0], fy=bounds.hh*pr[5];
  const ox=bounds.hw*(1-pr[8]), oy=bounds.hh*(1+pr[9]);
  const wx=tex?.w??0, wy=tex?.h??0;
  let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;
  for(let k=0;k<order.length;k++) {
    const i=order[k],j=k*9;
    const x=position.getX(i), y=position.getY(i), z=position.getZ(i);
    let xx=0,yy=0,zz=0, nx=0,ny=0,nz=0;
    const a=normal?.getX(i)??0, d=normal?.getY(i)??0, c=normal?.getZ(i)??0;
    for(let n=0;n<(skin?4:1);n++) {
      const weight=skin ? skinWeight.getComponent(i,n) : 1;
      if(!weight) continue;
      const q=skin ? skinIndex.getComponent(i,n)*16 : 0;
      xx+=(m[q]*x+m[q+4]*y+m[q+8]*z+m[q+12])*weight;
      yy+=(m[q+1]*x+m[q+5]*y+m[q+9]*z+m[q+13])*weight;
      zz-=(m[q+2]*x+m[q+6]*y+m[q+10]*z+m[q+14])*weight;
      if(normal && !flat) {
        nx+=(m[q]*a+m[q+4]*d+m[q+8]*c)*weight;
        ny+=(m[q+1]*a+m[q+5]*d+m[q+9]*c)*weight;
        nz+=(m[q+2]*a+m[q+6]*d+m[q+10]*c)*weight;
      }
    }
    if(!(zz>=camera.near && zz<=camera.far)) {p[j+2]=0;continue;}
    const inv=1/zz;
    const sx=ox+xx*inv*fx, sy=oy-yy*inv*fy;
    p[j]=sx; p[j+1]=sy; p[j+2]=inv;
    if(sx<x0)x0=sx;if(sx>x1)x1=sx;if(sy<y0)y0=sy;if(sy>y1)y1=sy;
    let cr=r,cg=g,cb=b;
    if(hasColor) {
      cr*=color.getX(i);cg*=color.getY(i);cb*=color.getZ(i);
    }
    if(normal && !flat) {
      const mag=(nz<0?-1:1)/(Math.sqrt(nx*nx+ny*ny+nz*nz)||1);
      nx*=mag; ny*=mag; nz*=mag;
      const light=-.56*nx+.78*ny+.29*nz;
      if(toon) {
        const key=light<-.07?.46:light>.69?1.1:.9;
        const rim=(1-nz)**3*.55;
        cr=cr*key+.46*Math.max(0,cr-cb)+rim*(nx>0?1:.2);
        cg=cg*key+rim*(nx>0?.03:.65);
        cb=cb*(key+.14)+rim*(nx>0?.07:1);
      } else {
        const key=light<-.13?.62:light>.68?1.12:.94;
        cr*=key;cg*=key;cb*=key+.06;
      }
    }
    p[j+3]=channel(cr);p[j+4]=channel(cg);p[j+5]=channel(cb);
    p[j+6]=(hasColor && color.itemSize===4 ? color.getW(i) : 1)*mat.opacity;
    if(tex) {
      p[j+7]=uv.getX(i)*wx;
      p[j+8]=(mat.map.flipY ? 1-uv.getY(i):uv.getY(i))*wy;
    }
  }
  if(x1<0 || x0>=2*bounds.hw || y1<0 || y0>=2*bounds.hh || x1<x0) return;
  bounds.x0=Math.min(bounds.x0,x0);bounds.x1=Math.max(bounds.x1,x1);
  bounds.y0=Math.min(bounds.y0,y0);bounds.y1=Math.max(bounds.y1,y1);
  const add=mat.blending===AdditiveBlending;
  (add ? bounds.effects : bounds.solid).push({tris,p,tex,add,alpha:mat.alphaTest||.12});
}

// Keep a tight drawing surface per actor, but share the depth buffer.
const frames=new WeakMap();
let depth=new Float32Array(0),rgba,stride;
function reserve(frame,w,h) {
  if(!frame.canvas || frame.canvas.width<w || frame.canvas.height<h) {
    const el=frame.canvas=document.createElement('canvas');
    el.width=Math.ceil(Math.max(w,frame.pixels?.width||0)/32)*32;
    el.height=Math.ceil(Math.max(h,frame.pixels?.height||0)/32)*32;
    frame.target=el.getContext('2d',{willReadFrequently:true});
    frame.pixels=frame.target.createImageData(el.width,el.height);
  }
  stride=frame.canvas.width;
  rgba=frame.pixels.data;
  if(depth.length<stride*h)depth=new Float32Array(stride*frame.canvas.height);
}

function raster({tris,p,tex,add,alpha},ox,oy,scale,w,h) {
  const src=tex?.rgba,tw=tex?.w,th=tex?.h;
  for(let k=0;k<tris.length-2;k+=3) {
    const a=tris[k]*9,b=tris[k+1]*9,c=tris[k+2]*9;
    if(!p[a+2]||!p[b+2]||!p[c+2]) continue;
    const ax=(p[a]-ox)*scale-.5,ay=(p[a+1]-oy)*scale-.5;
    const bx=(p[b]-ox)*scale-.5,by=(p[b+1]-oy)*scale-.5;
    const cx=(p[c]-ox)*scale-.5,cy=(p[c+1]-oy)*scale-.5;
    const x0=Math.max(0,Math.ceil(Math.min(ax,bx,cx)));
    const x1=Math.min(w-1,Math.floor(Math.max(ax,bx,cx)));
    if(x1<x0)continue;
    const y0=Math.max(0,Math.ceil(Math.min(ay,by,cy)));
    const y1=Math.min(h-1,Math.floor(Math.max(ay,by,cy)));
    if(y1<y0)continue;
    const determinant=(bx-ax)*(cy-ay)-(by-ay)*(cx-ax);
    if(Math.abs(determinant)<.012)continue;
    const du=(cy-ay)/determinant, dv=(ay-by)/determinant;
    const eu=(ax-cx)/determinant, ev=(bx-ax)/determinant;
    for(let y=y0;y<=y1;y++) {
      let u=(x0-ax)*du+(y-ay)*eu, v=(x0-ax)*dv+(y-ay)*ev;
      for(let x=x0;x<=x1;x++,u+=du,v+=dv) {
        if(u<-.00001 || v<-.00001 || u+v>1.00001)continue;
        const j=y*stride+x,t=1-u-v;
        const z=t*p[a+2]+u*p[b+2]+v*p[c+2];
        if(z<depth[j]) continue;
        let r=t*p[a+3]+u*p[b+3]+v*p[c+3];
        let g=t*p[a+4]+u*p[b+4]+v*p[c+4];
        let bl=t*p[a+5]+u*p[b+5]+v*p[c+5];
        let opacity=t*p[a+6]+u*p[b+6]+v*p[c+6];
        if(src) {
          const tx=(t*p[a+7]+u*p[b+7]+v*p[c+7])|0;
          const ty=(t*p[a+8]+u*p[b+8]+v*p[c+8])|0;
          const off=((tx<0?0:tx>=tw?tw-1:tx)+(ty<0?0:ty>=th?th-1:ty)*tw)*4;
          opacity*=src[off+3]/255;
          if(opacity<alpha)continue;
          r*=src[off]/255;g*=src[off+1]/255;bl*=src[off+2]/255;
        }
        const q=j*4;
        if(add && rgba[q+3]) {
          rgba[q]+=r*opacity;rgba[q+1]+=g*opacity;rgba[q+2]+=bl*opacity;
          rgba[q+3]+=opacity*255;
        } else {
          if(!add) depth[j]=z;
          rgba[q]=r;rgba[q+1]=g;rgba[q+2]=bl;rgba[q+3]=255*opacity;
        }
      }
    }
  }
}

export function drawActor(ctx,root,camera) {
  if(!root.visible)return;
  const width=ctx.canvas.width,height=ctx.canvas.height;
  const bounds={hw:width*.5,hh:height*.5,x0:width,y0:height,x1:0,y1:0,solid:[],effects:[],sprites:[]};
  root.updateMatrixWorld(true);
  let frame=frames.get(root);
  if(!frame){frame={};frames.set(root,frame);}
  const pr=camera.projectionMatrix.elements;
  const mv=view.multiplyMatrices(camera.matrixWorldInverse,root.matrixWorld).elements;
  const pixelsPerMetre=-bounds.hh*pr[5]/mv[14];
  const px=bounds.hw-bounds.hw*pr[0]*mv[12]/mv[14],py=bounds.hh-pixelsPerMetre*mv[13];
  const unit=root.children[0],pursuer=unit?.isSkinnedMesh;
  // Distant masks only need a pose refresh every few frames. Their screen
  // position, perspective, eye flares, attack cues and damage stay current.
  const now=performance.now(),turn=root.rotation.y+(unit?.rotation.y||0);
  const tint=unit?.material?.color?.r??0;
  const interval=pursuer ? (pixelsPerMetre<42 ? 115 : 63) : 64;
  const ratio=pixelsPerMetre/frame.ppm;
  if(unit?.isMesh && unit.material?.map?.isCanvasTexture &&
      pixelsPerMetre>0 && pixelsPerMetre<(pursuer ? 86 : 51) &&
      frame.whole && now-frame.time<interval && Math.abs(turn-frame.turn)<.09 &&
      Math.abs(tint-frame.tint)<.08 && Math.abs(1-ratio)<.16) {
    ctx.drawImage(frame.canvas,0,0,frame.w,frame.h,px+frame.dx*ratio,py+frame.dy*ratio,frame.rw*ratio,frame.rh*ratio);
    drawSprites(ctx,camera,bounds,frame.sprites);
    return;
  }
  pass++;
  root.traverseVisible(node=>{
    if(node.isSprite) {bounds.sprites.push(node);return;}
    if(!node.isMesh || !node.geometry.attributes.position) return;
    const mat=Array.isArray(node.material) ? node.material[0] : node.material;
    if(mat?.visible && mat.opacity>0 && mat.side!==BackSide)
      project(node,mat,camera,bounds);
  });
  const x=Math.max(0,Math.floor(bounds.x0)-1), y=Math.max(0,Math.floor(bounds.y0)-1);
  const rw=Math.min(width,Math.ceil(bounds.x1)+1)-x;
  const rh=Math.min(height,Math.ceil(bounds.y1)+1)-y;
  if(!(rw>0 && rh>0))return;
  const scale=Math.min(camera.fov<40 ? 1.35 : 1,540/Math.max(rw,rh));
  const w=Math.ceil(rw*scale),h=Math.ceil(rh*scale);
  reserve(frame,w,h);
  rgba.fill(0,0,stride*h*4);depth.fill(0,0,stride*h);
  for(const batch of bounds.solid) raster(batch,x,y,scale,w,h);
  for(const batch of bounds.effects) raster(batch,x,y,scale,w,h);
  frame.target.putImageData(frame.pixels,0,0,0,0,w,h);
  ctx.drawImage(frame.canvas,0,0,w,h,x,y,rw,rh);
  Object.assign(frame,{w,h,rw,rh,dx:x-px,dy:y-py,ppm:pixelsPerMetre,time:now,turn,tint,sprites:bounds.sprites,
    whole:x>0 && y>0 && x+rw<width && y+rh<height});
  drawSprites(ctx,camera,bounds,bounds.sprites);
}

function drawSprites(ctx,camera,bounds,sprites) {
  const pr=camera.projectionMatrix.elements;
  for(const sprite of sprites) {
    const mat=sprite.material;
    if(!mat.map?.image || mat.opacity<=0)continue;
    const m=view.multiplyMatrices(camera.matrixWorldInverse,sprite.matrixWorld).elements;
    if(-m[14]<camera.near)continue;
    const qx=-bounds.hw*pr[0]/m[14],qy=-bounds.hh*pr[5]/m[14];
    const sx=bounds.hw+qx*m[12],sy=bounds.hh-qy*m[13];
    const sw=Math.hypot(m[0],m[1],m[2])*qx,sh=Math.hypot(m[4],m[5],m[6])*qy;
    ctx.save();
    ctx.globalCompositeOperation='lighter';
    ctx.globalAlpha*=mat.opacity;
    ctx.drawImage(mat.map.image,sx-sw*.5,sy-sh*.5,sw,sh);
    ctx.restore();
  }
}
