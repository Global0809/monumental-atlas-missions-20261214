const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./london-district-KEgEiqY_.js","./three.module-CeVBJVoU.js","./terrestrial-reflection-CcsL5jZQ.js","./bodies-Dndnmvlf.js"])))=>i.map(i=>d[i]);
import{AmbientLight as e,BufferAttribute as t,BufferGeometry as n,CatmullRomCurve3 as r,CircleGeometry as i,Color as a,CylinderGeometry as o,DirectionalLight as s,DynamicDrawUsage as c,Float32BufferAttribute as l,Group as u,HalfFloatType as d,IcosahedronGeometry as f,InstancedBufferAttribute as p,InstancedBufferGeometry as m,InstancedMesh as h,LineBasicMaterial as g,LineLoop as _,LineSegments as v,MathUtils as y,Mesh as b,MeshBasicMaterial as x,MeshPhongMaterial as S,MeshStandardMaterial as C,Object3D as w,OrthographicCamera as T,PerspectiveCamera as ee,PlaneGeometry as E,Points as D,PointsMaterial as O,Quaternion as k,Raycaster as te,RepeatWrapping as A,RingGeometry as j,Scene as ne,ShaderMaterial as M,SphereGeometry as N,TextureLoader as P,TorusGeometry as F,UnsignedByteType as I,Vector2 as re,Vector3 as L,Vector4 as ie,WebGLRenderTarget as R,WebGLRenderer as ae}from"./three.module-CeVBJVoU.js";import{a as oe,c as se,i as ce,n as z,o as le,r as ue,s as de}from"./index-gcXoRURD.js";import{a as fe,c as B,d as pe,f as V,h as H,i as U,l as W,m as G,o as me,p as he,s as ge,u as K}from"./earth-0RYbmtVV.js";import{t as _e}from"./forest-figure-DidZeK3r.js";function ve(e,t){let n=new u,i=new u,a=new u;n.add(i,a);let o=K(),s=K(H(-.8,.48,-1.31).normalize()),c=[],l={time:e,key:s,spread:o,umbra:K(0)},d=new P,f=!1;for(let[e,n]of[[`city`,`earth_night.jpg`],[`cloud`,`earth_clouds.png`],[`terrain`,`earth-elevation.jpg`]]){let r=d.load(`./earth/`+n,()=>{f||t()});r.wrapS=A,r.anisotropy=4,l[e]=K(r),c.push(r)}W(i,new N(1,168,100),new M({uniforms:l,vertexShader:`varying vec3 v,n;varying vec2 q;
 void main(){vec4 p=modelViewMatrix*vec4(position,1.);v=-p.xyz;n=normalMatrix*normal;q=uv;gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec3 v,n; varying vec2 q;uniform sampler2D city,cloud,terrain;uniform vec3 key;uniform float time,spread,umbra;
 void main(){
   vec3 N=normalize(n),V=normalize(v);
   float eye=clamp(dot(N,V),0.,1.),l=dot(N,key);
   float rim=1.-eye;
   vec2 st=q+vec2(.0004*time,0.);
   vec3 cityTex=texture2D(city,q).rgb;
   float land=texture2D(terrain,q).r;
   float cirrus=texture2D(cloud,st).r;
   float slope=texture2D(terrain,q+vec2(.001,-.001)).r-land;
   float cut=clamp(l+slope*.32,0.,1.);
   float penumbra=smoothstep(-.31,.16,l);
   float shadow=texture2D(cloud,st+vec2(.002,.001)).r;
   float cityLights=clamp((cityTex.r-.42*cityTex.b-.009)*2.75,0.,1.);
   float spreadCity=texture2D(city,q,2.6).r;
   cityLights=mix(cityLights,clamp(3.6*(cityTex.r-spreadCity)+.27*cityLights,0.,1.),.61);
   vec3 midnight=vec3(.011,.021,.035)+vec3(.053,.121,.166)*max(0.,land-.32);
   vec3 day=mix(vec3(.035,.135,.2),vec3(.26,.37,.37),smoothstep(.48,.84,land));
   vec3 earth=mix(midnight,day*min(1.,.17+cut*2.7),penumbra)*(1.-shadow*.5);
   float sea=1.-smoothstep(.41,.54,land);
   earth+=vec3(.95,.83,.62)*sea*pow(max(0.,dot(reflect(-V,N),key)),28.)*.81;
   vec3 silver=vec3(.75,.88,.95)*(.11+max(0.,l+.12)*1.51);
   earth=mix(earth,silver,cirrus*cirrus*(.35+.5*penumbra));
   earth+=vec3(1.,.64,.30)*pow(cityLights,1.07)*(1.-smoothstep(-.46,.04,l))*(1.-cirrus*.55)*1.4;
   float side=smoothstep(-.72,.53,l);
   vec3 daylight=mix(vec3(.07,.26,.48),vec3(.25,.78,1.),side);
   daylight=mix(daylight,vec3(.82,.37,.095),umbra);
   earth+=daylight*pow(max(0.,rim),2.75)*(.1+.83*side)+vec3(.77,.91,1.)*pow(rim,12.)*side;
   earth+=vec3(.18,.33,.41)*pow(rim,.74)*penumbra;
   float towards=pow(max(0.,dot(normalize(N.xy),normalize(key.xy))),36.);
   earth+=vec3(1.2,.82,.54)*towards*pow(rim,3.);
   float edge=smoothstep(.10,.21,fract(q.y*112.+q.x*36.));
   float dissolve=smoothstep(.14,.72,spread)*(1.-smoothstep(.46,.89,land+.24*cirrus+.12*edge));
   gl_FragColor=vec4(earth*(1.-dissolve)+vec3(.14,.55,.78)*dissolve*cityLights,1.);
 }`}));let p=W(n,new N(1.33,120,72),new M({side:1,transparent:!0,depthWrite:!1,blending:2,uniforms:l,vertexShader:`varying vec3 p,c;void main(){vec4 v=modelViewMatrix*vec4(position,1.);p=v.xyz;c=modelViewMatrix[3].xyz;gl_Position=projectionMatrix*v;}`,fragmentShader:`uniform vec3 key;uniform float umbra;varying vec3 p,c;void main(){
     vec3 ray=normalize(p),d=ray*dot(ray,c)-c;
     float h=max(0.,length(d)-1.);vec3 n=normalize(d);
     float k=dot(n,key);float side=.031+.97*smoothstep(-.44,.49,k);
     float hot=pow(max(0.,dot(normalize(n.xy),normalize(key.xy))),44.);
     vec3 color=vec3(.11,.44,.72)*exp(-h*18.)+.75*vec3(.49,.93,1.)*exp(-h*115.);
     color=mix(color,color.bgr*vec3(1.24,.82,.46),umbra);
     color+=hot*vec3(.8,.39,.14)*exp(-h*10.);
     gl_FragColor=vec4(color*side*(1.-smoothstep(.17,.32,h)),1.);
   }`}));p.renderOrder=1;let m=new M({side:2,uniforms:l,vertexShader:`
 varying vec3 n,v;varying vec2 st;
 void main(){vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(-p.xyz);n=normalMatrix*normal;st=uv;gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec3 n,v;varying vec2 st;uniform float time;
 float strip(float x,float w){return exp(-x*x/w);}
 void main(){
   vec3 N=normalize(n),R=reflect(-normalize(v),N);float f=1.-abs(dot(N,normalize(v)));
   float t=R.x+.41*R.y+.11*cos(.32*time+st.x*11.);
   float white=strip(t-.34,.002)+strip(t+.58,.0006)+.52*strip(R.y-.47,.0009);
   float oil=.5+.5*sin(12.*t+.35*time+5.*R.z);
   vec3 hue=mix(vec3(.38,.61,.73),vec3(.87,.67,.47),oil);
   vec3 c=vec3(.012,.026,.035)+hue*(white*.89+.36*pow(f,3.)+.19*strip(t+.16,.08));
   c+=vec3(.06,.28,.36)*strip(t-.46,.005);
   gl_FragColor=vec4(c,1.);
 }`}),h=[];for(let e=0;e<5;e++){let t=[];for(let n=0;n<=160;n++){let r=n/160*(e<2?4.77:5.92)+e*2.17,i=1.24+e*.068+Math.cos(r*2+e)*.067;t.push(H(i*Math.cos(r),.06*Math.sin(r*2+e)+.018*e,i*Math.sin(r)))}let n=he(a,new r(t),m,t=>65e-5+(e<2?.016:.003)*Math.sin(t*Math.PI)**.72,t=>t*4.21+e*1.55,200,10);h.push(n)}let g=new u;n.add(g);let _=B(`#ffe3be`,1.01,.93,1.45),v=B(`#d4eaef`,3.2,.044,1.05),y=B(`#ffdda7`,.12,.14,2);g.add(_,v,y);let b=new M({uniforms:l,vertexShader:`varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);v=-p.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec3 n,v;uniform vec3 key;void main(){
   vec3 N=normalize(n),V=normalize(v);float k=dot(N,key);
   float rim=pow(max(0.,1.-dot(N,V)),4.);
   gl_FragColor=vec4(vec3(.014,.025,.036)+vec3(.82,.85,.84)*(max(k,0.)+.1*rim),1.);
 }`}),x=[];for(let e=0;e<3;e++)x.push(W(n,new N([.111,.043,.067][e],48,32),b));return{root:n,dispose(){f=!0,c.forEach(e=>e.dispose())},update(e,t,n,r,c,u,d,f){l.umbra.value=f,o.value=t;let p=2.36+.19*Math.sin(e*.155)+.15*r-.47*(1-u)-2.03*f,m=Math.cos(p),y=Math.sin(p);s.value.set(m,y,-1.44+.32*Math.sin(e*.26)+1.18*f).normalize(),i.rotation.set(.35+.13*c+.1*Math.sin(.25*e),-1.84+.036*e+n-.61*f,-.18+r*.074),a.rotation.set(.22-.09*c+.064*Math.cos(.27*e)+t*.38+f*.35,e*.033+n*.17,-.29+.085*r+t*.56+f*.59,`ZXY`),h.forEach((n,r)=>{n.rotation.y=r*.06*e/5,n.scale.setScalar(1+t*(1+r*.13))});let b=1/Math.max(1.02,u*3.25+2.23-1.57*f),S=Math.sqrt(1-b*b);g.position.set(m*S*1.016,y*S*1.016,b+.03),_.material.opacity=(1.26+.24*Math.sin(.6*e)+d*.88)*(1-t),v.material.opacity=(1-t)*(.83+.19*Math.sin(e*.81)),x.forEach((t,r)=>{let i=[.65,2.62,3.55][r]+e*[.039,.026,-.034][r]+n*.09,a=[1.91,1.62,2.59][r];t.position.set(Math.cos(i)*a,Math.sin(i)*a*.71,Math.sin(i)*a*.49),t.position.applyAxisAngle(H(0,0,1),-.21)})}}}var ye=`
 uniform float umbra,time,open,fade,pulse,pixels,swirl,aspect;
 uniform vec3 trail[7];
 varying vec3 col;
 varying float strength,focus;
 vec4 current(vec4 a,float motes){
   float t=time*.19+swirl*.11+umbra*1.65,u=a.x,s=a.y,family=floor(a.w),seed=fract(a.w);
   float d=u*2.0-1.;
   float x=d*6.4;
   float valley=exp(-.33*x*x);
   float b=s-.5,parity=family<1.?1.:-1.;
   float z=family<1.?1.22:-1.5;
   x+=.52*b*cos(.6*x-.8*t);
   float w=.97*x+.6*sin(2.2*x+.64*t)+1.2*b-t*.77;
   float gate=sin(.71*x-.31*t+family*2.7+1.1*b);
   float ripple=sin(.48*x+.32*t+b*.8+family*.42);
   z+=1.76*ripple-.47*gate-.9*valley+1.12*b*cos(w);
   float curl=cos(2.4*ripple+.81*b+1.38*sin(.6*x-t*.4));
   float y=-.96-.52*valley+gate*.46+.22*cos(1.48*x+t*.45+b*2.)+.19*curl+.39*b;
   if(family>0.)y+=.95*ripple+.37;
   float stream=sin(b*74.+1.9*sin(x*.56+t)+ripple*2.);
   float heat=.5+.5*cos(x*1.3-1.24*t+s*2.13+family);
   float crest=pow(1.-abs(2.*b),9.)+.35*pow(.5+.5*stream,5.);
   float spread=(a.z-.5)*(.034+.91*pow(seed,4.)+.17*abs(b));
   vec3 p=vec3(x,y+.049*sin(w*3.4)+spread,z+spread);
   p.xy+=umbra*vec2(.16*b,.29*sin(2.6*a.x+seed*.17));
   p.y+=sin(w*1.3+t+seed)*spread*.47;
   p.z+=pow(seed,10.)*.69+.53*open;
   p.x*=mix(.55,1.,smoothstep(.53,1.45,aspect));
   vec4 cam=modelViewMatrix*vec4(p,1.);
   vec4 clip=projectionMatrix*cam;
   vec2 flow=vec2(0.);float lift=0.;
   for(int j=0;j<7;j++){
     vec2 q=clip.xy/max(.1,clip.w)-trail[j].xy;q.x*=aspect;
     float force=trail[j].z*exp(-dot(q,q)*11.);
     flow+=vec2(.35*q.x+.64*q.y,q.y-.5*q.x)*force;
     lift+=force;
   }
   cam.xy+=flow*(1.+.8*a.z);
   cam.z+=lift*(.4+seed*.75);
   cam.y+=open*open*seed*.34;
   float nearLens=1.-smoothstep(1.64,4.1,-cam.z);
   focus=nearLens;
   gl_PointSize=clamp(pixels*(1.21+seed*1.46+pow(seed,10.)*2.8)*(1.+nearLens*3.9+lift*.6),.7,30.);
   vec3 marine=mix(vec3(.04,.44,.61),vec3(.41,.9,.98),heat);
   vec3 flame=mix(vec3(.48,.27,.34),vec3(1.,.71,.38),heat);
   vec3 tone=mix(marine,flame,smoothstep(-.5,.72,sin(.75*x+1.01*t+b*2.5+family*1.2)));
   tone=mix(tone,vec3(1.,.52,.31),umbra*(.43+.42*seed));
   col=mix(tone,vec3(.81,.95,1.),.3*heat+.33*pow(seed,4.));
   float intensity=.23+.73*heat+.31*crest;
   strength=fade*(1.-smoothstep(.7,.99,abs(d)))*smoothstep(.41,1.94,-cam.z)*(.38+.61*intensity);
   strength*=mix(.45,1.,smoothstep(-.5,1.45,y+1.73));
   strength*=motes>.5?(.15+.78*pow(seed,2.)+.65*crest)*(.25+.77*a.z)*(.27+.73*pow(1.-nearLens,2.))*(.68+.31*sin(seed*9.+t*2.+x)+.31*lift):(.24+.49*crest);
   strength*=1.+pulse*.55;
   return projectionMatrix*cam;
 }
`;function be(e,r){let i=new u,a=V(4242),o=r?63e3:144e3,s=[],c=[],d=[];for(let e=0;e<o;e++){let e=a(),t=a();s.push(a(),t<.29?.5+(a()-.5)*.039:e,a(),+(a()>.55)+a())}let f=r?55:110;for(let e=0;e<f;e++){let t=a(),n=e%2+a()*.54;for(let r=0;r<=180;r++){d.push(r/180,t,.5,n);let i=e*181+r;r>0&&c.push(i-1,i)}}function p(r,a){let o=new n;o.setAttribute(`seed`,new l(r,4)),o.setAttribute(`position`,new t(new Float32Array(3*r.length/4),3)),a&&o.setIndex(c);let s=new M({transparent:!0,depthWrite:!1,blending:2,uniforms:e,vertexShader:ye+`attribute vec4 seed;void main(){gl_Position=current(seed,`+(a?`0.`:`1.`)+`);}`,fragmentShader:`varying vec3 col;varying float strength,focus;
    void main(){`+(a?`gl_FragColor=vec4(col,.23*strength);`:`float r=2.*length(gl_PointCoord-.5);float light=mix(exp(-4.5*r*r),(.44+.56*smoothstep(.61,.87,r))*(1.-smoothstep(.8,.99,r)),focus);gl_FragColor=vec4(col,light*strength);`)+`}`}),u=a?new v(o,s):new D(o,s);return i.add(u),u.frustumCulled=!1,u.renderOrder=a?2:3,o}let m=p(s,!1);return p(d,!0),{root:i,density(e){m.setDrawRange(0,Math.floor(o*e))}}}function xe(e,r){let i=V(70451),a=r?102400:244e3,o=()=>i()+i()+i()-1.5,s=new Float32Array(a*4),c=new Float32Array(a*3);for(let e=0;e<a;e++){let t=i(),n=i()*G,r=i(),a=i();if(t<.37){let t=1.25+r*r*2.98+.013*o(),l=.36+.64*Math.cos(t*38)**2;c.set([t,n,o()*(.012+.025*r+.032*i()**6)],e*3),s.set([0,a,l*(.18+.82*i()),i()],e*4)}else t<.986?(c.set([(i()-.5)*15,o()*.075,(i()-.58)*9.4],e*3),s.set([1,a,i(),i()],e*4)):(c.set([(i()-.5)*12,(i()-.5)*7.4,i()*7.3-2.5],e*3),s.set([2,a,i(),i()],e*4))}let l=new n;l.setAttribute(`position`,new t(c,3)),l.setAttribute(`seed`,new t(s,4));let d=Array.from({length:7},()=>new L(10,10,0)),f={time:e,umbra:K(0),trail:K(d),pixels:K(1),open:K(0),fade:K(1),pulse:K(0),slant:K(-.29),bend:K(.24),aspect:K(1),swirl:K(0)},p=new M({transparent:!0,blending:2,depthWrite:!1,uniforms:f,vertexShader:`attribute vec4 seed;uniform vec3 trail[7];
  uniform float umbra,time,open,pixels,pulse,fade,aspect,slant,bend,swirl;
  varying vec3 tint;varying float opacity,blur;
  mat2 rotate(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
  void main(){
    float t=time*.206;vec3 p=position;float k=seed.x,heat=seed.z;
    float light=.35,size=1.1;
    float rare=pow(seed.y,12.);
    float cold=seed.w;
    if(k<.5){
      float radius=p.x,phase=p.y+t*.66/pow(radius,1.5)+swirl*.4;
      radius+=.034*sin(phase*2.+radius*4.+t*.16);
      p=vec3(radius*cos(phase),p.z+.023*sin(phase*3.+radius*2.+t*.2),radius*sin(phase));
      p.yz=rotate(bend)*p.yz;
      p.xy=rotate(slant)*p.xy;
      size=1.+1.8*rare+.34*seed.w;
      light=(.097+.56*rare)*(.18+heat)*(.83+.26*sin(phase*4.+radius*14.))*(1.12-smoothstep(1.66,4.56,radius)*.93);
      cold=clamp(.47+.22*sin(phase*2.+t*.18)+.47*seed.w,0.,1.);
    }else if(k<1.5){
      float a=.73*p.x+.65*p.z;
      float b=-.57*p.x+.83*p.z;
      float z0=p.z;
      float wave=.43*sin(a*1.36+.63*sin(b*1.51+t)+t)+.17*cos(a*2.18+b*1.24-t*.68)+.15*sin(b*2.65+.86*cos(a+t));
      float eddy=sin(.95*a+wave*2.9+t*1.1);
      p.x+=.19*eddy;
      p.y+=wave+.18*eddy+.04*cos(b*7.+sin(a*3.)*3.+t*2.)-.015*p.z*p.z;
      p.y+=.49*sin(p.x*.58-.9)+.34*cos(.31*p.z+.48)-1.54;
      float crest=pow(max(0.,.52+.47*cos(5.4*wave+a*1.67+t*.44)),5.);
      p.y+=rare*seed.w*.58;
      size=.85+1.3*rare+.71*heat;
      float bright=.51+.47*sin(a*.83-b*.53+t*.42);
      light=(.088+.5*crest+.64*rare)*(.17+heat*heat)*(.14+bright)*(.97-.54*smoothstep(.5,3.,z0));
      cold=clamp(.43+.36*cos(a*1.43+t*.16)+.44*seed.w,0.,1.);
    }else{
      p.xy+=.13*vec2(sin(p.x+t*1.28),cos(p.y+t*.95+seed.y*6.28));
      size=1.+rare*3.6; light=.12+.53*heat*heat;
    }
    vec4 eye=modelViewMatrix*vec4(p,1.);
    vec4 clip=projectionMatrix*eye;
    vec2 response=vec2(0.);
    float pressure=0.;
    for(int j=0;j<7;j++){
     vec2 dv=clip.xy/max(.1,clip.w)-trail[j].xy;dv.x*=aspect;
     float h=trail[j].z*exp(-dot(dv,dv)*15.);
     response+=h*vec2(dv.x-.33*dv.y,dv.y+.33*dv.x);
     pressure+=h;
    }
    eye.xy+=response*1.17;
    eye.z+=pressure*(.1+heat*.41);
    // Tidal acceleration peels particles off the plane as the camera crosses it.
    float field=open*open;
    eye.xy=rotate(umbra*.13*heat)*eye.xy;
    eye.xy=rotate(field*(heat-.28)*.82)*eye.xy;
    eye.z+=field*seed.w*1.41;
    float distanceToLens=-eye.z;
    float coc=abs(distanceToLens-5.15);
    blur=smoothstep(1.85,4.14,coc)*(.38+.62*seed.w);
    float twinkle=.77+.23*sin(t*4.+seed.y*62.);
    size*=pixels*clamp(5.51/max(.1,distanceToLens),.42,4.6);
    gl_PointSize=clamp(size*(1.+blur*1.45+pressure*.39),.72,27.);
    gl_Position=projectionMatrix*eye;
    tint=mix(vec3(.98,.59,.32),vec3(.31,.75,.91),smoothstep(.17,.7,cold));
    tint=mix(tint,vec3(.84,.92,1.),seed.y*.43);tint=mix(tint,vec3(.99,.61,.32),umbra*.7);
    if(k>1.5&&seed.z<.5)tint=vec3(.76,.74,.99);
    opacity=light*(k<.5?1.56:k>1.5?1.2:.79)*twinkle*(1.-.68*blur)*fade*(1.+pulse*.7+pressure*.97);
    opacity*=smoothstep(.46,1.84,distanceToLens)*(1.-smoothstep(8.,13.,distanceToLens));
  }`,fragmentShader:`varying vec3 tint;varying float opacity,blur;
 void main(){
   vec2 uv=(gl_PointCoord-.5)*2.;float d=length(uv);
   float c=1.26*exp(-4.5*d*d);
   float ring=(1.-smoothstep(.75,1.,d))*(.54+.33*smoothstep(.4,.84,d));
   gl_FragColor=vec4(tint,opacity*mix(c,ring,blur));
 }`}),m=new D(l,p);m.frustumCulled=!1,m.renderOrder=3;let h=new u,g=be(f,r);h.add(m,g.root);let _=0,v=-100;return{u:f,particles:h,wake(e,t,n){n-v>.05&&(_=(_+1)%d.length,v=n),d[_].set(e,t,.75)},step(e){for(let t=0;t<d.length;t++)d[t].z*=Math.exp(-2.73*e)},setDensity(e){l.setDrawRange(0,Math.floor(a*e)),g.density(e)}}}function Se(e,t){let n=e.extensions.has(`EXT_color_buffer_float`),r=new ne,i=new T(-1,1,1,-1,0,1),a=new b(new E(2,2));a.frustumCulled=!1,r.add(a);let o=(e,t)=>new M({vertexShader:`varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 v;
`+e,uniforms:t,depthTest:!1,depthWrite:!1}),s=e=>({value:e}),c=s(new re),l=s(null),u=s(0),f=o(`
   uniform sampler2D image; uniform vec2 px;uniform float first;
   vec3 readLight(vec2 p){
     vec3 c=max(texture2D(image,p).rgb,0.);
     float y=max(c.r,max(c.g,c.b));
     return c*mix(1.,smoothstep(.23,.93,y),first);
   }
   void main(){
     vec2 d=px*.85; vec3 c=readLight(v)*.28;
     c+=.18*(readLight(v+d)+readLight(v-d)+readLight(v+vec2(-d.x,d.y))+readLight(v+vec2(d.x,-d.y)));
     gl_FragColor=vec4(min(c,vec3(5.)),1.);
   }`,{image:l,px:c,first:u}),p=s(null),m=s(1),h=s(new L(0,0,-100)),g=s(1),_=s(null),v=s(0),y=s(1),x=s(0),S=s(0),C=s(1080),w=Array.from({length:4},()=>s(null)),ee=o(`
   uniform sampler2D frame,l0,l1,l2,l3,previous;
   uniform float reveal,aspect;uniform vec3 probe;
   uniform float age,amount,speed,opening,h;
   void main(){
     vec2 d=v-.5;
     float rr=dot(d,d);
     vec2 fringe=d*(rr*.0038+.0036*speed+.00034);
     vec2 p=v-probe.xy;
     float r=length(p*vec2(aspect,1.));
     float influence=exp(-4.*max(0.,age-probe.z))*opening;
     float edge=exp(-abs(r-.066)*64.)*influence;
     vec2 q0=v+p*influence*(.12*exp(-r*r*270.)-.11*edge);
     fringe+=p*edge*.074;
     vec3 c=vec3(texture2D(frame,q0+fringe).r,texture2D(frame,q0).g,texture2D(frame,q0-fringe).b);
     c+=edge*vec3(.015,.03,.03);
     vec3 a=texture2D(l0,v).rgb*.16+texture2D(l1,v).rgb*.28+texture2D(l2,v).rgb*.45+texture2D(l3,v).rgb*.78;
     vec3 streak=vec3(0.);
     for(int i=-3;i<=3;i++){
       float t=float(i);
       streak+=texture2D(l1,v+vec2(t*.013,0.)).rgb/(1.+abs(t));
     }
     c+=(a+streak*vec3(.019,.029,.04))*amount;
     // Keep black detail and let only the strongest highlights roll off.
     c=max(vec3(0.),c);
     vec3 toe=min(c,.68);
     c=toe+.32*(1.-exp(-max(c-.68,0.)*3.125));
     float y=dot(c,vec3(.23,.66,.11));
     c=mix(vec3(y),c,.92-.04*opening);
     c*=mix(vec3(.86,.99,1.08),vec3(1.03,1.,.98),smoothstep(.06,.6,y));
     c*=1.-(.44-.18*opening)*smoothstep(.10,.49,rr);
     float grain=fract(52.982*fract(dot(gl_FragCoord.xy+floor(age*19.)*vec2(47.91,12.37),vec2(.06711056,.00583715))));
     c+=(grain-.5)*(.019+.014*opening)*min(1.,h/650.);
     if(reveal<1.){
       float s=reveal;
       float w=smoothstep(.02,.96,s);
       float ring=smoothstep(-.27,.29,w*1.41-.31-length(d)*1.19);
       vec2 q=.5+d*(1.-.086*w);
       vec3 old=texture2D(previous,q).rgb;
       c=mix(old,c,ring);
       c+=vec3(.04,.115,.139)*sin(3.14159*ring);
     }
     gl_FragColor=vec4(c,1.);
   }`,{probe:h,aspect:g,previous:p,reveal:m,frame:_,l0:w[0],l1:w[1],l2:w[2],l3:w[3],age:v,amount:y,speed:x,opening:S,h:C}),D=null,O=null,k=[],te=``;function A(){D&&(O||=new R(D.width,D.height,{depthBuffer:!1}),p.value=null,m.value=1,a.material=ee,e.setRenderTarget(O),e.render(r,i),e.setRenderTarget(null),p.value=O.texture)}let j=new re;function N(){D?.dispose(),D=null,O?.dispose(),O=null,p.value=null,k.forEach(e=>e.dispose()),k=[],te=``}function P(){e.getDrawingBufferSize(j);let r=j.x,i=j.y,a=t.quality===`cinematic`||r*i<25e5&&t.quality!==`balanced`?2:0,o=[r,i,a].join(`/`);if(o===te)return;N(),te=o;let s=n?d:I;D=new R(r,i,{depthBuffer:!0,type:s,samples:a}),C.value=i,k=[3,6,12,24].map((e,t)=>{let n=new R(Math.max(2,Math.ceil(r/e)),Math.max(2,Math.ceil(i/e)),{depthBuffer:!1,type:s});return w[t].value=n.texture,n}),_.value=D.texture}return{hold:A,touch(e,t,n){h.value.set(.5+e*.5,.5+t*.5,n)},draw(n,o,s,d,h,_,b){if(t.fx===`off`||t.quality===`performance`){D&&N(),b?b(o):e.render(n,o);return}P(),e.setRenderTarget(D),b?b(o):e.render(n,o);let C=D;a.material=f;for(let t of k)c.value.set(1/C.width,1/C.height),l.value=C.texture,u.value=+(C===D),e.setRenderTarget(t),e.render(r,i),C=t;v.value=s,g.value=o.aspect,m.value=p.value?_:1,S.value=+!!d,x.value=h,y.value=(d?.94:.57)*(t.fx===`low`?.48:t.fx===`high`?1.24:1),a.material=ee,e.setRenderTarget(null),e.render(r,i)},dispose(){N(),a.geometry.dispose(),f.dispose(),ee.dispose()}}}function Ce(e,r){let i=94e3,a=V(23342),o=new Float32Array(i*3),s=new Float32Array(i*2);for(let e=0;e<i;e++){let t=a(),n=t<.55?3.06+a()**1.45*19:t<.78?14.9+(a()+a()-1)*2.1:14+a()*28;o.set([n,a()*G,(a()+a()+a()-1.5)*(.16+.054*n)],e*3),s.set([a(),a()],e*2)}let c=new n;c.setAttribute(`position`,new t(o,3)),c.setAttribute(`seed`,new t(s,2));let l=K(1),u=K(-4),d=K(H(0,0,0)),f=K(0),p=new D(c,new M({transparent:!0,depthWrite:!1,blending:2,uniforms:{time:r,gain:l,radius:u,focusPoint:d,impulse:f},vertexShader:`
   attribute vec2 seed;uniform float time,gain,radius,impulse;uniform vec3 focusPoint;
   varying float intensity; varying vec3 col;
   void main(){
     float r=position.x,a=position.y+time*(.16/sqrt(r)+seed.y*.003);
     float settling=1.-smoothstep(9.,41.,r);
     float arc=.5+.5*cos(r*1.63-a*3.+.35*sin(a*4.+.84*r)+time*.077);
     float cold=smoothstep(3.,22.,r);
     float contour=exp(-abs(radius-r)*4.2);
     float h=position.z*(1.+.2*sin(6.*a-.13*time));
     vec3 pos=vec3(r*cos(a),h,r*sin(a));
     pos.y+=.5*cos(2.*a+r*.26)*cold;
     float pulse=exp(-abs(length(pos-focusPoint)-mod(time*5.,8.))*.71)*impulse;
     vec4 eye=modelViewMatrix*vec4(pos,1.);
     gl_Position=projectionMatrix*eye;
     float rare=seed.x*seed.x*seed.x*seed.x;
     gl_PointSize=clamp((.95+rare*1.91+contour*1.88)*62./max(1.,-eye.z),.84,8.);
     col=mix(vec3(1.,.62,.37),vec3(.37,.68,.96),cold);
     col=mix(col,vec3(.87,.96,1.),seed.y*.47);
     intensity=gain*settling*(.18+.8*rare)*(.092+.26*arc*arc+contour+pulse*.6);
     intensity*=.83+.17*sin(a*5.+seed.y*17.+time);
   }`,fragmentShader:`varying float intensity; varying vec3 col;
    void main(){vec2 s=gl_PointCoord-.5;gl_FragColor=vec4(col,intensity*exp(-dot(s,s)*13.));}`}));p.frustumCulled=!1,e.add(p);let m=B(`#ff9055`,44,19,.18),h=B(`#d2edf9`,60,.46,.36);e.add(m,h),m.position.set(0,0,-.21),h.position.set(0,.11,-.31);let g=B(`#90d6ff`,8,8,.34);return e.add(g),{update({overview:e,flight:t,settings:n,node:a,dt:o}){if(p.visible=m.visible=h.visible=(e||t)&&n.fx!==`off`,!p.visible){g.visible=!1;return}let s=a?.b.track||-1,c=o?1-Math.exp(-o*6):1;u.value=s,f.value+=(Number(!!a)-f.value)*c,a&&d.value.copy(a.pos),l.value=(e?.88:.24)*(n.fx===`low`?.61:1),p.geometry.setDrawRange(0,n.quality===`performance`?24e3:innerWidth<750?45e3:i),m.material.opacity=.25*l.value,h.material.opacity=l.value*(.39+.1*Math.cos(r.value*.74)),g.visible=!!a&&e,g.visible&&(g.position.copy(a.pos),g.scale.setScalar(a.b.r*9),g.material.opacity=f.value*.67)}}}var we=`
 uniform vec3 earth;
 uniform vec2 px;
 uniform float head;
 vec3 pointOnPath(vec3 start, float u) {
   vec3 chord=earth-start;
   float span=length(chord);
   if(span<.01){
     float a=u*6.2831853;
     return earth+vec3(2.16*cos(a),1.22*sin(a)+.43*cos(a),-1.72*sin(a));
   }
   vec3 rise=vec3(.08*chord.z, 2.18+.216*span, -.08*chord.x);
   return mix(start,earth,u)+4.*u*(1.-u)*rise;
 }`;function Te(e,r,i){let a=new u;a.name=`Mission returns`,a.visible=!1,e.add(a);let o={earth:{value:r.earth.pos},origin:{value:new L},px:{value:new re},head:{value:.5},density:{value:1}},s={uniforms:o,transparent:!0,depthTest:!0,depthWrite:!1,blending:2},l=new m().copy(new E(1,2,96)),d=new p(new Float32Array(4*Object.keys(r).length),4);d.setUsage(c),l.setAttribute(`originKind`,d),l.instanceCount=0;let f=new b(l,new M({...s,side:2,forceSinglePass:!0,vertexShader:we+`
     attribute vec4 originKind;
     varying vec3 coord;
     void main(){
       float u=position.x+.5;
       vec4 here=projectionMatrix*modelViewMatrix*vec4(pointOnPath(originKind.xyz,u),1.);
       vec4 nextP=projectionMatrix*modelViewMatrix*vec4(pointOnPath(originKind.xyz,u+.001),1.);
       vec2 chord=(nextP.xy*here.w-here.xy*nextP.w)/px;
       vec2 across=vec2(-chord.y,chord.x)/max(.00001,length(chord));
       float side=position.y*3.;
       here.xy+=across*side*px*here.w;
       coord=vec3(u,side,originKind.w);
       gl_Position=here;
     }`,fragmentShader:`
     varying vec3 coord;
     uniform float head;
     void main(){
       float d=abs(coord.y);
       float selected=step(1.5,coord.z);
       float finished=step(.5,coord.z)*(1.-selected);
       float wake=smoothstep(-.01,.02,head-coord.x)*(1.-smoothstep(.02,.24,head-coord.x));
       vec3 pearl=mix(vec3(1.,.63,.28),vec3(.86,.96,1.),smoothstep(.48,1.,coord.x));
       vec3 color=mix(mix(vec3(.45,.68,.86),vec3(.51,.93,.86),finished),pearl,selected);
       float stroke=exp(-d*d*2.21);
       float light=selected*(.45+.38*wake);
       float ink=stroke*(.16+.07*finished+light)+exp(-d*d*.46)*light*.15;
       gl_FragColor=vec4(color,ink);
     }`}));f.frustumCulled=!1;let h=new ie;f.onBeforeRender=e=>{e.getCurrentViewport(h);let t=o.density.value=e.getPixelRatio();o.px.value.set(2*t/h.z,2*t/h.w)};let g=V(708),_=new Float32Array(120);for(let e=1;e<40;++e)_[e*3]=.01+.19*g(),_[e*3+1]=g()+g()-1,_[e*3+2]=g()+g()-1;let v=new n;v.setAttribute(`position`,new t(_,3));let y=new D(v,new M({...s,vertexShader:we+`
     uniform vec3 origin;
     uniform float density;
     varying float beacon,signalStrength;
     void main(){
       float u=head-position.x;
       beacon=1.-step(.001,position.x);
       vec4 p=projectionMatrix*modelViewMatrix*vec4(pointOnPath(origin,max(0.,u)),1.);
       p.xy+=px*position.yz*(2.+38.*position.x)*p.w;
       gl_Position=p;
       gl_PointSize=density*mix(2.2,19.,beacon);
       signalStrength=smoothstep(.0,.12,u)*(1.-smoothstep(.87,1.,u))*(1.-smoothstep(.0,.21,position.x));
     }`,fragmentShader:`
     varying float beacon,signalStrength;
     void main(){
       vec2 pos=gl_PointCoord-.5;
       float r=dot(pos,pos);
       float glow=exp(-r*29.)*.32+exp(-r*380.)*1.39;
       float alpha=mix(.72*exp(-r*12.),glow,beacon)*signalStrength;
       gl_FragColor=vec4(mix(vec3(1.,.63,.29),vec3(1.,.986,.91),exp(-r*140.)),alpha);
     }`}));y.frustumCulled=!1,y.renderOrder=1,a.add(f,y);let x=[],S=null,C=.3,w=!0;function T(e){let t=new Set(Array.isArray(e?.saved)?e.saved:[]),n=new Set(Array.isArray(e?.done)?e.done:[]),i=Object.hasOwn(r,e?.active)?r[e.active]:null;i!==S&&(C=.14),S=i,x=[];for(let e of Object.values(r)){let r=e.b.id;(e===S||t.has(r)||n.has(r))&&x.push({node:e,kind:e===S?2:+!!n.has(r)})}l.instanceCount=x.length,y.visible=!!S,w=!0}let ee=e=>T(e.detail);return T(window.atlasPaths),window.addEventListener(`atlas:paths`,ee),{update(e,t,n){if(a.visible=!!(e&&x.length),!a.visible){w=!0;return}if(w||n){for(let e=0;e<x.length;e++){let{node:t,kind:n}=x[e],r=t.pos;d.setXYZW(e,r.x,r.y,r.z,n)}d.needsUpdate=!0,w=!1}if(!S)return;o.origin.value.copy(S.pos);let r=i.reduced||i.fx===`off`;r||(C=(C+t*.192)%1),o.head.value=r?.56:C,v.setDrawRange(0,r?1:i.fx===`low`?15:40)},dispose(){window.removeEventListener(`atlas:paths`,ee),ge(a)}}}function Ee(t,r,i){let o=new u;t.add(o);let c={},d=[],p=[],m=V(153),v=()=>m()+m()+m()-1.5,T=null,ee=!1,E=!1,te=new u;o.add(te);let A=Ce(te,r),ne=new b(new j(1.1,1.108,112),new x({color:12124159,transparent:!0,opacity:.64,side:2,depthWrite:!1}));o.add(ne);for(let e of le){let t=new u;t.scale.setScalar(e.r),o.add(t);let r=e.angle*Math.PI/180,i=H(e.track*Math.cos(r),0,e.track*Math.sin(r));e.parent&&i.add(c[e.parent].root.position),t.position.copy(i);let a=W(t,new N(1,36,20),new S({color:e.tint,emissive:e.tint,emissiveIntensity:e.id===`sun`?1:.08}));if(c[e.id]={root:t,bin:null,b:e,pos:t.position,phase:r,placeholder:a},e.track){let t=new _(new n().setFromPoints(Array.from({length:280},(t,n)=>H(e.track*Math.cos(n*G/280),0,e.track*Math.sin(n*G/280)))),new g({color:e.parent?10861243:10928072,opacity:e.parent?.21:.245,transparent:!0,depthWrite:!1}));e.parent&&t.position.copy(c[e.parent].root.position),o.add(t),d.push({line:t,b:e})}let s=new b(new N(1.03,14,10),me(`#fff`));s.visible=!1,s.userData.id=e.id,t.add(s),p.push(s)}let M=Te(o,c,i),P=new s(16773340,2);P.position.set(-6,6,9),o.add(P,new e(16777215,.12));let F=new h(new f(1,0),new C({roughness:.96,flatShading:!0}),2e3),I=new w;for(let e=0;e<F.count;e++){let t=G*m(),n=15.55+v()*1.23,r=.012+m()**5*.089;I.position.set(n*Math.cos(t),v()*.73,n*Math.sin(t)),I.rotation.set(m()*6,m()*6,m()*6),I.scale.set(r,r*(.52+m()*.6),r*(.51+m()*.82)),I.updateMatrix(),F.setMatrixAt(e,I.matrix),F.setColorAt(e,new a().setHSL(.09+m()*.05,.22,.42+m()*.38))}te.add(F);let re=[];for(let e=0;e<2;e++){let e=new u;te.add(e);let t=B(`#9bfbff`,2.75,2.75,.9);e.add(t),W(e,new f(.048,1),me(`#c9ffff`));let r=new n,i=[],a=[];for(let e=0;e<950;e++){let e=m()**2,t=.015+e*.4;i.push(-e*6,t*v()+e*e*.54,t*v()),a.push(.42*(1-e),.78*(1-e),1-e)}r.setAttribute(`position`,new l(i,3)),r.setAttribute(`color`,new l(a,3)),e.add(new D(r,new O({vertexColors:!0,size:.056,transparent:!0,opacity:.32,depthWrite:!1,blending:2}))),re.push(e)}let L=new u;t.add(L);let ie=[],R=[];for(let e=0;e<46e3;e++){let t=m(),n=2+t**.7*78,r=e%4*Math.PI/2+Math.log(n)*2.3+v()*(.28+.03/(.02+t)),i=.2+m()**5*.76,o=new a().setHSL((.056+t*.61+v()*.24+1)%1,.34+m()*.51,i);ie.push(n*Math.cos(r),v()*(.42+n*.032),n*Math.sin(r)),R.push(o.r,o.g,o.b)}function ae(e,t,r,i){let a=new n;return a.setAttribute(`position`,new l(e,3)),a.setAttribute(`color`,new l(t,3)),new D(a,new O({vertexColors:!0,size:r,opacity:i,transparent:!0,depthWrite:!1,blending:2}))}let oe=ae(ie,R,.42,.44);L.add(oe),L.add(B(`#ffcf9b`,66,40,.98)),L.visible=!1;let se=oe.clone();se.material=oe.material.clone(),se.material.opacity=.21,se.material.size=.32,se.position.set(-33,10,-87),se.rotation.set(.35,.65,.43),o.add(se);let ce=B(`#7cadff`,14,14,.32);c.earth.root.add(ce);let z=B(`#fdb570`,12,9,.64);c.sun.root.add(z);function ue(e,t){if(ee){t.dispose();return}let n=c[e];n.placeholder.visible=!1,n.bin=t,n.root.add(t.group)}async function de(e,t){if(E)return;E=!0,T=e.saturnPass;for(let n of le.filter(e=>e.id!==`earth`)){let r=e.createBody(n.id,{quality:i.quality,reduced:i.reduced,onAsset:t});ue(n.id,r)}let n=await U();if(ee){n.dispose(),n.earth.material.dispose(),n.earth.geometry.dispose();return}let r=n.earth;r.rotation.set(.35,-1.3,.12,`XYZ`);let a=n.uniforms.sun.value,o=new k;ue(`earth`,{group:r,mode(){},illuminate(e){a.copy(e).applyQuaternion(o.copy(r.quaternion).invert()).normalize()},umbra(e){e?n.uniforms.umbra.value.copy(e).applyQuaternion(o):n.uniforms.umbra.value.setScalar(0)},update(e,t,i){r.rotation.set(.35,-1.3+e*.019,.12),n.uniforms.drift.value=e*21e-5,a.copy(i).applyQuaternion(o.copy(r.quaternion).invert()).normalize()},dispose(){n.dispose(),r.material.dispose(),r.geometry.dispose()}})}function fe(e,t=1){let n=c[e];return n.pos.clone().add(H(.05,.35,t).multiplyScalar(n.b.r))}let pe=H(0,0,1),he=H(-.84,.5,-.09).normalize(),ge=``,K=0;function _e(e,t,n,r,{overview:a=!1,flight:o=!1,eclipse:s=!1,context:l=``,showRing:u=!0,galactic:f=0,spin:p=0,science:m=!1}={}){let h=c[n],g=a?1:o?.24:0,_=i.reduced?0:e;p&&(K+=t*p*.42);for(let e of Object.values(c)){let r=e.b,o=h===e;if(r.track&&p){let t=e.phase+K*(r.parent?.48:1/Math.sqrt(r.track));e.pos.set(r.track*Math.cos(t),0,r.track*Math.sin(t)),r.parent&&e.pos.add(c[r.parent].pos)}let u=o||!a&&h?.b.parent===r.id;if(!e.restore){let s=a||o||l===`scale`?1:r.parent===n?.62:h?.b.parent===r.id?.55:.027,c=i.reduced||!t||!e.lens||l?1:1-Math.exp(-6*t);e.lens=(e.lens??1)+(s-(e.lens??1))*c,e.root.scale.setScalar(e.lens*r.r)}e.root.visible=!f||f<.6,l===`earthrise`&&![`moon`,`earth`].includes(r.id)&&(e.root.visible=!1),s&&(e.root.visible=!1),e.bin&&e.root.visible&&(pe.copy(e.pos).negate().normalize(),m||pe.lerp(he,u?.98:.61).normalize(),e.bin.update(_,t,pe,+!!u))}M.update(a&&!o&&!s&&!l&&!f,t,p),te.visible=!s&&!l&&(!h||a||o),A.update({overview:a,flight:o,settings:i,node:c[ge],dt:t}),F.rotation.y=_*.009,re.forEach((e,t)=>{let n=_*.025+t*2.34-2.1;e.position.set(Math.sin(n)*32,6*Math.cos(n-.25)+t*3,Math.cos(n)*29),e.rotation.set(0,n,-.08)});for(let{line:e,b:n}of d){n.parent&&e.position.copy(c[n.parent].pos),e.visible=u&&g>0&&!s;let r=(ge===n.id?.84:n.parent?.11:ge?.1:.25)*g;e.material.opacity=t?y.damp(e.material.opacity,r,7,t):r}if(ne.visible=!!ge&&a,ne.visible){let e=c[ge];ne.position.copy(e.pos),ne.quaternion.copy(r.quaternion),ne.scale.setScalar(e.b.r*1.14)}L.visible=f>0,oe.material.opacity=.61*f,L.rotation.y=e*.006,se.visible=!l&&f===0&&!s,ce.visible=a,z.visible=a,se.material.opacity=a?.048:.04}return{group:o,nodes:c,objects:p,setup:de,update:_e,galaxy:L,place:fe,hover(e){ge=e},pass(e){return T?.(e)},mode(e,t){c[e]?.bin?.mode(t)},dispose(){ee=!0,M.dispose();for(let e of Object.values(c))e.bin?.dispose()}}}function De(e){let t=V(6502),r=new n,i=[],a=[];for(let e=0;e<2600;e++){let n=t()*Math.PI*2,r=.105+t()**.65*2.48,o=Math.sin(n)*r,s=Math.cos(n)*r,c=t();for(let t=0;t<2;t++)i.push(o,s,c),a.push(t,e%11)}r.setAttribute(`position`,new l(i,3)),r.setAttribute(`uv`,new l(a,2));let o=K(),s=K(),c=K(1),u=new M({transparent:!0,depthTest:!1,depthWrite:!1,blending:2,uniforms:{clock:s,intensity:o,aspect:c},vertexShader:`uniform float clock,intensity,aspect;varying vec4 pigment;
  void main(){
   float life=fract(position.z+clock*.85);
   float l=mix(.03,.33,intensity)*(.4+position.z);
   float depth=3.1*(1.-life)+.06+l*uv.x;
   float a=.53*life-.12*uv.x*intensity+.8*clock;
   vec2 p=mat2(cos(a),sin(a),-sin(a),cos(a))*position.xy/depth;
   p.x/=aspect;
   vec3 color=mix(vec3(.27,.64,.96),vec3(.73,1.,.95),position.z);
   if(uv.y<2.)color=vec3(.96,.53,.3);
   pigment=vec4(color,intensity*.57*(.2+position.z)*(1.-uv.x)*smoothstep(.1,.75,life)*(1.-smoothstep(.9,1.,life)));
   gl_Position=vec4(p,0.,1.);
  }`,fragmentShader:`varying vec4 pigment;void main(){gl_FragColor=pigment;}`}),d=new v(r,u);return d.renderOrder=100,d.frustumCulled=!1,d.visible=!1,e.add(d),(e,t,n)=>{d.visible=e>.001,o.value=e,s.value=t,c.value=n}}function Oe(e,t){let n=new u;e.add(n);let r=K(0);for(let e=0;e<5;e++){let i=new E(1,1,660,18),a=new M({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{time:t,phase:r,band:K(e)},vertexShader:`varying vec2 q;uniform float band,time,phase;varying float amp;
     void main(){
       float a=uv.x*6.28318530718;
       float t=time*.16+phase*3.;
       float u=sin(a*7.+cos(a*5.+t)*1.8+.33*band+t);
       float f=sin(a*15.+u+t*.7)*.018+.041*u;
       float p=.33+band*.038+f+.18*sin(a*2.+t*.6)+.017*uv.y*cos(25.*a);
       float h=1.012+uv.y*(.068+.031*abs(u)+.011*cos(a*17.+t));
       vec3 ray=vec3(sin(p)*cos(a),cos(p),sin(p)*sin(a));
       amp=.55+.45*sin(4.*a+band*.3+t);q=uv;
       gl_Position=projectionMatrix*modelViewMatrix*vec4(ray*h,1.);
     }`,fragmentShader:`varying vec2 q;uniform float band,time,phase;varying float amp;
      void main(){
       float a=q.x*6.2831853,t=time*.51+phase;
       float hair=.58+.21*sin(a*193.+cos(a*23.+t)*3.+t)+.21*sin(a*131.-t);
       float glow=smoothstep(.0,.14,q.y)*pow(clamp(1.-q.y,0.,1.),1.74);
       vec3 col=mix(vec3(.1,1.,.68),vec3(.3,.3,1.),smoothstep(.1,.72,q.y));
       col+=vec3(.92,.2,.59)*pow(max(q.y,0.),3.);
       gl_FragColor=vec4(col,glow*hair*(.26+.74*amp)*.92);
      }`}),o=new b(i,a);o.frustumCulled=!1,n.add(o)}return{hide(){n.visible=!1},draw(e,t,i){n.visible=!0,n.position.copy(e),n.rotation.set(.35,.12+.41*i,.1),n.scale.setScalar(t),r.value=i;let a=-.88+1.83*i,o=1.23+.12*Math.cos(G*i);return{eye:e.clone().add(H(Math.sin(a)*.75,o,Math.cos(a)*.75).multiplyScalar(t)),center:e.clone().add(H(-.16,.91,-.06).multiplyScalar(t)),up:H(0,1,0),fov:59}}}}var ke=e=>Math.min(1,Math.max(0,e)),q=e=>ke(e)**2*(3-2*ke(e)),J=y.lerp,Ae=H(0,1,0),Y=(e,t,n=45,r=Ae)=>({eye:e,center:t,fov:n,up:r});function je(e,t,r,s,c){let d=new u;e.add(d);let f={aurora:16,rings:15,eclipse:17,shadow:17,scale:24,earthrise:12,skim:14,sound:999999,flare:7,storm:13,pole:14,surface:9},p=W(d,new F(.014,9e-4,8,60),me(16767634)),m=B(`#ffe0aa`,.11,.11,.7);p.add(m);let h=new ne,g=new u,_=H(568,1.12,538);h.background=new a(529700),h.add(g),g.position.copy(_),g.scale.setScalar(100);let v,y=!1,b,x;async function S(){if(y)return;y=!0,b=_e(g,{suit:{value:H(.18,.86,1)},time:r}),b.root.scale.setScalar(.01),b.root.visible=!0,b.root.rotation.y=-1.1;let e=W(g,new i(.019,64),new M({transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 q;void main(){float r=length(q-.5);gl_FragColor=vec4(.19,.83,1.,.44*exp(-r*8.)+.3*exp(-220.*abs(r-.28)));}`}));e.rotation.x=-Math.PI/2;for(let e=1;e<=4;e++){let t=W(g,new j(.01*e,.01008*e,128),me(4757141,.32/e));t.rotation.x=-Math.PI/2,t.position.y=-16e-5}let t=W(g,new j(.009,.00925,40),me(7068609));t.rotation.x=-Math.PI/2;let n=W(g,new o(.012,.014,.012,64),pe(r,.52,.14));n.position.y=-.006;try{let[{makeDistrict:e},t,n]=await Promise.all([ue(()=>import(`./london-district-KEgEiqY_.js`),__vite__mapDeps([0,1,2]),import.meta.url),fetch(`./geo/london-osm.json`).then(e=>e.json()),fetch(`./terrestrial/streets.json`).then(e=>e.json()).catch(()=>({roads:[]}))]);if(w)return;v=e(c,h,t,n.roads,_,innerWidth<750,{night:1,levels:[1,1,1,1,1,1],chart:1,activity:1}),s.invalidate()}catch{s.hint(`The city model could not load. The rest of the journey is available.`)}}function C(){let e=[],t=V(471),i=[];for(let n=0;n<65e3;n++){let r=t()*G,a=n<3e4?t()*G:Math.floor(t()*18)*G/18+.004*t()+r*1.8,o=n<3e4?.48+.08*t():.58;e.push(r,a,o),i.push(t(),t(),t())}let a=new n;a.setAttribute(`position`,new l(e,3)),a.setAttribute(`seed`,new l(i,3));let o={value:0},s={value:0},c=new M({transparent:!0,depthWrite:!1,blending:2,uniforms:{time:r,level:o,band:s},vertexShader:`attribute vec3 seed;uniform float time,level,band;varying vec3 hue;
       void main(){
       float a=position.x,b=position.y,r=position.z;
       float beat=level*.65+.12*band;
       float R=1.48+sin(4.*a+time*.6)*(.22+beat)+cos(3.*a-2.*b-time*.26)*.14;
       vec3 p=vec3(cos(a)*(R+r*cos(b)),r*sin(b)+(.7+beat)*cos(a*3.+time*.52),sin(a)*(R+r*cos(b)));
       p+=normalize(p)*sin(a*24.+b*8.+time)*band*.25;
       gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
       gl_PointSize=1.3+seed.y*1.65+2.8*beat;
       hue=.56+.43*cos(a+b*.22+vec3(.0,2.,4.)+time*.26);
       }`,fragmentShader:`varying vec3 hue;void main(){gl_FragColor=vec4(hue,.89*exp(-12.*pow(length(gl_PointCoord-.5),2.)));}`}),u=new D(a,c);return d.add(u),u.frustumCulled=!1,{points:u,level:o,band:s}}let w=!1,T;function ee(){d.visible=!1,T?.hide(),g.visible=!1,p.visible=!1;let{earth:e,moon:n,sun:r}=t.nodes;for(let t of[e,n,r])t.root.scale.setScalar(t.b.r),t.restore&&(t.pos.copy(t.restore),delete t.restore);t.nodes.earth.bin?.umbra(null),t.group.visible=!0,t.galaxy.visible=!1,x&&(x.points.visible=!1),s.hint(``),s.shutter(0)}function E(e){for(let n of Object.values(t.nodes))n.root.visible=e.includes(n.b.id)}function O(e,n,r){let i=t.nodes[e];i.restore||=i.pos.clone(),i.pos.copy(n),i.root.scale.setScalar(r)}function k(e,n,i,a,o,c,l){let u=t.nodes[a],f=u.b.r,m=u.pos,h=r.value,v=innerWidth<innerHeight,y=v?1.6:1;if(d.visible=!0,e===`aurora`)return E([`earth`]),T??=Oe(d,r),u.bin?.update(h,c,H(-.43,-.98,.06).normalize(),1),T.draw(m,f,n);if(e===`rings`){let e=t.pass(n);if(e)return E([`saturn`,`titan`]),Y(e.position.clone().multiplyScalar(f).add(m),e.target.clone().multiplyScalar(f).add(m),58,e.up)}if(e===`sound`)return E([]),x??=C(),x.points.visible=!0,x.points.rotation.set(.54+l.y*.34,h*.17+l.x,.18),x.level.value=o.reduced?0:s.energy(),x.band.value=o.reduced?0:s.energy(!0),Y(H(0,0,6.2*y),H(0,0,0),48);if(e===`eclipse`||e===`shadow`){if(E([`earth`,`sun`,`moon`]),O(`sun`,H(0,0,-18),2.42),O(`moon`,H((n-.5)*4.78,.015,-3),.55),O(`earth`,H(0,0,1.9),.9),e===`shadow`){let e=t.nodes.earth.bin;e?.update(h,c,H(0,0,-1),1);let r=(n-.5)*2.86;return e?.umbra(H(Math.sin(r),.12,-Math.cos(r)).normalize()),Y(H(.36+.6*n,.59,-.94),H(0,.03,1.9),44)}return t.nodes.earth.root.visible=!1,t.nodes.moon.bin?.update(h,c,H(0,0,-1),1),Y(H(0,0,.98),H(0,0,-18),v?43:30)}if(e===`earthrise`){E([`earth`,`moon`]),O(`earth`,H(.31,1.67,-11),1.35),O(`moon`,H(0,-2.6,0),3.07),u.bin?.update(h,c,H(-.78,.21,.32).normalize(),1);let e=3.62+n*.59;return Y(H(-.72+n*1.15,-.45+2.13*q(n),e),H(0,1.14,-5),v?50:33)}if(e===`scale`){if(S(),b?.pose(0,0,h),n<.45){E([]),g.visible=!0;let e=ke(n/.45),t=4.2*1040**q(e),r=.074+1.1*e,i=2.15+1.94*q(e*1.15);s.hint(e<.32?`01 / Human scale`:e<.65?`02 / The riverbank`:`03 / Central London · © OpenStreetMap contributors`),s.shutter(q((n-.407)/.043));let a=_.clone().add(H(0,.89,0));return{...Y(a.clone().add(H(Math.sin(i)*t*Math.cos(r),Math.sin(r)*t,Math.cos(i)*t*Math.cos(r))),a,49),city:!0}}g.visible=!1,s.shutter(1-q((n-.45)/.04));let e=1.78+q((n-.45)/.365)**2*57,r=t.nodes.earth.bin;if(r&&n<.68){let e=q((n-.515)/.165);r.group.rotation.set(J(.898,.35,e),J(-Math.PI/2,-1.3+h*.019,e),.12*e),r.illuminate(H(-.3,.66,.78).normalize())}let i=t.nodes.earth.pos.clone();if(n<.65&&E([`earth`,`moon`]),n>.77){let e=q((n-.77)/.23);return t.galaxy.visible=!0,t.galaxy.children[0].material.opacity=.7*e,t.galaxy.children[1].material.opacity=e,t.group.scale.setScalar(1-e*.999),Y(H(0,28+e*117,50+e*95),H(0,0,0),52)}s.hint(n<.549?`04 / Across a continent`:n<.69?`05 / Earth and Moon`:`06 / Solar neighbourhood`);let a=i.multiplyScalar(1-q((n-.56)/.225));return Y(a.clone().add(H(0,e*.48*q((n-.51)/.15),e)),a,50)}if(z[e]&&u.bin?.pointAt){let r=z[e];t.mode(a,`site`);let i=u.bin.pointAt(r[1],r[2],1).normalize(),o=m.clone().addScaledVector(i,f*1.013),s=Ae.clone().addScaledVector(i,-i.y).normalize(),l=H().crossVectors(i,s),d=o.clone().addScaledVector(i,f*(.86-.65*q(n))).addScaledVector(l,f*(1-q(n))*.4).addScaledVector(s,-f*.09);return p.position.copy(o),p.visible=!0,p.quaternion.setFromUnitVectors(H(0,0,1),i),p.scale.setScalar(f*(.74+.1*Math.cos(2*h))),u.bin.update(h,c,i.clone().addScaledVector(s,.92).normalize(),1),Y(d,o,44,s)}if(e===`storm`&&u.bin?.pointAt){let e=u.bin.pointAt(...a===`jupiter`?[-21,-47]:[-19,14],1).normalize(),t=Ae.clone().addScaledVector(e,-e.y).normalize(),r=H().crossVectors(e,t),i=q(n),o=Math.sin(i*Math.PI),s=m.clone().addScaledVector(e,f*(3.1-1.8*o)).addScaledVector(r,f*(.61-1.22*i));return u.bin.update(h,c,e.clone().addScaledVector(t,.5).normalize(),1),Y(s,m.clone().addScaledVector(e,f*.9),45,t)}if([`skim`,`flare`,`storm`,`surface`,`pole`].includes(e)){let t=q(n),r=e===`skim`||e===`storm`,i=e===`pole`?t*2.18:Math.sin(t*Math.PI)*.17-.13,a=(e===`storm`?-.76:-.92)+t*(e===`pole`?.56:1.92),o=(3.66-(3.66-(e===`flare`?1.74:r?1.19:1.64))*Math.max(0,Math.sin(n*3.14159))**.76)*f,s=H(Math.sin(a)*Math.cos(i),Math.sin(i),Math.cos(a)*Math.cos(i)),c=H(-Math.sin(i)*Math.sin(a),Math.cos(i),-Math.sin(i)*Math.cos(a));return Y(m.clone().addScaledVector(s,o),m.clone().addScaledVector(c,f*(e===`storm`?-.24:.75)*Math.sin(n*3.14)),47,c)}return i}return{reset(){ee(),t.group.scale.setScalar(1)},draw(e,n,...r){return e===`scale`&&(t.group.scale.setScalar(1),n>.77&&s.hint(`07 / A spiral galaxy · artistic view`)),k(e,n,...r)},length:e=>f[e]||10,renderCity(e){v?v.draw(e,r.value,!0,performance.now()):c.render(h,e)},dispose(){w=!0,v?.dispose(),ge(h),ge(d)}}}var X=y.clamp,Me=e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,Ne=e=>{let t=X(e,0,1);return t*t*(3-2*t)},Pe=Math.PI/180,Fe=H(0,1,0);function Ie(e,t,n){let r=document.createElement(`canvas`),i=r.getContext(`webgl2`,{alpha:!1,antialias:!0,powerPreference:`high-performance`});if(!i)throw Error(`Graphics acceleration unavailable`);let a=new ae({canvas:r,context:i,antialias:!0,alpha:!1});a.setClearColor(198153),e.prepend(r),r.tabIndex=0,r.setAttribute(`aria-label`,`3D environment. Drag to orbit, pinch or scroll to zoom. Use the arrow keys to turn.`);let o=new ne,s=new ee(46,1,.005,600),c=new AbortController,l=c.signal,d=K(0),f=fe(),p=ve(d,$),m=xe(d,innerWidth<740),h=Se(a,t),g=new re,_=new u;_.add(p.root,m.particles),o.add(f.sky,_);let v=Ee(o,d,t),b=je(o,v,d,n,a),x=m.u,S=De(o),C,w,T=!0,E=!1,D=0,O=0,k=0,A=``,j=``,M=``,N=null,P=0,F=!0,I=1,L=0,ie=0,R=0,z=``,B=!1,pe,V=0,U=!1,W=!1,G=0,me,he=0,_e=0,ye=0,be=0,Ce=0,we=0,Te=!1,Oe=0,ke=0,q=new Map(Object.entries(ce(`cameras`,{})||{})),J=new Map,Ae=new re,Y=new te,Ie=H(0,0,0),Z={yaw:0,pitch:.5,zoom:1},Q={...Z},Le={eye:H(0,0,5),center:H(0,0,0),up:Fe.clone(),fov:46},Re=new Map,ze=new Map,Be=`http://www.w3.org/2000/svg`,Ve=document.createElementNS(Be,`svg`);Ve.setAttribute(`aria-hidden`,`true`),Ve.setAttribute(`class`,`guides`),e.append(Ve);for(let t of le){let n=document.createElement(`button`);n.className=`orbtag`,n.hidden=!0,n.dataset.go=`world/`+t.id,n.innerHTML=`<i></i><span>`+t.name+`</span>`,n.setAttribute(`aria-label`,`Visit `+t.name),n.onpointerenter=()=>{z=t.id,v.hover(z),$()},n.onpointerleave=()=>{z=``,v.hover(``),$()},e.append(n),Re.set(t.id,n);let r=document.createElementNS(Be,`line`);Ve.append(r),ze.set(t.id,r)}function $(){T||document.hidden||E||D||(D=requestAnimationFrame(et))}function He(){C=e.clientWidth||innerWidth,w=e.clientHeight||innerHeight,s.aspect=C/w,s.updateProjectionMatrix();let[n,r,i]=se[t.quality]||se.auto,o=Math.min(Math.max(devicePixelRatio,1.12),n,Math.sqrt(r*135e4/(C*w)))*I;a.setPixelRatio(o),a.setSize(C,w,!1),x.pixels.value=Math.min(1.8,o*w/850+.24),m.setDensity(i*(t.fx===`low`?.66:1)),$()}function Ue(){if(!pe){let e=Object.assign({"./bodies.js":()=>ue(()=>import(`./bodies-Dndnmvlf.js`),__vite__mapDeps([3,1]),import.meta.url)})[`./bodies.js`];e&&(pe=e().then(e=>v.setup(e,()=>{$()})).then(()=>{B=!0,j&&M&&!N&&v.mode(j,M),$()}).catch(e=>n.error(e)))}}function We(){t.reduced&&(ye=0,be=0,F=!1,R=0,Ye()),I=1,He()}function Ge(e,t,n,r={}){e.addEventListener(t,n,{...r,signal:l})}function Ke(){let e=H(0,0,0),n=H(0,1,0),r=de(j),i=s.aspect<.85,a=58.85*Math.max(1.045,(i?1.28:1.52)/s.aspect)/Q.zoom,o=48;if(r){let t=v.nodes[r.id];e.copy(t.pos),a=([`saturn`,`uranus`].includes(r.id)?6.68:r.id===`sun`?4.22:3.96)*Math.max(1,(r.id===`saturn`?1.04:.94)/s.aspect)*r.r/Q.zoom,a=Math.max(r.r*(r.id===`saturn`?2.6:1.15),a),o=41}let c=H(Math.sin(Q.yaw)*Math.cos(Q.pitch),Math.sin(Q.pitch),Math.cos(Q.yaw)*Math.cos(Q.pitch)),l=e.clone().addScaledVector(c,a);if(!t.reduced&&A!==`artifact`){let e=R?0:r?.r*.042||.55;l.x+=e*(g.x+.48*Math.sin(k*.24)),l.y+=e*(g.y+.34*Math.sin(k*.36))}return r?i?e.y-=a*.092:e.addScaledVector(H().crossVectors(c,n).normalize(),a*.147):(e.y-=a*(i?.029:.028),n.applyAxisAngle(c,i?-.85:-.14)),{eye:l,center:e,up:n,fov:o}}function qe(){A&&A!==`artifact`&&!M&&(q.set([A,j,M].join(`/`),{...Z}),oe(`cameras`,Object.fromEntries(q)))}function Je(e,i=!0){he=0,U=W=!1,V=0,n.eclipse(!1),i&&qe();let[a,o,c]=e.split(`/`),l=A,u=j,d=!!(M||c);d&&l&&i&&!t.reduced&&!t.fast&&h.hold(),j&&v.mode(j,`normal`),A=a,j=a===`world`?o:``,M=c||``,r.style.cursor=A===`artifact`?`pointer`:`grab`,z=``,v.hover(``),b.reset(),ye=be=0,Te=!1;for(let e of Re.values())e.hidden=!0;if(Ve.style.display=`none`,A===`artifact`){N=null,P=0,Oe=k,_e=0,Ae.set(0,0),R=0,we=k,n.progress(0,!1),$();return}Ue(),i||(q.delete([A,j,M].join(`/`)),oe(`cameras`,Object.fromEntries(q)));let f=j?{sun:-.35,mercury:.18,venus:.2,earth:-.22,moon:.11,mars:.32,saturn:-.15,jupiter:.16,uranus:-.42,neptune:.31,io:.28,europa:.32,titan:-.26}[j]:0,p=i&&q.get([A,j,M].join(`/`))||{yaw:f,pitch:j?j===`saturn`?.26:.14:.53,zoom:1};Object.assign(Z,p),Object.assign(Q,Z),j&&M&&v.mode(j,M===`rings`?`normal`:M);let m=l===`artifact`&&a===`system`,g=t.reduced||t.fast||!l||!i,_=k,y=g?0:m?4.15:d?1.16:j===u?.72:j?2.5:1.95;N=y?{start:_,duration:y,intro:m,stageChange:d,from:s.position.clone(),look:Le.center.clone(),up:s.up.clone(),fov:s.fov,fromBody:u}:null,we=k+y,P=0,F=!t.reduced,ke=0,(!N||d)&&M&&v.mode(j,M),t.reduced&&M&&(P=M===`eclipse`||M===`shadow`?.5:M===`earthrise`?.87:M===`rings`?.47:.61),n.progress(0,!!N),$()}function Ye(){N&&(M&&v.mode(j,M),N=null,we=k),A===`artifact`&&(Oe=k-15),Object.assign(Q,Z),Te=!0,n.progress(1,!1),$()}function Xe(e){if(!N)return e;let t=X((k-N.start)/N.duration,0,1);if(t>=1)return N=null,n.progress(1,!1),n.arrive(),e;if(n.progress(t,!0),N.intro){let n=1-(1-X((t-.52)/.48,0,1))**3,r=e.eye.clone().multiplyScalar(1+1.5*(1-n));return r.applyAxisAngle(Fe,(1-n)*-.88),{...e,eye:r,fov:e.fov+(1-n)*18}}if(N.stageChange)return e;let r=Me(t),i=Math.sin(r*Math.PI),a=e.eye.distanceTo(N.from),o=N.from.clone().lerp(e.eye,r);o.y+=i*a*.23,o.x+=i*a*.095*Math.sin((de(j)?.index||3)*2.1);let s=N.look.clone().lerp(e.center,Ne(t*1.15)),c=N.up.clone().lerp(e.up,r);return c.x+=.088*i,{eye:o,center:s,up:c.normalize(),fov:y.lerp(N.fov,e.fov,r)+i*Math.min(a*.56,14)}}function Ze(e){s.far=e.city?22e3:600,s.position.copy(e.eye),s.up.copy(e.up),s.fov=e.fov,s.near=M===`rings`?.001:M===`scale`?X(e.eye.distanceTo(e.center)*.035,.003,1.3):.012,s.updateProjectionMatrix(),s.lookAt(e.center),s.updateMatrixWorld(),Le.eye.copy(e.eye),Le.center.copy(e.center),Le.up.copy(e.up),Le.fov=e.fov,f.sky.position.copy(e.eye)}function Qe(e,r){let i=k-Oe,a=r?Ne(r/.58):0,o=t.reduced||Te||r?1:1-(1-X(i/4.35,0,1))**3.4,c=d.value,l=performance.now()-G;!r&&J.size===1&&!ot&&!U&&l>320&&(U=!0,n.eclipse(!0));let u=!r&&(U||W)?1:0;V=e?y.damp(V,u,u?1.55:2.15,e):u;let h=Ne(V);n.formed(t.reduced||Te||i>1.28);let v=s.aspect<.91,b=Math.max(1,.735/s.aspect);g.lerp(Ae,1-Math.exp(-e*3.5));let S=g.x,C=g.y,w=(5.58-3.9*(1-o)-1.57*h)*b*(1-a*.829),T=(1-o)*.51+.055*S+.027*Math.sin(c*.24)-.22*h;Ze({eye:H(Math.sin(T)*w,.27+.14*C+(1-o)*.52,w*Math.cos(T)),center:H((v?0:-.2)*o-.06*S,-.078-(v?.35:0)-.32*(1-o),-.16-a*2),up:H(.047*(1-o),1,0),fov:43+a*28}),_.rotation.y=S*.069,p.update(c,a,_e,S,C,o,n.energy(),h),x.umbra.value=h,p.root.visible=r<.55,p.root.rotation.z=.16*(1-o),x.fade.value=(.24+.76*o)*(1-Ne((r-.48)/.09)),x.pulse.value=n.energy(),x.open.value=a,x.aspect.value=s.aspect,x.slant.value=-.29+.085*S+a*.56+h*.59,x.bend.value=.22-.09*C+.064*Math.cos(.27*c)+a*.38+h*.35,x.swirl.value=_e,m.step(e),f.intensity.value=.67+a*.25}function $e(e){if(Ve.style.display=e?``:`none`,!e)return;let t=[],n=C<720,r=n?37:48,i=[];for(let e of le){if(e.parent&&window.atlasPaths?.active!==e.id)continue;let t=Re.get(e.id),n=ze.get(e.id),r=v.nodes[e.id],a=Ie.copy(r.pos).project(s),o=(.5+a.x*.5)*C,c=(.5-.5*a.y)*w,l=e.r*w*.5/Math.tan(s.fov*Pe/2)/s.position.distanceTo(r.pos);a.z>1||o<0||o>C||c<-20||c>w+10?(t.hidden=!0,n.style.display=`none`):i.push({b:e,x:o,y:c,r:l,el:t,line:n})}let a={mercury:[-34,-83],venus:[20,-53],sun:[-25,15],earth:[-17,70],mars:[54,-44],jupiter:[-27,-28],saturn:[3,32],uranus:[8,28],neptune:[-4,-34]};for(let{b:e,x:o,y:s,r:c,el:l,line:u}of i){let[d,f]=w<510&&e.id===`saturn`?[73,-10]:n?a[e.id]||[0,12]:{mercury:[-25,-16],venus:[18,-14],saturn:[-45,-44]}[e.id]||[0,16],p=X(o+d,r,C-r),m=s+(f<0?-1:1)*c+f,h=p,g=m,_=w<510?w-52:n?w-167:w-80;for(let e=0;e<36;e++){let a=e===0?0:Math.ceil(e/2)*(e%2==0?-1:1);if(g=X(m+a%6*26,w<510?59:78,_),h=X(p+Math.trunc(a/6)*52,r,C-r),!t.some(([e,t])=>Math.abs(e-h)<(n?69:86)&&Math.abs(t-g)<24)&&!i.some(e=>Math.abs(e.x-h)<e.r*(e.b.id===`saturn`?2:1)+21&&Math.abs(e.y-g)<e.r+9))break}t.push([h,g]),l.hidden=!1,l.classList.toggle(`lit`,z===e.id),window.atlasPaths&&(l.classList.toggle(`is-target`,window.atlasPaths.active===e.id),l.classList.toggle(`is-kept`,window.atlasPaths.saved.includes(e.id))),l.style.transform=`translate3d(`+h.toFixed(1)+`px,`+g.toFixed(1)+`px,0) translate(-50%,-50%)`;let v=Math.hypot(h-o,g-s)||1;if(u.style.display=v>c+18?``:`none`,v>c+18){let e=(h-o)/v,t=(g-s)/v;u.setAttribute(`x1`,o+e*(c+2)),u.setAttribute(`y1`,s+t*(c+2)),u.setAttribute(`x2`,h-e*8),u.setAttribute(`y2`,g-t*8)}}}function et(e){if(D=0,E||T||document.hidden)return;let i=Math.min(.14,Math.max(0,(e-O)/1e3));O=e,(!t.reduced||M&&F)&&(k+=i);let a=t.reduced?0:i;d.value=t.reduced?0:k;let c=a?1-Math.exp(-a*11):1;f.motion.value=d.value;let l=N?X((k-N.start)/N.duration,0,1):0,u=N?.intro?l:0;S(t.fx!==`off`&&N?Math.sin(Math.PI*l)**3*(N.stageChange?.04:.65):0,k,s.aspect);let p=!1,m=A===`artifact`||N?.intro&&u<.52;if(_.visible=!!m,v.group.visible=!m,v.galaxy.visible=!1,N?.intro?n.shutter(.92*Math.sin(Math.PI*Ne((u-.463)/.12))**2):n.shutter(0),!J.size&&!t.reduced&&(A===`artifact`?_e+=ye*a*60:N||(Z.yaw+=ye*a*60,Z.pitch=X(Z.pitch+be*a*60,-1.4,1.4)),ye*=Math.exp(-6*a),be*=Math.exp(-7*a)),m)Qe(a,u),A===`artifact`&&k-Oe>1.3&&Ue();else{g.lerp(Ae,1-Math.exp(-3.8*a)),R&&!N&&A!==`system`&&(Z.yaw+=a*R*.12);for(let e of[`yaw`,`pitch`,`zoom`])Q[e]+=(Z[e]-Q[e])*c;let e=!!N,r=Xe(Ke()),i=A===`system`,o=!!M&&(!N||N.stageChange);if(v.update(d.value,a,j,s,{overview:i,flight:e,context:o?M:``,showRing:t.fx!==`off`,spin:i?R:0,science:t.science}),o){let e=b.length(M);F&&(P=X((k-we)/e+ke,0,1)),P>=1&&F&&(F=!1,n.playing(!1)),r=b.draw(M,P,r,j,t,a,Ae),n.track(P)}if(he>0&&j===`earth`){let e=v.nodes.earth.pos,t=r.eye.clone().sub(e).normalize();r.eye.lerp(e.clone().addScaledVector(t,1.5),he),r.center.lerp(e,he),r.fov+=he*12,S(Math.sin(he*Math.PI)*.45,k,s.aspect)}N?.stageChange&&(t.fx===`off`||t.quality===`performance`)&&n.shutter(.74*(1-l)**3),Ze(r),p=r.city,$e(i&&!N),f.intensity.value=t.fx===`off`?.35:t.fx===`high`?1.48:i?1.18:.97}if(h.draw(o,s,d.value,m,N?Math.sin(l*Math.PI):0,N?.stageChange?l:1,p?b.renderCity:null),n.frame(i,P,!!N,B),me){let e=me;me=null,r.toBlob(e,`image/png`)}i>0&&t.quality===`auto`&&!N&&(L+=i,ie++,ie>42&&(L/ie>.036&&I>.69&&(I=Math.max(.65,I*.8),He()),L=ie=0)),(!t.reduced||F&&M)&&$()}function tt(e){N&&Ye(),M&&M!==`sound`?(P=X(P+Math.log(e)*.19,0,1),F=!1,n.playing(!1),$()):A===`artifact`?e>1.06&&n.go(`system`):(Z.zoom=X(Z.zoom*e,.66,j?3.35:4.8),$())}function nt(e,r){if(M&&M!==`sound`){P=X(P+e/C,0,1),F=!1,n.playing(!1),$();return}let i=.0048;n.move(X(e*.04,-1,1)),A===`artifact`?_e+=e*i:(Z.yaw-=e*i,Z.pitch=X(Z.pitch+r*i,-1.43,1.43)),ye=X(e*i*.52,-.068,.068)*(A===`artifact`?1:-1),be=X(r*i*.45,-.037,.037),t.reduced&&(ye=be=0),$()}function rt(e){let n=e.clientX/C*2-1,i=1-e.clientY/w*2;t.reduced||(A===`artifact`&&h.touch(n,i,k),Ae.set(n,i),A===`artifact`&&m.wake(n,i,k)),A===`system`&&!N&&(Y.setFromCamera({x:n,y:i},s),z=Y.intersectObjects(v.objects,!1)[0]?.object.userData.id||``,v.hover(z),r.style.cursor=z?`pointer`:`grab`)}let it=0,at=0,ot=!1;Ge(r,`pointerleave`,()=>{J.size||(z=``,v.hover(``),Ae.set(0,0),$())}),Ge(r,`pointerdown`,e=>{if(e.button===0&&(N&&Ye(),rt(e),r.setPointerCapture(e.pointerId),r.focus({preventScroll:!0}),it=e.clientX,at=e.clientY,J.set(e.pointerId,new re(e.clientX,e.clientY)),ye=be=0,ot=J.size>1,G=performance.now(),J.size===2)){let[e,t]=J.values();Ce=e.distanceTo(t)}}),Ge(r,`pointermove`,e=>{rt(e);let t=J.get(e.pointerId);if(!t)return;let n=e.clientX-t.x,r=e.clientY-t.y;if(t.set(e.clientX,e.clientY),J.size===2){let[e,t]=J.values(),n=e.distanceTo(t);tt(n/Math.max(Ce,1)),Ce=n}else Math.abs(it-e.clientX)+Math.abs(at-e.clientY)>5&&(ot=!0),nt(n,r)}),Ge(r,`pointerup`,e=>{J.delete(e.pointerId),U||A===`artifact`&&!ot&&performance.now()-G>320?(U=!1,n.eclipse(W),$()):ot?A===`artifact`&&at-e.clientY>67&&n.go(`system`):(rt(e),A===`artifact`?n.go(`system`):z&&A===`system`&&n.go(`world/`+z))}),Ge(r,`lostpointercapture`,e=>{J.delete(e.pointerId),U&&(U=!1,n.eclipse(W),$())}),Ge(r,`contextmenu`,e=>{A===`artifact`&&e.preventDefault()});function st(){W=!W,n.eclipse(W),$()}Ge(r,`blur`,()=>{U&&(U=!1,n.eclipse(W),$())}),Ge(r,`wheel`,e=>{e.preventDefault(),A===`artifact`&&e.deltaY>10?n.go(`system`):N||tt(Math.exp(-X(e.deltaY,-150,150)*.00165))},{passive:!1}),Ge(r,`keydown`,e=>{let t=e.key;t.startsWith(`Arrow`)&&(e.preventDefault(),nt({ArrowLeft:-24,ArrowRight:24}[t]||0,{ArrowDown:-24,ArrowUp:24}[t]||0)),[`=`,`+`,`-`].includes(t)&&tt(t===`-`?.8:1.23),t===` `&&M&&M!==`sound`&&(e.preventDefault(),n.go(`playPass`)),t===` `&&A===`artifact`&&!e.repeat&&(e.preventDefault(),st()),t===`Enter`&&A===`artifact`&&n.go(`system`)}),Ge(r,`webglcontextlost`,e=>{e.preventDefault(),E=!0,n.lost()}),Ge(document,`visibilitychange`,()=>{O=performance.now(),$()});let ct=new ResizeObserver(He);return ct.observe(e),He(),{view:Je,skip:Ye,apply:We,zoom:tt,bend:st,invalidate:$,capture(e){me=e,$()},dock(e){he=e,$()},play(e){F=e,ke=P,we=k,P===1&&e&&(ke=P=0),$()},scrub(e){P=e,F=!1,N&&Ye(),$()},camera:()=>({mode:A,target:j,special:M,track:P,ready:B,quality:a.getPixelRatio(),calls:a.info.render.calls,triangles:a.info.render.triangles}),spin(e){R=+!!e,$()},get playing(){return F},pause(e){e&&!T&&qe(),T=e,O=performance.now(),e||$()},reaction(e){x.pulse.value=e,$()},dispose(){qe(),E=!0,cancelAnimationFrame(D),c.abort(),ct.disconnect(),b.dispose(),p.dispose(),h.dispose(),v.dispose(),f.dispose(),ge(o),a.dispose(),r.remove(),Ve.remove();for(let e of Re.values())e.remove()}}}export{Ie as startDirector};