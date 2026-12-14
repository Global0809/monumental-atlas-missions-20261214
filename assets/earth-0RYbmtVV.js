import{BufferGeometry as e,CanvasTexture as t,Color as n,Float32BufferAttribute as r,Mesh as i,MeshBasicMaterial as a,MirroredRepeatWrapping as o,Points as s,RepeatWrapping as c,ShaderMaterial as l,SphereGeometry as u,Sprite as d,SpriteMaterial as f,TextureLoader as p,Vector3 as m}from"./three.module-CeVBJVoU.js";import{t as h}from"./solar-V53oOFfj.js";function g(e=2004){return()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296}var _=Math.PI*2,v=(e,t,n)=>new m(e,t,n);function y(e){let t=new Set,n=new Set;e.traverse(e=>{if(e.geometry&&t.add(e.geometry),e.material)for(let t of[e.material].flat())n.add(t)});for(let e of t)e.dispose();for(let e of n)e.map?.dispose(),e.dispose();e.removeFromParent()}var b=(e=0)=>({value:e}),x=(e,t=1)=>new a({color:e,transparent:t<1,opacity:t,depthWrite:t===1}),S=(e,t,n)=>{let r=new i(t,n);return e.add(r),r};function C(e=`#aeeeff`,n=1,r=n,i=1){let a=document.createElement(`canvas`);a.width=a.height=128;let o=a.getContext(`2d`),s=o.createRadialGradient(64,64,0,64,64,64);for(let[e,t]of[[0,1],[.04,.74],[.16,.27],[.37,.09],[.68,.024],[1,0]])s.addColorStop(e,`rgba(255,255,255,`+t+`)`);o.fillStyle=s,o.fillRect(0,0,128,128);let c=new d(new f({map:new t(a),color:e,transparent:!0,depthWrite:!1,blending:2,opacity:i}));return c.scale.set(n,r,1),c}var w=`
 varying vec3 vN;varying vec3 vP;varying vec2 st;
 void main(){vec4 p=modelViewMatrix*vec4(position,1.);vN=normalMatrix*normal;vP=p.xyz;st=uv;gl_Position=projectionMatrix*p;}`,T=`
 varying vec3 vN,vP;varying vec2 st;uniform float time,strength,glass;
 vec3 film(float q){return .5+.5*cos(6.28318*(q+vec3(.08,.39,.67)));}
 float band(float x,float w){return 1.-smoothstep(w*.28,w,abs(x));}
 vec3 env(vec3 d){
   float k=d.y+.24*d.x-.17*d.z;
   float f=d.x-.44*d.y+.13*d.z;
   vec3 cool=vec3(.8,.9,1.);
   vec3 light=vec3(.027,.038,.06)+cool*.12*(.52+.4*d.y);
   light+=band(k-.5,.42)*vec3(.34,.52,.58)+band(k-.44,.115)*vec3(1.2,1.25,1.35);
   light+=band(k-.64,.026)*cool*.8+band(k+.53,.11)*vec3(.55,.39,.44);
   light+=band(f+.53,.24)*vec3(.23,.31,.64)+band(f-.88,.21)*vec3(.57,.67,.6);
   light+=band(d.x+.62*d.z+.32,.055)*vec3(.91,1.,.89)+band(k+.83,.045)*vec3(.6,.75,.85);
   return light;
 }
 void main(){
   vec3 N=normalize(vN),I=normalize(vP);
   if(dot(N,I)>0.)N=-N;
   float bias=dot(-I,N);
   float edge=pow(1.-bias,2.);
   vec3 R=reflect(I,N),T=refract(I,N,.726);
   float grain=fract(137.01*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583))));
   vec3 pr=film(.11*R.x+.39*R.y+1.1*bias+.16*sin(vP.x*1.8+vP.y*2.+time*.31)+time*.036);
   vec3 rgb=mix(env(R),env(T+N*.13),glass*(.64-edge*.47));
   rgb*=vec3(.64)+.61*pr;
   rgb+=edge*vec3(.38,.47,.59)+.16*pr*pr;
   rgb+=band(bias-.28,.028)*pr*.32;
   rgb+=pow(abs(sin(3.14159*st.y)),46.)*pr*.071;
   gl_FragColor=vec4(pow(rgb*strength/(.67+rgb*.52),vec3(1.38))+(grain-.5)*.05,1.);
 }`;function E(e,t=1,n=0){return new l({uniforms:{time:e,strength:b(t),glass:b(n)},vertexShader:w,fragmentShader:T,side:2})}function D(t,n,i,a=.1,o=0,s=168,c=16){let l=[],u=[],d=[],f=n.computeFrenetFrames(s,!1);for(let e=0;e<=s;e++){let t=e/s,r=n.getPointAt(t),i=f.normals[e],p=f.binormals[e],m=typeof a==`function`?a(t):a,h=typeof o==`function`?o(t):o;for(let n=0;n<=c;n++){let a=n/c*_,o=m*Math.cos(a),f=m*.26*Math.sin(a),g=r.clone().addScaledVector(i,o*Math.cos(h)-f*Math.sin(h)).addScaledVector(p,o*Math.sin(h)+f*Math.cos(h));l.push(...g.toArray()),u.push(t,n/c);let v=e*(c+1)+n;e<s&&n<c&&d.push(v,v+1,v+c+1,v+1,v+c+2,v+c+1)}}let p=new e;return p.setAttribute(`position`,new r(l,3)),p.setAttribute(`uv`,new r(u,2)),p.setIndex(d),p.computeVertexNormals(),S(t,p,i)}function O(){let a=document.createElement(`canvas`);a.width=2048,a.height=1024;let c=a.getContext(`2d`),d=g(8195);c.fillStyle=`#000`,c.fillRect(0,0,a.width,a.height);let f=document.createElement(`canvas`);for(let e=0;e<9;e++){f.width=8<<e,f.height=f.width/2;let t=f.getContext(`2d`),n=t.createImageData(f.width,f.height);for(let e=0;e<n.data.length;e+=4)n.data[e]=d()*255,n.data[e+1]=d()*255,n.data[e+2]=d()*255,n.data[e+3]=255;t.putImageData(n,0,0),c.globalCompositeOperation=`lighter`,c.globalAlpha=.29*.73**e,c.drawImage(f,0,0,a.width,a.height)}let p=new t(a);p.wrapS=p.wrapT=o;let m=b(1),h=b(new n(.82,1,1)),v=b(0),y=new i(new u(360,54,32),new l({side:1,depthWrite:!1,depthTest:!1,uniforms:{tex:{value:p},intensity:m,tint:h,motion:v},vertexShader:`varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 dir;uniform sampler2D tex;uniform float intensity,motion;uniform vec3 tint;
   void main(){
     vec3 ray=normalize(dir);
     vec2 st=ray.xy*vec2(.59,.76)+vec2(.41,.42)+vec2(-.27,.31)*(ray.z+1.);
     vec3 volume=texture2D(tex,st*.51+vec2(.0,motion*.00065)).rgb;
     vec2 flow=st+volume.gb*.24;
     vec3 fog=texture2D(tex,flow*.68-vec2(.04,motion*.00085)).rgb;
     vec3 wick=texture2D(tex,flow*1.33+fog.gb*.22).rgb;
     vec3 micro=texture2D(tex,flow*7.1+fog.rb*.1).rgb;
     float dust=texture2D(tex,flow*20.3+micro.rg*.21).b;
     float d=ray.y+.31*ray.x-.047*ray.z-.089;
     d+=.24*(wick.r-.43)+.046*(micro.g-.51);
     float plume=exp(-abs(d)*12.);
     float dark=exp(-abs(d+.019*(micro.b-.5))*41.);
     float gas=pow(clamp(.7*fog.r+wick.g*.94+micro.r*.68+dust*.33-.59,0.,1.),2.4);
     vec3 hue=mix(vec3(.26,.115,.082),vec3(.078,.238,.31),smoothstep(.06,.66,volume.g+ray.x*.45));
     vec3 col=vec3(.008,.016,.024);
     col+=hue*(.19+.85*gas)*(.4*plume+.15)*(1.-.81*dark);
     col+=vec3(.59,.58,.52)*(.67*plume-.53*dark)*gas*(.07+.36*micro.r);
     col+=vec3(.055,.124,.154)*pow(max(0.,dot(ray,normalize(vec3(-.57,.42,-1.)))),16.);
     col+=vec3(.06,.039,.083)*pow(max(0.,dot(ray,normalize(vec3(.47,-.35,-1.)))),13.);
     col+=vec3(.026,.115,.111)*pow(max(0.,dot(ray,normalize(vec3(1.19,.56,-1.)))),8.);
     float n=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583))));
     gl_FragColor=vec4(col*tint*intensity+(n-.5)*.026,1.);
   }`}));y.renderOrder=-12;let x=[],S=[];for(let e=0;e<36e3;e++){let e=d()*_,t=d()*2-1,n=Math.sqrt(1-t*t),r=.11+.81*d()**5;x.push(Math.cos(e)*n*280,t*280,Math.sin(e)*n*280),S.push(r*(.64+.35*d()),r*(.7+.21*d()),r)}let C=new e;C.setAttribute(`position`,new r(x,3)),C.setAttribute(`color`,new r(S,3));let w=new s(C,new l({depthWrite:!1,transparent:!0,blending:2,vertexColors:!0,uniforms:{intensity:m},vertexShader:`varying vec3 v;void main(){v=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=1.03+pow(color.b,5.)*3.;}`,fragmentShader:`varying vec3 v;uniform float intensity;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(v*min(1.,intensity),exp(-r*r*17.));}`}));return w.renderOrder=-11,y.add(w),{sky:y,intensity:m,tint:h,motion:v,dispose:()=>p.dispose()}}var k=m,A=Math.PI/180;function j(e,t){let n=Math.cos(e*A);return new k(n*Math.cos(t*A),Math.sin(e*A),-n*Math.sin(t*A))}var M=`
 varying vec3 eye,N,pos,solarView;
 varying vec2 st;
 uniform vec3 sun;
 void main(){
   vec4 view=modelViewMatrix*vec4(position,1.);
   eye=-view.xyz;
   N=normalMatrix*normal;
   pos=normal;
   st=uv;
   solarView=normalize(normalMatrix*sun);
   gl_Position=projectionMatrix*view;
 }`,N=`
 varying vec3 eye,N,pos,solarView;
 varying vec2 st;
 uniform sampler2D day,night,wet,clouds,heightMap;
 uniform vec3 sun,umbra;
 uniform float relief,weather,lights,localTime,drift;
 float luma(vec3 c){return dot(c,vec3(.25,.65,.10));}
 float sat(float x){return clamp(x,0.,1.);}
 void main(){
    vec3 n=normalize(N),v=normalize(eye),p=normalize(pos);
    vec3 ray=normalize(mix(vec3(-.74,.68,.45),solarView,localTime));
    float ocean=texture2D(wet,st).r;
    vec3 tex=texture2D(day,st).rgb;
    float sunCos=dot(p,sun);
    float incidence=mix(.60,sunCos,localTime);
    float sunlight=smoothstep(-.115,.245,incidence);
    float warm=exp(-abs(incidence-.095)*10.0);
    float h=sat(dot(n,v)), edge=1.-h;
    vec3 longitude=normalize(vec3(p.z,0.,-p.x)+vec3(.00001,0.,0.));
    vec3 latitude=cross(p,longitude);
    vec2 slope=vec2(dot(longitude,sun),dot(latitude,sun));
    vec2 texel=vec2(1./3072.,1./1536.);
    vec2 dx=texel*slope;
    float reliefSun=texture2D(heightMap,st-dx).r-texture2D(heightMap,st+dx).r;
    float terrain=1.+clamp(2.4*reliefSun*relief,-.54,.66);
    vec3 halfV=normalize(ray+v);
    float spec=sat(dot(halfV,n));
    float glitter=pow(spec,56.)*.29+pow(spec,264.)*.43;
    float blue=dot(tex,vec3(.06,.43,.51));
    vec3 sea=vec3(.012,.057,.094)+blue*vec3(.19,.59,.77)+tex*vec3(.075,.13,.22);
    float landGrey=luma(tex);
    vec3 rock=mix(vec3(landGrey),tex,.67)*vec3(.85,.91,.98);
    vec3 pigment=mix(rock,sea,ocean);
    vec3 dazzle=vec3(.97,.86,.71)*glitter*ocean*(.28+.72*sunlight);
    float direct=.33+.81*pow(max(0.,incidence),.65);
    vec3 daylight=(pigment*terrain*direct+dazzle)*(vec3(.92,.97,1.)+vec3(.18,.05,-.12)*warm);

    // The higher cloud sample lags its shadow at low solar angles. A second
    // shifted lookup catches the sunlit edges of storm systems at low cost.
    vec2 air=st+vec2(drift*(.84+.22*cos(17.*st.y)),.0007*sin(st.x*31.416+drift*44.));
    float vapor=texture2D(clouds,air).r;
    float shadow=texture2D(clouds,air+dx*(3.1+7.*warm)).r;
    float loft=texture2D(clouds,air+dx*1.5).r;
    float cover=weather*(.35*vapor+.69*smoothstep(.012,.91,vapor));
    float cloudLight=clamp(.72+.42*(vapor-loft)+.15*vapor,.36,1.);
    daylight*=1.-weather*.38*shadow;
    vec3 cirrus=mix(vec3(.99,.76,.62),vec3(.84,.91,.99),1.-warm*.84);
    daylight=mix(daylight,cirrus*(.54+.63*direct)*cloudLight,cover*.94);

    // The source night raster includes blue terrain. Warm-channel extraction
    // keeps city lights distinct from it, even at lower mip levels.
    vec3 nightTex=texture2D(night,st).rgb;
    vec3 citySoft=texture2D(night,st,2.6).rgb;
    float cities=max(0.,nightTex.r-.42*nightTex.b-.008);
    float spill=max(0.,citySoft.r-.43*citySoft.b-.011);
    vec3 unlit=vec3(.006,.012,.028)+pigment*vec3(.085,.166,.225)+nightTex*vec3(.041,.106,.19);
    unlit+=cover*vec3(.031,.053,.075);
    unlit+=(vec3(1.,.76,.54)*pow(cities,.77)*2.42+vec3(.98,.58,.25)*spill*1.21)*lights*(1.-cover*.42);
    vec3 rgb=mix(unlit,daylight,sunlight);

    // Forward scattering, an opal core to the illuminated limb, and a warm
    // penumbra. Keep fill on the dark side low enough to silhouette the disc.
    float sunward=smoothstep(-.39,.73,incidence);
    float facing=sat(.5-.5*dot(v,ray));
    float shaft=pow(facing,3.);
    float rim=pow(edge,3.);
    vec3 scatter=mix(vec3(.10,.28,.59),vec3(.17,.47,.79),sunward);
    rgb+=vec3(.009,.044,.071)*sunlight;
    rgb+=vec3(.022,.069,.15)*exp(-abs(incidence+.095)*8.);
    rgb+=vec3(.11,.079,.063)*warm*sunlight*(.27+.73*edge);
    rgb+=scatter*(.12+.73*sunward+shaft*.45)*(.45*rim+.43*pow(edge,8.));
    rgb+=vec3(.70,.88,1.)*(.17+sunward*.78+shaft*.32)*pow(edge,14.);
    float transit=1.-smoothstep(.045,.31,distance(p,umbra));
    rgb*=1.-.95*transit;
    rgb=rgb/(1.+max(vec3(0.),rgb-.76)*.66);
    float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583))));
    gl_FragColor=vec4(rgb+(grain-.5)*.014,1.);
 }`;function P(e){let t=new l({uniforms:e,side:1,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      uniform vec3 sun;
      varying vec3 ray,centre,illum;
      void main(){
        vec4 view=modelViewMatrix*vec4(position,1.);
        centre=modelViewMatrix[3].xyz/length(modelViewMatrix[0].xyz);
        illum=normalize(normalMatrix*sun);
        ray=view.xyz;
        gl_Position=projectionMatrix*view;
      }`,fragmentShader:`
      uniform float localTime;
      varying vec3 ray,centre,illum;
      void main(){
        vec3 r=normalize(ray);
        vec3 tang=r*dot(r,centre)-centre;
        float d=length(tang),e=max(0.,d-1.);
        float facing=dot(tang/max(.001,d),illum);
        float edge=mix(.74,smoothstep(-.35,.90,facing),localTime);
        float forward=pow(max(dot(r,illum),.0),4.);
        float power=.18+.97*edge+.31*forward;
        vec3 c=vec3(.21,.60,1.)*exp(-e*104.)*.64+
               vec3(.72,.89,1.)*exp(-e*305.)*.46+
               vec3(.13,.38,.71)*exp(-e*26.)*.43+
               vec3(.14,.38,.57)*exp(-e*8.)*.20;
        c+=vec3(.41,.24,.16)*forward*exp(-e*13.);
        gl_FragColor=vec4(c*power,1.-smoothstep(.19,.31,e));
      }`});return new i(new u(1.32,96,58),t)}async function F(){let e=new p,t=await Promise.all([`earth_day.jpg`,`earth_night.jpg`,`earth_water.png`,`earth_clouds.png`,`earth-elevation.jpg`].map(async t=>{let n=await e.loadAsync(`./earth/`+t);return n.wrapS=c,n.anisotropy=4,n})),n=Object.fromEntries([`day`,`night`,`wet`,`clouds`,`heightMap`,`sun`,`relief`,`weather`,`lights`,`localTime`].map((e,n)=>[e,{value:t[n]??1}]));n.drift={value:0},n.umbra={value:new k};let r=new i(new u(1,192,128),new l({vertexShader:M,fragmentShader:N,uniforms:n})),a=P(n);a.renderOrder=-7,r.add(a);let o=()=>{let e=h();n.sun.value=j(e.latitude,e.longitude)};return o(),{earth:r,uniforms:n,now:o,dispose(){t.forEach(e=>e.dispose()),a.removeFromParent(),a.geometry.dispose(),a.material.dispose()}}}export{O as a,C as c,E as d,g as f,v as h,F as i,S as l,_ as m,A as n,x as o,D as p,j as r,y as s,k as t,b as u};