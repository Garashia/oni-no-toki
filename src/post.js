// Keep the scene and glow in linear light. Only the final pass writes to the
// sRGB canvas. The countdown and other DOM controls never enter the pipeline.
import {
  WebGLRenderTarget, DepthTexture, UnsignedIntType, UnsignedByteType,
  HalfFloatType, ShaderMaterial, NoBlending, Vector2
} from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';

const vertexShader = /* glsl */`
  varying vec2 uv0;
  void main(){
    uv0 = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`;

// Quarter-size bright pass. A soft knee keeps windows, wet reflections and
// the tip of the moving blade from switching their glow on and off.
const downsample = /* glsl */`
  varying vec2 uv0;
  uniform sampler2D source;
  uniform vec2 stride;
  uniform bool extract;

  vec3 tap(vec2 d) {
    vec3 c = texture2D(source, uv0 + stride*d).rgb;
    if(!extract) return c;
    float hot = max(c.r, max(c.g, c.b));
    return c * smoothstep(.24, .94, hot) * (1. / (1. + .29*hot));
  }
  void main(){
    vec3 light = tap(vec2(-1.,-1.)) + tap(vec2(1.,-1.))
               + tap(vec2(-1., 1.)) + tap(vec2(1., 1.));
    if(!extract) light += tap(vec2(0.))*2.;
    gl_FragColor = vec4(light * (extract ? .25 : 1./6.), 1.);
  }
`;

const composite = /* glsl */`
  varying vec2 uv0;
  uniform sampler2D frame, zMap, nearGlow, wideGlow;
  uniform vec2 texel, clipPlanes;
  uniform float clock, alarm, strike, crush, speed, pain, blades;
  uniform bool detailed;

  float brightnessOf(vec3 c) { return dot(c, vec3(.25,.65,.10)); }
  float noise(vec2 p) {
    return fract(52.982 * fract(dot(p, vec2(.06711,.005837))));
  }
  float depthAt(vec2 uv) {
    float t = texture2D(zMap, uv).r;
    return clipPlanes.x / (1. - t * clipPlanes.y);
  }
  // Compare both sides of a pixel. Opposing slopes cancel on a smooth road.
  // A foreground object only shadows nearby surfaces, not the skyline.
  float horizon(vec2 uv, float z) {
    float dz = z - depthAt(uv);
    return clamp(dz*11., -1., 1.) * (1. - smoothstep(.16,.64,abs(dz)));
  }
  float pairAO(vec2 d, float z) {
    return max(0., horizon(uv0+d,z) + horizon(uv0-d,z) - .085);
  }
  float contact(){
    float z = depthAt(uv0);
    if(z>29.) return 1.;
    vec2 radius = vec2(texel.x/texel.y,1.) * min(.023,.058/z);
    float d = pairAO(vec2(radius.x,0.),z) + pairAO(vec2(0.,radius.y),z)
            + pairAO(radius*.41,z) + pairAO(radius*vec2(.41,-.41),z);
    return 1.-min(.33, d*.113)*(1.-smoothstep(15.,29.,z));
  }

  // Edge-aware reconstruction avoids the extra multisampled colour and depth
  // buffers that offscreen MSAA would require on mobile.
  vec3 soften(vec3 c){
    vec2 d = texel*.69;
    vec3 l = texture2D(frame, uv0-vec2(d.x,0.)).rgb;
    vec3 r = texture2D(frame, uv0+vec2(d.x,0.)).rgb;
    vec3 b = texture2D(frame, uv0-vec2(0.,d.y)).rgb;
    vec3 t = texture2D(frame, uv0+vec2(0.,d.y)).rgb;
    float y = brightnessOf(c);
    vec2 edge = abs(vec2(brightnessOf(l+r),brightnessOf(t+b)) - 2.*y);
    float contrast = max(edge.x,edge.y);
    vec3 along = edge.x>edge.y ? t+b : l+r;
    return mix(c, (along+l+r+t+b)/6., .38*smoothstep(.024,.24,contrast));
  }
  vec3 film(vec3 c){
    c = max(c,vec3(0.));
    // Split-tone: blue ambient shadows, warmer lamps. Roll off hot values
    // without turning the coloured signs or the moon into white patches.
    float mid = smoothstep(.018,.45,brightnessOf(c));
    c *= mix(vec3(.928,1.005,1.06),vec3(1.065,1.025,.992),mid);
    c *= mix(vec3(.87),vec3(1.11),smoothstep(.009,.23,c));
    vec3 crest = max(c-.69,vec3(0.));
    return min(c,vec3(.69)) + crest/(1.+crest*2.82);
  }
  void main(){
    vec2 ray = uv0 - vec2(.5,.46);
    vec2 radial = ray*vec2(clamp(texel.y/texel.x,.72,1.62),1.);
    float dist = length(radial);
    float rim = smoothstep(.205,.84,dist);
    vec3 c = texture2D(frame,uv0).rgb;
    if(detailed) c = soften(c) * contact();

    // The centre of the frame stays legible during a dash or an impact.
    float drive = max(speed, max(strike*.47,crush));
    if(drive+pain>.002) {
      vec2 delta = ray*rim*(.033*drive + .012*pain);
      vec3 a = texture2D(frame,uv0-delta).rgb;
      vec3 b = texture2D(frame,uv0-2.1*delta).rgb;
      vec3 d = texture2D(frame,uv0-3.2*delta).rgb;
      c = mix(c,(a*3.+b*2.+d)/6., min(.68,(drive+.36*pain)*rim));
      vec2 fringe = ray*(.008*pain + .004*crush + .002*speed)*rim;
      c.r = mix(c.r, texture2D(frame,uv0+fringe).r,.68*pain+.35*crush);
      c.b = mix(c.b, texture2D(frame,uv0-fringe).b,.65*pain+.38*crush);
    }
    vec3 glow = texture2D(nearGlow,uv0).rgb*.39 + texture2D(wideGlow,uv0).rgb*.61;
    c += (.227 + .12*strike + .09*blades)*glow;
    // Short hit pulse. Deepen the shadows and isolate bright contact colours.
    float ink = strike*.27 + crush*.45;
    c *= 1. + ink*(smoothstep(.025,.53,brightnessOf(c))*1.55-.60);
    c = mix(c,vec3(brightnessOf(c)),crush*.36);
    c *= 1.-(.22+.12*alarm+.24*pain+.22*crush)*rim;
    c += rim*rim*(vec3(.13,.001,.002)*pain + vec3(.0008,.014,.025)*blades);

    // Narrow, grouped rays sweep outwards only in peripheral vision.
    if(drive>.002 && rim>.001){
      float arc = atan(radial.y,radial.x);
      float facet = floor(arc * 104.);
      float line = noise(vec2(facet,7.));
      float band = fract(dist*1.45 + line*9. - clock*2.6);
      float accent = smoothstep(.76,.995,line) * band*band;
      vec3 tint = mix(vec3(.31,.76,1.),vec3(1.,.51,.26),strike);
      c += tint * accent * rim * drive * (.29+.22*crush);
    }
    gl_FragColor = vec4(film(c),1.);
    #include <colorspace_fragment>
    // Sub-LSB dithering, fixed in screen space so paused shots stay still.
    gl_FragColor.rgb += (noise(gl_FragCoord.xy)-.5)/255.;
  }
`;

function shader(fragmentShader, uniforms){
  return new ShaderMaterial({
    uniforms, vertexShader, fragmentShader, depthTest:false, depthWrite:false,
    blending:NoBlending, toneMapped:false
  });
}
const uniform = value => ({value});
const unit = x => Math.max(0, Math.min(1, x || 0));

export function createPost(gl){
  const hdr = gl.extensions.has('EXT_color_buffer_float') ||
              gl.extensions.has('EXT_color_buffer_half_float');
  const type = hdr ? HalfFloatType : UnsignedByteType;
  const depthTexture = new DepthTexture(1,1,UnsignedIntType);
  const main = new WebGLRenderTarget(1,1,{type,depthTexture});
  const chain = [4,8,16,32].map(()=>new WebGLRenderTarget(1,1,{type,depthBuffer:false}));
  const blur = shader(downsample,{
    source:uniform(null), stride:uniform(new Vector2()), extract:uniform(false)
  });
  const u = {
    frame:uniform(main.texture), zMap:uniform(depthTexture),
    nearGlow:uniform(null), wideGlow:uniform(null),
    texel:uniform(new Vector2()), clipPlanes:uniform(new Vector2()),
    clock:uniform(0), alarm:uniform(0), strike:uniform(0), crush:uniform(0),
    speed:uniform(0), pain:uniform(0), blades:uniform(0), detailed:uniform(true)
  };
  const output = shader(composite,u);
  const screen = new FullScreenQuad(blur);
  let bypass = false;
  function render(scene,cam,state={}){
    if(bypass) return gl.render(scene,cam);
    const {width:w,height:h} = gl.domElement;
    if(!w || !h) return;
    const detailed = (state.quality ?? 1)>.83;
    const destination = gl.getRenderTarget();
    const autoClear = gl.autoClear;
    try{
      const sizeChanged = main.width!==w || main.height!==h;
      main.setSize(w,h);
      gl.setRenderTarget(main);
      if(sizeChanged){
        const ctx = gl.getContext();
        if(ctx.checkFramebufferStatus(ctx.FRAMEBUFFER)!==ctx.FRAMEBUFFER_COMPLETE){
          bypass=true;
          gl.setRenderTarget(destination);
          return gl.render(scene,cam);
        }
      }
      gl.render(scene,cam);
      gl.autoClear=false;
      screen.material=blur;
      let input=main;
      const count=detailed ? 4 : 2;
      for(let i=0;i<count;i++){
        const target=chain[i], scale=4<<i;
        target.setSize(Math.max(1,w/scale|0),Math.max(1,h/scale|0));
        blur.uniforms.source.value=input.texture;
        blur.uniforms.extract.value=i===0;
        blur.uniforms.stride.value.set(1/input.width,1/input.height);
        gl.setRenderTarget(target);
        screen.render(gl);
        input=target;
      }
      u.texel.value.set(1/w,1/h);
      u.clipPlanes.value.set(cam.near,1-cam.near/cam.far);
      u.detailed.value=detailed;
      u.nearGlow.value=chain[detailed?1:0].texture;
      u.wideGlow.value=input.texture;
      u.clock.value=state.time||0;
      u.alarm.value=state.watching?1:unit(state.warning);
      u.strike.value=unit(state.hit)*(state.calm?.18:1);
      u.crush.value=state.heavy && !state.calm ? u.strike.value : 0;
      u.speed.value=state.calm ? 0 : unit(state.dash);
      u.pain.value=unit(state.hurt)*(state.calm?.12:1);
      u.blades.value=unit(state.wheel);
      screen.material=output;
      gl.setRenderTarget(destination);
      screen.render(gl);
    }finally{
      gl.autoClear=autoClear;
      if(gl.getRenderTarget()!==destination)gl.setRenderTarget(destination);
    }
  }
  render.dispose=()=>{
    bypass=true;
    for(const pass of [main,...chain,blur,output,screen])pass.dispose();
  };
  return render;
}
