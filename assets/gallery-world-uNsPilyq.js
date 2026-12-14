import{a as e,i as t,n,o as r,s as i,t as a}from"./gallery-space-D39TOZSP.js";import{BoxGeometry as o,BufferGeometry as s,CanvasTexture as c,Float32BufferAttribute as l,Group as u,MathUtils as d,Mesh as f,PlaneGeometry as p,Points as m,Raycaster as h,SRGBColorSpace as g,ShaderMaterial as _,TextureLoader as v,Vector2 as y,Vector3 as b,VideoTexture as x}from"./three.module-CeVBJVoU.js";import{l as S}from"./index-gcXoRURD.js";function C(e,t,n,r){let i=[],o=[],c=new b,u=new b,d=new b,f=(n,r)=>{let i=24*(n-.5),a=i*.93+e*Math.PI*.5+.23*Math.cos(i*1.7+e*.54),o=(.49+.14*Math.sin(i*1.35+e*2.1))*(t?1.12:1);return r.set(o*Math.cos(a)+.18*Math.sin(i*.45),i,o*Math.sin(a))},p=new b,m=new b,h=new b,g=new b;for(let s=0;s<=n;s++){let l=s/n;f(l,p),c.subVectors(f(l+5e-4,m),f(l-5e-4,h)).normalize(),u.set(p.x,0,p.z).normalize(),d.crossVectors(c,u).normalize(),u.crossVectors(d,c).normalize();let _=p.y*1.13+e*.21,v=.048+.134*(.5+.5*Math.cos(p.y*3.2+e*1.2))**1.3,y=t?.009:v,b=t?.009:.038,x=Math.cos(_),S=Math.sin(_);for(let e=0;e<r;e++){let t=a*e/r,c=Math.cos(t)*y,l=Math.sin(t)*b;if(g.copy(p).addScaledVector(u,x*c+S*l).addScaledVector(d,-S*c+x*l),i.push(g.x,g.y,g.z),s===n)continue;let f=s*r+e,m=s*r+(e+1)%r;o.push(f,m,m+r,f,m+r,f+r)}}let _=new s;return _.setAttribute(`position`,new l(i,3)),_.setIndex(o),_.computeVertexNormals(),_}function w(e,t){let n=new u;e.add(n);let r={value:0},i={value:0},a=new _({uniforms:{clock:r,phase:i},side:2,vertexShader:`varying vec3 view,n;varying float h;uniform float clock;
     void main(){
       vec3 p=position;
       p.xz*=1.+.062*sin(p.y*2.8+clock*.51);
       vec4 v=modelViewMatrix*vec4(p,1.);
       view=v.xyz;h=position.y;n=normalMatrix*normal;
       gl_Position=projectionMatrix*v;
     }`,fragmentShader:`varying vec3 view,n;varying float h;uniform float clock,phase;
     float brush(float x,float width){return exp(-abs(x)*width);}
     void main(){
       vec3 P=normalize(view),N=normalize(n),R=reflect(P,N);
       float edge=1.-clamp(abs(dot(N,P)),0.,1.);
       vec3 base=vec3(.039,.065,.081);
       float a=R.x*.51+R.y*.93+.21*R.z;
       float b=R.x*.89-R.y*.53+.27*R.z;
       float ripple=sin(h*14.+clock*.9)*.014;
       vec3 lustre=mix(vec3(.24,.45,.48),vec3(.29,.23,.38),.5+.5*sin(h*1.7+R.z*5.));
       vec3 c=base+lustre*(.08+.31*edge);
       c+=vec3(.53,.85,.95)*brush(a-.63+ripple,8.)*.58;
       c+=vec3(.94,.83,.76)*brush(a-.62+ripple,66.);
       c+=vec3(.78,.96,1.)*brush(b+.68,29.)*.79;
       c+=vec3(.35,.56,.74)*brush(a+.17,41.);
       c+=vec3(1.,.69,.46)*brush(a+.85,20.)*.65;
       c+=vec3(.51,.65,.76)*pow(edge,5.);
       float ray=cos(h*.92+clock*1.06+phase);
       c+=vec3(.28,.61,.79)*max(0.,sin(ray*2.))*.11;
       gl_FragColor=vec4(c,1.);
     }`});for(let e=0;e<4;e++)n.add(new f(C(e,!1,t?195:350,t?8:14),a)),n.add(new f(C(e+.25,!0,t?184:261,6),a));return{root:n,clock:r,phase:i}}function T(e,t){let n=r(14008),i=[],o=[],c=t?9400:35600;for(let e=0;e<c;e++){let t=n()*a,r=n()**2.8,s=3.08+r*2.5*(n()+n()-1),l=s*Math.cos(t)*2.53,u=s*Math.sin(t)*1.21,d=.34*l+Math.cos(2*t+.66)*1.8+r*(n()+n()-1)*4.6;if(e/c<.65)i.push(l,d,u);else if(e/c<.86){let e=n()*25-12.5,t=.56+n()**2*.68,r=.93*e+n()*a;i.push(t*Math.cos(r),e,t*Math.sin(r))}else i.push((n()-.5)*26,(n()-.5)*18,(n()-.5)*13+1);o.push(n(),n(),n())}let u=new s;u.setAttribute(`position`,new l(i,3)),u.setAttribute(`seed`,new l(o,3));let d={clock:{value:0},phase:{value:0},strength:{value:0},pointer:{value:new y},flow:{value:new y},size:{value:1},focus:{value:8}},h=new m(u,new _({uniforms:d,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
    attribute vec3 seed;
    uniform float clock,phase,strength,size,focus;
    uniform vec2 pointer,flow;
    varying vec3 hue;varying float opacity,defocus;
    void main(){
      float u=clock*.17;
      vec3 p=position;
      float a=u*.29+.31*phase+sin(p.y*.28+u*.83)*.41;
      float c=cos(a),s=sin(a);
      p.xz=mat2(c,s,-s,c)*p.xz;
      p.y+=.29*sin(p.x*.91+u*2.)+.13*sin(p.x*.95+p.y*2.1+seed.y+u+phase*.8);
      p.x+=.23*cos(p.z+u+seed.y)+.22*strength*seed.x;
      vec4 eye=modelViewMatrix*vec4(p,1.);
      vec4 clip=projectionMatrix*eye;
      vec2 d=clip.xy/max(.001,clip.w)-pointer;
      float feather=exp(-dot(d,d)*11.);
      float dz=abs(-eye.z-focus);
      defocus=smoothstep(1.6,8.,dz);
      clip.xy+=feather*clip.w*(flow*.36+d*.13);
      gl_Position=clip;
      float bokeh=1.11+pow(seed.x,5.)*2.9+defocus*(1.56+pow(seed.z,13.)*13.);
      gl_PointSize=clamp(size*bokeh*(1.+.4*strength),1.,21.);
      hue=mix(vec3(.51,.39,.68),vec3(.29,.71,.81),smoothstep(-3.,3.,p.x+sin(p.y*1.8)));
      hue=mix(hue,vec3(.94,.61,.35),smoothstep(.77,.99,seed.y));
      opacity=(.046+.77*seed.x*seed.x)*(1.-defocus*.6)*(.78+.22*sin(u*3.4+seed.y*32.));
      opacity*=1.-smoothstep(14.,24.,-eye.z);
    }`,fragmentShader:`
    varying vec3 hue;varying float opacity,defocus;
    void main(){
      float r=length(gl_PointCoord-.5)*2.;
      float blur=(1.-smoothstep(.65,1.,r))*(.19+.46*smoothstep(.4,.8,r));
      float core=exp(-4.*r*r)+.34*exp(-11.*r*r);
      gl_FragColor=vec4(hue,opacity*mix(core,blur,defocus));
    }`}));h.frustumCulled=!1,e.add(h);let g=new f(new p(2,2),new _({uniforms:d,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,.99,1.);}`,fragmentShader:`
    uniform float clock,phase;uniform vec2 pointer;varying vec2 st;
    float noise(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
    float cloud(vec2 p){
      vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(noise(i),noise(i+vec2(1.,0.)),f.x),mix(noise(i+vec2(0.,1.)),noise(i+1.),f.x),f.y);
    }
    void main(){
      vec2 q=st-.5+.026*pointer;
      float t=clock*.013+.044*phase;
      float mist=cloud(q*4.+t)+.43*cloud(q*10.-t)+.16*cloud(q*33.);
      float streak=abs(q.x-.57*q.y-.048*sin(t)-.22*(mist-.7));
      vec3 c=vec3(.008,.018,.027);
      c+=vec3(.116,.255,.29)*exp(-2.96*length(q-vec2(.42,.56)))*(.52+.52*mist);
      c+=vec3(.15,.076,.19)*exp(-4.4*length(q+vec2(.35,.45)))*(.25+mist);
      c+=vec3(.081,.153,.247)*exp(-5.*streak)*mist;
      c+=vec3(.24,.13,.07)*exp(-5.8*length(q-vec2(.03,-.42)))*mist;
      c+=(noise(gl_FragCoord.xy)-.5)*.029;
      gl_FragColor=vec4(c,1.);
    }`}));return g.renderOrder=-30,g.frustumCulled=!1,e.add(g),d}var E=4.16,D=2.68,O=4.74,k=1.035,A=Math.PI,j=`
  varying vec2 st;
  varying vec3 N,P;
  varying float facing;
  void main(){
    vec3 pos=position;
    st=position.xy/vec2(4.16,2.68)+.5;
    pos.z-=position.x*position.x*.028;
    vec4 v=modelViewMatrix*vec4(pos,1.);
    N=normalMatrix*(normal+vec3(.056*position.x*normal.z,0.,0.));
    P=v.xyz;facing=normal.z;
    gl_Position=projectionMatrix*v;
  }`,M=`
  uniform sampler2D picture,letters;
  uniform float light,clock,seed,video,ready,speed,hover,passing;
  uniform vec3 shade;
  uniform vec2 fit,head;
  varying vec2 st;
  varying vec3 N,P;
  varying float facing;
  float line(float x,float w){return exp(-abs(x)/w);}
  float noise(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
  void main(){
    vec3 n=normalize(N),v=normalize(P),r=reflect(v,n);
    float edge=1.-clamp(abs(dot(n,v)),0.,1.);
    vec2 u=st-.5;
    vec2 d=abs(u);
    vec2 qd=(d-.5)*vec2(1.552,1.)+.042;
    float dist=.042-length(max(qd,0.))-min(max(qd.x,qd.y),0.);
    float alive=clock*.16+seed;
    vec2 drift=vec2(sin(alive*.72)*.008,cos(alive)*.012);
    float meniscus=1.-smoothstep(.001,.037,dist);
    vec2 offset=head*vec2(-.013,.016)*light;
    vec2 q=(u*(.943-.035*hover-.13*passing)-meniscus*u*.071+drift+offset)*fit+.5;
    vec2 shear=vec2(.001+.012*meniscus+.006*speed,.0004+.003*meniscus);
    float lod=1.64*pow(1.-light,2.)+speed*.65;
    vec3 image=vec3(texture2D(picture,q+shear,lod).r,texture2D(picture,q,lod).g,texture2D(picture,q-shear,lod).b);
    if(video>.5)image=pow(image,vec3(2.2));
    float gray=dot(image,vec3(.25,.62,.13));
    image=mix(vec3(gray),image,.79+.19*hover);
    vec3 base=mix(.10*shade+vec3(.002),image,ready);
    vec3 c=pow(max(base,vec3(.0)),vec3(.453));
    c=c*(.97+.08*hover)+shade*.032;
    c=mix(c,c*vec3(.72,.9,1.05)+vec3(.022,.046,.059),pow(max(0.,1.-gray),2.)*.53);
    float shadow=(1.-smoothstep(-.4,.37,u.y+.19*u.x))*.7+(1.-smoothstep(-.5,-.03,u.y))*.19;
    c*=1.-shadow*(1.-passing);
    c*=1.-.3*(1.-smoothstep(-.23,.17,u.y+.17*u.x))*(1.-passing);
    c+=vec3(.008,.018,.029);
    float chroma=r.x*.68+r.y*.42-.31*head.x;
    vec3 foil=mix(vec3(.47,.8,.92),vec3(1.,.78,.56),.5+.5*cos(4.4*chroma+r.z*3.5+seed));
    float edgeLine=line(dist-.011,.0022);
    float innerLine=line(dist-.019,.00096);
    float glow=pow(edge,2.);
    float beam=line(chroma-.53+.13*sin(alive),.15);
    vec3 hue=vec3(.46,.72,.88)*beam+foil*.25*line(chroma+.17,.018);
    c+=hue*(.14+.19*hover+.15*speed+.58*edge);
    c+=foil*(.31*glow+.26*edgeLine+.13*innerLine);
    c+=vec3(.31,.73,.84)*line(dist,.016)*(.24+.58*beam);
    float stripe=.66*r.x+r.y*.27+.12*sin(alive)-head.x*.38-.3*speed;
    c+=vec3(.76,.92,1.)*(.018+.056*hover)*line(stripe,.11);
    c+=vec3(.71,.91,1.)*.84*line(stripe,.036)*line(dist-.012,.009);
    c+=vec3(.28,.17,.46)*smoothstep(.02,.45,edge)*(.3+meniscus*.3);
    if(facing>.72){
       vec2 film=st+vec2(.003*head.x,.002*head.y);
       vec4 t=texture2D(letters,film,lod*.72);
       c=mix(c,t.rgb,t.a*(1.-smoothstep(.04,.52,passing)));
    }else{
       float reflected=abs(sin(chroma*5.+alive*.38+seed));
       c=mix(.22*c+vec3(.01,.043,.055),foil*(.23+.38*beam+.29*glow),.16+.78*pow(reflected,4.));
       c+=vec3(.42,.68,.89)*line(chroma+.42,.039);
    }
    c=mix(vec3(.031,.058,.074),c,.115+.885*light);
    c+=.042*(noise(gl_FragCoord.xy)-.5);
    gl_FragColor=vec4(c,1.);
  }`;function N(e,t){let n=t.getContext(`2d`);n.clearRect(0,0,t.width,t.height);let r=e.title.replace(/\s+/g,` `).trim(),i=`Chivo,monospace`,a=S(e.city)?.name||e.city||`Atlas`,o=[],s=r.length<10?135:112;do{n.font=`380 `+s+`px Space,Geist,sans-serif`,n.letterSpacing=(-.058*s).toFixed(2)+`px`,o=[``];for(let e of r.split(` `)){let t=o.at(-1)?o.at(-1)+` `+e:e;n.measureText(t).width>883&&o.at(-1)?o.push(e):o[o.length-1]=t}if(o.length<=2&&o.every(e=>n.measureText(e).width<=880))break;s-=3}while(s>=48);n.textAlign=`left`,n.textBaseline=`alphabetic`,n.fillStyle=`#f3f7f9`,o=o.slice(0,3);let c=s*.94;o.forEach((e,t)=>n.fillText(e,68,502+(t-o.length+1)*c,875)),n.font=`400 28px `+i,n.letterSpacing=`1.4px`,n.fillStyle=`#c5dce2`,n.fillText((a+`   /   `+(e.interest||`Discovery`)).toUpperCase(),72,502-s*.96-(o.length-1)*c,758);let l=e.caption||e.source||``,u=l.length>43?l.slice(0,42).trimEnd()+`…`:l;n.fillStyle=`rgba(213,237,241,.44)`,n.fillRect(72,546,879,1.7),n.font=`400 29px `+i,n.letterSpacing=`0px`,n.fillStyle=`#dce9ed`,n.fillText(u,72,598,644),n.strokeStyle=`#e1fbff`,n.lineWidth=3,n.beginPath(),n.moveTo(938,578),n.lineTo(917,599),n.moveTo(916,578),n.lineTo(938,578),n.lineTo(938,600),n.stroke(),n.font=`400 25px `+i,n.letterSpacing=`1px`,n.textAlign=`right`,n.fillText(e.action?.startsWith(`saveWorld`)?`EXPLORE`:`OPEN`,897,597),n.textAlign=`left`,n.letterSpacing=`0px`}function P(e,n,r){let i=document.createElement(`canvas`);i.width=1024,i.height=660;let a=new c(i);a.anisotropy=4;let o={head:{value:new y},passing:{value:0},hover:{value:0},speed:{value:0},fit:{value:new y(1,1)},clock:{value:0},light:{value:1},video:{value:0},ready:{value:0},seed:{value:0},shade:{value:new b(.16,.35,.44)},picture:{value:null},letters:{value:a}},s=new _({uniforms:o,vertexShader:j,fragmentShader:M}),l=new f(e,s);n.add(l);let u=null,d=null,p=null,m=null,h=()=>{p&&(p.pause(),p.removeAttribute(`src`),p.load(),m?.dispose(),m=null,p=null,o.picture.value=d,o.video.value=0)};function S(e){if(u===e||(h(),d&&=(d.dispose(),null),o.picture.value=null,o.ready.value=0,u=e,l.visible=!!e,!e))return;o.seed.value=t(e.id)%13;let n=[[.29,.52,.66],[.48,.34,.57],[.33,.58,.52],[.63,.34,.28],[.27,.45,.62]];o.shade.value.fromArray(n[t(e.id)%n.length]),N(e,i),a.needsUpdate=!0;let s=e.image||`./gallery/`+e.id+`.webp`;d=new v().load(s,e=>{if(e!==d){e.dispose();return}e.colorSpace=g,e.anisotropy=4;let t=e.image.width/e.image.height*D/E;o.fit.value.set(Math.min(1,1/t),Math.min(1,t)),o.picture.value=e,o.ready.value=1,r()},void 0,()=>r())}function C(){u&&(N(u,i),a.needsUpdate=!0)}function w(e){if(!e){h();return}if(p||!u?.video)return;let t=document.createElement(`video`);p=t,t.src=u.video,t.playsInline=!0,t.loop=!0,t.muted=!0,t.play().then(()=>{t===p&&(m=new x(t),o.picture.value=m,o.ready.value=1,o.video.value=1)}).catch(()=>{p===t&&h()})}return{box:l,properties:o,bind:S,refresh:C,play:w,dispose(){S(null),a.dispose()}}}function F(t,r,a,s,c){let l,f,p,m,g,_=r.length,v=new Map,x=new y,S=new y,C=!1,j=a.pos,M=0,N=0;try{if(l=i(t,{reduced:a.reduced,onFallback:s,quality:c,frame:(i,o,s)=>{let{camera:c,width:u,height:m,renderer:h}=i,y=a.pos,b=Math.round(y),C=u/m<.99,w=u<=850,T=C?.4:n(u/m*.308,.45,.595),P=C?.86:w?.48:.53,F=Math.max(D/T,E/(P*u/m)),I=F/(2*Math.tan(c.fov*A/360)),L=i.still?1:1-Math.exp(-s*6.5);x.lerp(a.aim,L);let R=a.flight,z=y*k,B=C?0:w?.075:.04,V=C?-.025:0,H=n(Math.abs(y-j)/Math.max(.001,s)*.24,0,1);M=i.still?0:e(M,H,1-Math.exp(-s*14)),j=y,N=i.still?0:e(N,a.hover*(1-M),L);let U=i.still?0:1-d.smoothstep(o,0,1.33),W=y-U*.29;c.position.set(x.x*.38+.063*Math.sin(o*.221),x.y*.25+U*.6,O+I*(1-.8*R-.024*N+.15*M+.19*U)),c.lookAt(0,.02+.022*Math.cos(o*.51),O),c.rotation.z+=.046*U+.016*M,(l.lastW!==u||l.lastH!==m)&&(l.lastW=u,l.lastH=m,c.setViewOffset(u,m,-B*u,V*m,u,m),t.style.setProperty(`--panel-w`,(m*E/F).toFixed(1)+`px`),t.style.setProperty(`--panel-h`,(m*D/F).toFixed(1)+`px`),t.style.setProperty(`--panel-x`,((.513+B)*100).toFixed(2)+`%`),t.style.setProperty(`--panel-y`,((.496-V)*100).toFixed(2)+`%`));let G=f;G.clock.value=o,G.phase.value=W,G.strength.value=M,G.pointer.value.copy(x),G.flow.value.subVectors(x,S).multiplyScalar(4),G.size.value=h.getPixelRatio()*n(m/670,.69,1.68),G.focus.value=I,S.copy(x),p.root.rotation.y=-z+.14*o,p.root.rotation.z=.17+.076*Math.sin(o*.29+W),p.clock.value=o,p.phase.value=z,p.root.position.y=Math.sin(W*.57)*.82,p.root.position.x=-.83+.25*Math.cos(o*.44)+.3*x.x,p.root.position.z=.8;let K=new Set,q=Math.min(2,Math.floor((_-1)/2)),J=Math.min(2,Math.ceil((_-1)/2));for(let e=b-q;e<=b+J;e++)K.add(e);for(let[e,t]of v)K.has(e)||(t.bind(null),v.delete(e));for(let e of K){let t=r[(e%_+_)%_];if(!v.has(e)){let n=g.find(e=>!e.box.visible);n.bind(t),v.set(e,n)}let{box:a,properties:s,play:c}=v.get(e),l=e-W,u=Math.abs(l),d=l*k;s.light.value=n(1.05-u*.6,0,1),s.clock.value=o,s.speed.value=M,s.passing.value=R,s.head.value.copy(x),s.hover.value=N*s.light.value;let f=C?3.45:1.34,p=O*Math.sin(d)*(C?.36:1)*(l<0?.855:1.02);a.position.set(p,-l*f+.042*Math.sin(o*.51+e),O*Math.cos(d)+.05*N),a.rotation.set(.029-.067*Math.sin(l)+x.y*.088,d*(C?.42:.61)-.245*(1-R)+x.x*.093,.024*Math.sin(e*.82-.51)-.025*Math.cos(o*.22),`YXZ`),c(!i.still&&u<.15&&!document.hidden)}}}),!l)return null;let h=l.scene,y=c===`performance`||innerWidth<620;f=T(h,y),p=w(h,y),m=new u,h.add(m);let C=new o(E,D,.14,74,48,5),F=C.attributes.position,I=C.attributes.normal,L=new b(E/2-.061,D/2-.061,.009),R=L.clone().negate(),z=new b,B=new b;for(let e=0;e<F.count;e++)z.fromBufferAttribute(F,e),B.copy(z).clamp(R,L),z.sub(B).normalize(),I.setXYZ(e,z.x,z.y,z.z),z.multiplyScalar(.061).add(B),F.setXYZ(e,z.x,z.y,z.z);g=Array.from({length:Math.min(5,_)},()=>{let e=P(C,m,l.request);return e.box.visible=!1,e})}catch(e){return l?.dispose(),console.warn(`Discovery renderer unavailable`,e),null}let F=new y,I=new h;return document.fonts.ready.then(()=>{C||(g.forEach(e=>e.refresh()),l.request())}),{request:l.request,hit(e,n){let r=t.getBoundingClientRect();F.set(2*(e-r.left)/r.width-1,1-2*(n-r.top)/r.height),I.setFromCamera(F,l.camera);let i=I.intersectObjects([...v.values()].map(e=>e.box),!1)[0];if(i){for(let[e,t]of v)if(t.box===i.object)return e}},dispose(){C=!0,g.forEach(e=>e.dispose()),l.dispose()}}}export{F as mountHelix};