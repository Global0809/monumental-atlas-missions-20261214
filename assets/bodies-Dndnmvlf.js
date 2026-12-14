import{BufferAttribute as e,BufferGeometry as t,CatmullRomCurve3 as n,ClampToEdgeWrapping as r,Euler as i,Float32BufferAttribute as a,Group as o,IcosahedronGeometry as s,InstancedBufferGeometry as c,InstancedMesh as l,MathUtils as u,Mesh as d,Object3D as f,Points as p,Quaternion as m,RepeatWrapping as h,RingGeometry as g,ShaderMaterial as _,SphereGeometry as v,TextureLoader as y,Vector3 as b}from"./three.module-CeVBJVoU.js";var x=`
 gl_FragColor=vec4(max(color,vec3(0.)),clamp(alpha,0.,1.));
`,S=`
 float hash31(vec3 p){
   p=fract(p*vec3(.1031,.1030,.0973));
   p+=dot(p,p.yzx+33.33);
   return fract((p.x+p.y)*p.z);
 }
 float value3(vec3 p){
   vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
   vec3 e=vec3(1.,0.,0.);
   return mix(mix(mix(hash31(i),hash31(i+e.xyy),f.x),mix(hash31(i+e.yxy),hash31(i+e.xxy),f.x),f.y),
        mix(mix(hash31(i+e.yyx),hash31(i+e.xyx),f.x),mix(hash31(i+e.yxx),hash31(i+e.xxx),f.x),f.y),f.z);
 }
 float fractal3(vec3 q){
   return value3(q)*.55+value3(q*2.32-7.1)*.28+value3(q*5.02+3.2)*.17;
 }
 mat2 turn(float a){float s=sin(a),c=cos(a);return mat2(c,s,-s,c);}

 float lum(vec3 c){return dot(c,vec3(.26,.60,.14));}
`,C=`
 varying vec3 surf,shadeN,eye;
 varying vec2 st;
 uniform sampler2D relief;
 uniform float flatten, offset, amount, deep;
 void main(){
   surf=normal;st=uv;
   vec3 p=position;
   if(amount>0.){
     float h=texture2D(relief,uv).b;
     p+=normal*(h-offset)*amount*deep;
   }
   p.y*=flatten;
   shadeN=normal;shadeN.y/=flatten;
   vec4 w=modelMatrix*vec4(p,1.);
   eye=transpose(mat3(modelMatrix))*(cameraPosition-w.xyz);
   gl_Position=projectionMatrix*viewMatrix*w;
 }`,w=`
 varying vec3 surf,shadeN,eye;
 varying vec2 st;
 uniform vec3 illumination,tint,rim;
 uniform sampler2D chart, relief, veil, belt;
 uniform float age, hasChart, hasVeil, amount, focus, unveil, deep, beltReady, printing;
 uniform int family;
 uniform float flatten;
 `+S+`
 void main(){
   vec3 n=normalize(shadeN), light=normalize(illumination);
   vec3 v=normalize(eye), p=normalize(surf);
   vec2 uv=st;
   float side=clamp(dot(n,v),0.,1.), edge=1.-side;
   float phase=dot(n,light);
   float latitude=p.y;
   float h=0.;
   float eddies=0., fibre=0.;
   vec3 c=tint;
   float drift=age*.023;
   bool gas=family==4||family==5||family==6||family==7||family==10;
   float swirl=0.;
   float spot=0.,stormCloud=0.;
   if(gas){
     // Analytic shear field. The sampled map retains its original band centres.
     float stripe=sin(latitude*42.+1.7*sin(latitude*21.-.8));
     float yarn=sin(latitude*164.+p.z*.8);
     uv.x+=.0016*sin(latitude*96.+drift)+.0034*stripe*sin(drift*1.68);
     // Feed wind at two scales through the same latitude-preserving
     // streamlines. Fine high altitude clouds travel across coarser bands.
     if(focus>.04){
       vec3 stream=p*vec3(15.,78.,15.)+vec3(drift*.72,0.,-drift*.46);
       float sweep=value3(stream*.47+stripe*1.2)-.5;
       swirl=fractal3(stream+sweep*3.8)-.5;
       vec3 drifted=stream+vec3(swirl*3.72+.65,swirl*2.4,sweep*3.8);
       eddies=value3(drifted*4.8+vec3(-drift,0.,drift))-.5;
       fibre=value3(drifted*vec3(11.,14.2,11.)+eddies*1.35)-.5;
       float turbulence=(family==4||family==7)?1.:.44;
       uv+=vec2(.0041,.0036)*(swirl+eddies*.48+fibre*.18)*turbulence;
     }
     if(family==4||family==7){
       vec2 origin=family==4?vec2(.368,.385):vec2(.538,.396);
       vec2 delta=(uv-origin)*vec2(1.13,1.);
       spot=1.-smoothstep(.012,.051,length(delta));
       vec2 spin=turn(.38*spot*sin(2.*drift+length(delta)*64.))*delta;
       if(focus>.1&&spot>.0){
         // Draw the inner weather bands in a rotating stream-coordinate
         // frame. The offset carries the fine structure around the vortex
         // rather than scrolling a second map across its centre.
         float basin=length(delta);
         float velocity=sign(float(family)-6.)*(8.6*drift*exp(-basin*29.));
         vec2 core=turn(velocity+swirl*.13+basin*64.)*spin;
         float roil=value3(vec3(core*223.,age*.012));
         float wisps=fractal3(vec3(core*601.,1530.*basin+roil*1.8+swirl*2.9));
         float pressure=value3(vec3(core*516.,basin*3360.+swirl*2.6+wisps));
         stormCloud=spot*((wisps-.5)*.67+(pressure-.5)*.33);
         spin=turn(stormCloud*.093)*spin;
       }
       uv=origin+spin/vec2(1.13,1.);
     }
     c=mix(c,texture2D(chart,uv).rgb,hasChart);
     if(family==4){
       c=(c-.56)*1.32+.555;
       c*=vec3(1.15,1.00,.89);
       c=mix(c,c*vec3(1.065,.58,.47),spot*.96);
       c*=1.+swirl*.27+eddies*.125+fibre*.075+yarn*.011+stormCloud*.61;
       c-=vec3(.058,.052,.04)*spot;
       c+=vec3(.085,.058,.041)*smoothstep(.09,.279,stormCloud);
       float curls=abs(swirl*3.6+eddies*.78+.11*fibre);
       c+=vec3(.108,.080,.060)*(smoothstep(.53,.91,curls)-.23);
     }
     if(family==5){
       c=(c-.5)*1.36+.55;
       c*=vec3(1.14,1.03,.86)*(1.+swirl*.16+eddies*.09+fibre*.031+sin(latitude*168.+.72)*.017);
       // The hexagonal polar feature is an illustrative, flowing pattern.
       if(latitude>.91){
         float a=atan(p.x,p.z);
         float polar=length(p.xz)+.009*cos(a*6.+drift*.6);
         c*=.74+.23*smoothstep(.11,.19,polar)+.06*cos(polar*84.);
       }
     }
     if(family==6){
       c=mix(c,tint,.4);
       c*=vec3(.86,1.05,1.02)*(.976+swirl*.112+.018*stripe+.006*yarn+eddies*.083+fibre*.02);
       c+=vec3(.06,.04,.02)*smoothstep(.32,.96,abs(latitude));
     }
     if(family==7){
       c=(c*vec3(.77,1.18,1.12)+vec3(.018,.025,.065))*(1.+swirl*.31+eddies*.112+fibre*.047+.037*stripe);
       c+=vec3(.1,.24,.35)*smoothstep(.028,.27,stormCloud);
       c+=vec3(.21,.45,.6)*smoothstep(.19,.33,swirl)*(1.-smoothstep(.08,.27,abs(p.y+.4)));
     }
     if(family==10){
       float haze=fractal3(p*vec3(5.,16.,5.)+vec3(.23*age*.03,0.,drift));
       float hood=smoothstep(.25,.97,latitude);
       c=mix(vec3(1.,.64,.276),vec3(.43,.49,.50),hood*.61);
       c*=.88+.24*haze+.015*stripe+swirl*.094+eddies*.06;
     }
   }else{
     c=mix(c,texture2D(chart,uv).rgb,hasChart);
     // Grid-derived relief for the Moon and Mars. Grey-scale derivatives below
     // provide only illustrative microrelief for bodies without elevation data.
     vec3 east=normalize(vec3(p.z,0.,-p.x)+vec3(1e-6,0.,0.));
     vec3 north=cross(p,east);
     if(amount>0.){
       vec2 slope=texture2D(relief,uv).rg-.50196;
       float strength=family==2?1.94:3.1;
       n=normalize(n-deep*strength*(east*slope.r+north*slope.g));
     }else if(focus>.01&&family!=1){
       vec2 texel=1./max(vec2(textureSize(chart,0)),vec2(1.));
       float val=lum(c);
       float dx=lum(texture2D(chart,uv+vec2(texel.x,0.)).rgb)-val;
       float dy=lum(texture2D(chart,uv+vec2(0.,texel.y)).rgb)-val;
       n=normalize(n-1.42*focus*hasChart*(east*dx+north*dy));
     }
     if(family==0){
       c=(c-.46)*1.16+.47;
       c=mix(c,c*vec3(1.12,1.03,.96),.76);
     }
     if(family==1){
       // Break up the leading edge as the cloud envelope is peeled back.
       vec3 jet=vec3(p.x*6.+drift*.35,p.y*14.,p.z*6.-drift*.52);
       float mass=fractal3(jet);
       vec2 wind=vec2(drift*.021+sin(p.y*9.+drift)*.012,.019*(mass-.5));
       vec3 cloud=texture2D(veil,vec2(uv.x,uv.y)+wind).rgb;
       cloud=mix(vec3(1.,.81,.52),cloud,hasVeil);
       cloud=clamp((cloud-.61)*1.29+.54,0.,1.4)*(.83+.31*mass);
       float lift=smoothstep(-.18,.18,2.65*unveil-1.33+.74*p.y+.6*(mass-.5));
       c=mix(cloud,c*vec3(.95,.78,.65),lift);
       n=normalize(n+(mass-.5)*.055*east*(1.-lift));
     }
     if(family==2){
       c=mix(c,vec3(lum(c)),.51)*vec3(1.15,1.17,1.23);
       c=(c-.39)*1.21+.36;
     }
     if(family==3){
       vec3 dust=p*vec3(7.,19.,7.)+vec3(drift*.53,.05,drift*.75);
       h=focus>.1?fractal3(dust):.42;
       c*=vec3(1.02,.97,.95);
       c=mix(c,vec3(1.,.77,.57),.17*smoothstep(.48,.82,h));
     }
     if(family==8)c*=vec3(1.25,1.17,.90);
     if(family==9){
       float ice=lum(c);
       c=mix(vec3(.34,.18,.09),vec3(.89,.948,.97),smoothstep(.19,.85,ice));
     }
   }
   // The shadow edge follows the displaced terrain. Photometric roll-off
   // varies between layered atmospheres and the airless regolith.
   float mu=dot(n,light),direct=max(0.,mu);
   float air=gas?.92:(family==1?mix(.96,.11,unveil):family==3?.48:0.);
   float footprint=max(fwidth(phase),.0001);
   float twilight=.018+.064*air+min(.063,footprint*.72);
   float solar=smoothstep(-twilight,twilight,mu);
   float lunar=direct/(direct+max(.08,side));
   float diff=mix(.46*lunar+.69*pow(direct,.58),pow(direct,.76),air);
   float occlusion=smoothstep(-.13,.01,phase)*mix(.73,1.,smoothstep(-.04,.18,phase));
   float reflectivity=clamp(lum(c),.04,.94);
   vec3 albedo=max(c,vec3(.012));
   vec3 deepColor=mix(vec3(.47,.56,.73),vec3(.066,.093,.16),air);
   // The unlit hemisphere carries just a dim, cool suggestion of terrain.
   vec3 fill=deepColor*(.046+.051*max(n.y,.0))*albedo;
   fill+=vec3(.010,.018,.027)*(.45+side);
   fill+=vec3(.071,.10,.142)*pow(edge,3.8)*smoothstep(.16,.93,-phase)*(.42+reflectivity);
   fill+=rim*vec3(.028,.049,.065)*pow(edge,1.5);
   vec3 kelvin=mix(vec3(1.09,.865,.688),vec3(1.032,.998,.97),smoothstep(.01,.38,phase));
   float raking=clamp(.53+1.55*(mu-phase),.0,1.);
   vec3 color=fill+albedo*kelvin*solar*(.038+(1.14-.09*reflectivity)*diff)*occlusion;
   color*=mix(.89,1.06,raking);
   if(family==5){
     // Finite light-source penumbra is wider at longer intersections.
     vec3 point=p*vec3(1.,flatten,1.);
     float ray=-point.y/(abs(light.y)<.0001?.0001:light.y);
     vec3 hit=point+ray*light;
     float at=(length(hit.xz)-1.12)/1.26;
     if(ray>0.&&at>0.&&at<1.&&abs(light.y)>.006){
       float margin=.0018+.006*ray;
       float mask=.5*texture2D(belt,vec2(at,.5)).a;
       mask+=.25*texture2D(belt,vec2(at-margin,.5)).a;
       mask+=.25*texture2D(belt,vec2(at+margin,.5)).a;
       color*=1.-.8*mask*beltReady*solar;
     }
     float bounce=.52*exp(-abs(p.y)*5.)*smoothstep(-.38,.68,phase);
     color+=vec3(.12,.09,.063)*bounce;
   }
   // A thin daylit volume and a distinct, much cooler anti-solar contour.
   float limb=pow(edge,2.6);
   float sky=smoothstep(-.28,.45,phase);
   float towards=smoothstep(-.12,.93,phase);
   float dusk=exp(-abs(phase)*11.)*(1.-smoothstep(.36,.72,side));
   vec3 forward=mix(vec3(.76,.89,1.),rim,.53);
   float airlight=(.084+.175*limb)*air*sky;
   color=mix(color,forward*vec3(1.,.984,.956)*(.25+.49*towards),airlight);
   color+=rim*air*.16*dusk;
   color+=forward*air*pow(edge,4.)*(.014+.304*towards);
   color+=mix(vec3(.13,.25,.47),forward,sky)*pow(edge,10.)*(.23+.62*towards)*(.13+.87*air);
   color+=vec3(.96,.98,1.)*exp(-side*17.)*towards*(.18+.42*air);
   // Hold tonal detail in the high-albedo bands as they fill the frame.
   float exposure=mix(.89,gas?.786:.815,focus);
   vec3 diffuse=min(vec3(.73),color);
   color=mix(color,diffuse*exposure+max(color-diffuse,vec3(0.))*.65,printing);
   float alpha=1.;
   `+x+`
 }`,T=`
 varying vec3 ray,center;
 uniform float flatten;
 void main(){
   vec3 cameraLocal=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
   cameraLocal.y/=flatten;
   center=-cameraLocal;
   ray=position-cameraLocal;
   vec3 p=position;p.y*=flatten;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`,E=`
 varying vec3 ray,center;
 uniform vec3 rim,ringLight;
 uniform float fade,unveil;
 uniform int family;
 void main(){
    vec3 forward=normalize(ray);
    float r=length(cross(forward,center));
    float thickness=max(r-.999,0.);
    float veil=family==1?1.-.84*unveil:1.;
    vec3 tangent=normalize(forward*dot(forward,center)-center+1.e-6);
    float phase=dot(tangent,normalize(ringLight));
    float day=smoothstep(-.34,.76,phase);
    float glancing=pow(max(.0,phase),3.);
    vec3 spectral=mix(vec3(.078,.18,.39),mix(rim,vec3(1.,.946,.843),.26),day);
    float skin=exp(-thickness*248.);
    float scatter=exp(-thickness*86.);
    float halo=exp(-thickness*24.);
    vec3 color=mix(spectral,vec3(.87,.95,1.),skin*.38*day);
    float alpha=veil*fade*(.61*skin+.37*scatter+.12*halo)*(.15+.72*day+.68*glancing)*(1.-smoothstep(1.10,1.17,r));
    `+x+`
 }`,D=`
 varying vec3 surf,shadeN,eye;
 varying vec2 st;
 uniform sampler2D chart;
 uniform float age, focus, hasChart, eruption, printing;
 `+S+`
 void main(){
    vec3 n=normalize(shadeN),v=normalize(eye),p=normalize(surf);
    float edge=1.-clamp(dot(n,v),0.,1.);
    float s=age*.13;
    float a=value3(p*16.+s*.22);
    float b=value3(p*33.-s*.33);
    vec2 uv=st+vec2(a-.5,b-.5)*.013;
    float src=lum(texture2D(chart,uv).rgb);
    float broad=mix(.64+.18*a,src,hasChart);
    // The source map supplies active-region placement. Two shear layers
    // break the broad regions into convective cells, with hotter penumbrae.
    float sw=fractal3(19.*p+vec3(a,b,s*.4));
    float fine=.52,lanes=.53;
    if(focus>.03){
      vec3 q=p*(132.+18.*sw)+vec3(.45*s,a,b);
      float detail=value3(q*2.7+s);
      float coarse=value3(q-s*.58);
      fine=coarse*.57+detail*.29+value3(q*5.28+coarse)*.14;
      lanes=smoothstep(.14,.48,abs(2.*fine-1.));
    }
    float contrast=(fine-.5)*.34+(sw-.5)*.24-(lanes-.4)*.041;
    float hot=clamp(.48+.72*(broad-.55)+contrast,0.,1.);
    float spots=1.-smoothstep(.14,.447,broad+contrast*.52);
    float pores=smoothstep(.665,.87,sw*1.08-fine*.17);
    float regions=smoothstep(.56,.95,hot);
    // Limb darkening and a thin white photospheric cusp give the burning
    // surface a clear optical radius before the scattered atmosphere.
    float prime=1.-pow(edge,1.44);
    float temp=.30+.33*prime+hot*.42-.13*spots-.123*pores;
    vec3 ember=vec3(.69,.172,.042);
    vec3 honey=vec3(1.092,.608,.221);
    vec3 daylight=vec3(1.28,1.094,.872);
    vec3 color=mix(ember,honey,smoothstep(.11,.68,temp));
    color=mix(color,daylight,smoothstep(.46,.975,temp));
    color*=.78+.144*hot+.17*prime;
    color*=1.-spots*.18;
    color+=vec3(1.,.92,.68)*(.352*regions+pow(edge,8.)*.32);
    color+=vec3(.43,.39,.30)*pow(edge,34.);
    float flare=pow(max(dot(n,normalize(vec3(-.093,.86,.45))),0.),29.);
    color+=flare*eruption*vec3(.97,.66,.32);
    float sunPrint=mix(.835,.689,focus);
    color*=mix(vec3(1.),vec3(1.,.929,.819)*sunPrint,printing);
    float alpha=1.;
    `+x+`
 }`,O=`
 varying vec3 ray,center;
 uniform float age,focus,eruption;
 `+S+`
 void main(){
    vec3 f=normalize(ray);
    vec3 edge=f*dot(f,center)-center;
    float r=length(edge),d=max(.0,r-1.);
    vec3 unit=normalize(edge+vec3(.00001));
    float t=age*.14;
    float flare=pow(max(dot(unit,normalize(vec3(-.095,.86,.46))),0.),15.)*eruption;
    float beacon=clamp(value3(unit*4.1+t*.1),0.,1.);
    float streamers=.125+.875*smoothstep(.32,.865,beacon);
    float strands=0.,fibres=0.;
    if(r<2.31){
      // Measure in the tangent plane. Flux lines are radially stretched
      // with a weak curl as they pass through the outer corona.
      vec3 w=unit+cross(unit,vec3(.08,.15,.04))*d*(.28+.62*beacon);
      float a=value3(w*19.+beacon*1.4+t*.7-d*1.35);
      float b=value3(w*68.+a*1.25-d*3.3-t*.72);
      float c=value3(w*171.+b*.85-d*6.1+t*.92);
      float fine=value3(w*422.+c-d*10.6-t*1.2);
      fibres=pow(.28*b+.5*c+.22*fine,3.)*2.2;
      strands=(a*.47+b*.16+fibres*.46)*(.18+streamers*.94);
      strands*=1.-smoothstep(.85,1.30,d);
    }
    float heat=exp(-d*54.);
    float rim=exp(-d*182.);
    float ray=exp(-d*(4.6-streamers*2.3));
    float haze=exp(-d*1.73)*.155;
    float inner=(1.23*fibres+.37)*exp(-d*17.);
    float blast=.86*flare*(.14+fibres)*exp(-d*3.7);
    vec3 color=mix(vec3(1.,.54,.22),vec3(1.,.819,.587),heat);
    color+=vec3(.51,.56,.58)*rim;
    color=mix(color,vec3(.9,.806,.74),.52*smoothstep(.26,.89,d));
    float alpha=(haze+.78*rim+.37*heat+inner+strands*ray*.68+blast)*(1.-smoothstep(2.27,3.14,r));
    `+x+`
 }`;function k(){let e=[],n=[],r=[],i=1773,o=()=>(i=1664525*i+1013904223>>>0)/4294967296;for(let t=0;t<29;t++){let i=t===0?1.68:t*2.39996,a=t===0?.47:t<12?.12+(o()-.5)*.38:o()*1.8-.9,s=new b(Math.cos(i)*Math.sqrt(1-a*a),Math.sin(i)*Math.sqrt(1-a*a),a),c=new b(-Math.sin(i),Math.cos(i),0).applyAxisAngle(s,t===0?.06:(o()-.5)*1.65),l=new b().crossVectors(s,c),u=t===0?.18:.026+o()**2*.119,d=u*(.45+.56*o()),f=t===0?15:4;for(let i=0;i<f;i++){let a=e.length/3,p=o()*6.2831,m=i/f;for(let o=0;o<=52;o++){let f=o/52*Math.PI,h=.972+u*Math.sin(f)*(1-.32*m),g=s.clone().multiplyScalar(h).addScaledVector(c,d*Math.cos(f)*(1-.33*m)+.008*Math.cos(f*3+p)).addScaledVector(l,.2*d*Math.sin(f*3+p)),_=c.clone().multiplyScalar(-d*Math.sin(f)).addScaledVector(s,u*Math.cos(f)).normalize(),v=new b().crossVectors(_,l).normalize(),y=i===0?.0034:.0016;for(let s=0;s<5;s++){let c=s/5*2*Math.PI,u=g.clone().addScaledVector(v,y*Math.sin(c)).addScaledVector(l,y*Math.cos(c));if(e.push(u.x,u.y,u.z),n.push(o/52,p,i===0?1:.49,+(t===0)),o<52){let e=a+o*5+s,t=a+o*5+(s+1)%5;r.push(e,t,t+5,e,t+5,e+5)}}}}}let s=new t;return s.setAttribute(`position`,new a(e,3)),s.setAttribute(`field`,new a(n,4)),s.setIndex(r),s}function ee(e,t){let n=new d(new v(3.15,64,40),new _({vertexShader:T,fragmentShader:O,uniforms:t,transparent:!0,blending:2,side:1,depthWrite:!1,toneMapped:!1}));n.name=`Corona · optical scattering`,n.renderOrder=1,e.add(n);let r=new d(k(),new _({uniforms:t,transparent:!0,blending:2,side:2,depthWrite:!1,toneMapped:!1,vertexShader:`
      attribute vec4 field;
      uniform float age,eruption;
      varying vec4 meta;
      void main(){
        meta=field;
        float crest=sin(field.x*3.14159);
        float pulse=sin(field.x*7.+field.y+age*1.8);
        vec3 p=position*(1.+crest*(pulse*.003+.019*sin(field.y+age*.58)+eruption*.073*field.w));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying vec4 meta;
      uniform float age,eruption;
      void main(){
        float activeLoop=.68+.32*sin(age*.45+meta.y);
        float surge=.63+.37*sin(age*2.+meta.x*19.+meta.y);
        float alpha=(.67+eruption*meta.w)*meta.z*activeLoop*surge;
        vec3 color=vec3(1.15,.48+.32*surge,.19)*(.72+.48*surge);
        `+x+`
      }`}));return r.name=`Magnetic arches`,r.material.forceSinglePass=!0,r.renderOrder=2,e.add(r),r}var A=b,j=Math.PI*2,M=new m().setFromEuler(new i(.378,0,-.289,`ZXY`)),N=(e,t,n)=>new A(e*Math.sin(t),n,e*Math.cos(t)),P=new n([N(4.46,-.105,1.14),N(3.2,-.08,.51),N(2.4,-.055,.161),N(2.078,.045,.041),N(1.94,.174,.008),N(1.787,.36,-.005),N(1.65,.588,.007),N(1.54,.867,.029),N(1.558,1.14,.095),N(1.92,1.61,.37),N(2.68,2.28,.76),N(4.24,3.16,1.19)],!1,`centripetal`);function F(e){let t=u.clamp(e,0,1),n=P.getPoint(t),r=P.getTangent(t),i=u.smoothstep(t,.04,.29)*(1-u.smoothstep(t,.54,.79)),a=n.clone().normalize().negate();r.y*=.8;let o=a.lerp(r,.83*i).normalize().multiplyScalar(1.3).add(n),s=.104*Math.sin(j*t)-.164*i*Math.sin(t*8+1.7),c=new A(0,1,0).applyAxisAngle(a.clone().normalize(),s).normalize();return{position:n.applyQuaternion(M),target:o.applyQuaternion(M),up:c.applyQuaternion(M)}}var I=`
 varying vec3 disc;
 varying vec3 eye;
 void main(){
   vec3 e=vec3(position.x,0.,position.y);
   disc=e;
   vec4 w=modelMatrix*vec4(e,1.);
   vec3 worldCamera=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
   eye=worldCamera-e;
   gl_Position=projectionMatrix*viewMatrix*w;
 }`,L=`
 float shadowOfPlanet(vec3 pos,vec3 light){
   // Intersect in the oblate planet's scaled frame. Slightly broaden the
   // penumbra on outer bands, where the limb subtends a smaller angle.
   vec3 q=pos*vec3(1.,1.098,1.);
   vec3 ray=normalize(light*vec3(1.,1.098,1.));
   float day=smoothstep(-.085,.01,dot(q,ray));
   float penumbra=.035+.085*max(0.,-dot(q,ray));
   float limb=length(cross(q,ray));
   float shade=smoothstep(1.-penumbra,1.+penumbra,limb);
   return mix(.69*shade+.31*smoothstep(.75,1.25,limb),1.,day);
 }
`,R=`
 varying vec3 disc;
 varying vec3 eye;
 uniform vec3 ringLight;
 uniform sampler2D belt;
 uniform float beltReady, encounter,age,printing,focus;
 uniform int family;
 `+L+`
 void main(){
    float radius=length(disc.xz);
    vec3 ray=normalize(ringLight);
    float day=shadowOfPlanet(disc,ray);
    float dist=length(eye);
    float side=abs(dot(normalize(eye),vec3(0.,1.,0.)));
    vec3 color;
    float alpha;
    if(family==5){
      float u=(radius-1.12)/1.26;
      // Use the measured band mask for optical depth, with anti-aliased
      // narrow ripples co-rotating in the denser bands.
      vec4 map=texture2D(belt,vec2(u,.5));
      float footprint=fwidth(u);
      float narrow=1.-smoothstep(.00012,.0032,footprint);
      float medium=1.-smoothstep(.001,.014,footprint);
      float ripple=sin(u*333.+sin(u*61.)*1.5)*.058*medium;
      ripple+=(sin(u*1684.)+sin(u*2752.+.57))*narrow*.023;
      float density=clamp(mix(.54,map.a,beltReady)*(1.+ripple),0.,.998);
      float pathLength=1./max(.12,side);
      float optical=-log(max(.005,1.-density));
      float path=1.-exp(-optical*pathLength*.86);
      float glint=pow(max(.0,dot(-normalize(eye),ray)),12.);
      float anisotropy=smoothstep(.2,.95,-dot(normalize(eye),ray));
      float daySide=smoothstep(-.021,.021,ray.y*eye.y);
      float power=.43+.52*sqrt(abs(ray.y));
      float transmitted=(.573+glint*.46)*exp(-.47*optical);
      float reflected=.72+.24*pow(density,.45);
      float sky=.3+.7*day;
      float gap=1.-smoothstep(.004,.013,abs(u-.669));
      float cool=smoothstep(.28,.82,u);
      vec3 ice=mix(vec3(.947,.801,.664),vec3(.738,.822,.938),cool);
      ice=mix(ice,vec3(1.,.875,.726),.39*pow(density,2.));
      vec3 indirect=vec3(.053,.078,.141)*(.86+.14*cool);
      // Keep a dim, blue population in the shadow. A very thin, bright
      // backscatter appears only at a grazing angle.
      float dusk=pow(max(.0,1.-abs(day*2.-1.)),2.);
      float sheen=pow(1.-side,4.);
      float phase=mix(transmitted,reflected,daySide);
      float micro=fract(sin(dot(floor(disc.xz*879.),vec2(50.96,32.32)))*23968.)-.5;
      float grain=encounter*micro*.084*(1.-smoothstep(.05,.93,dist));
      color=ice*day*power*phase*(.46+.58*sqrt(density)+grain+ripple);
      color+=sky*vec3(1.,.895,.76)*(.19*anisotropy+.42*glint)*(.7+.3*sheen);
      color+=vec3(.42,.32,.242)*dusk*.07;
      color+=indirect*(.64+.45*day+.75*sheen);
      // Wider light gathering when individual bands become sub-pixel.
      color+=(1.-focus)*ice*(.092+.12*day)*(.43+sqrt(density));
      color*=1.-.3*gap;
      color*=1.-.147*printing;
      // Small tertiary rings fade into empty space near the thresholds.
      float inner=smoothstep(.0,.13,u),outer=1.-smoothstep(.952,1.,u);
      alpha=path*mix(.44,1.,inner*outer)*(.84+.15*density);
      if(encounter>.0)alpha*=mix(1.,smoothstep(.065,.47,dist),encounter);
    }else{
      float u=(radius-1.40)/.69;
      float bands=0.;
      float footprint=max(fwidth(u),.002);
      for(int i=0;i<9;++i){
        float k=float(i);
        float position=.07+k*.097-.017*sin(k*2.);
        float coverage=1.-smoothstep(.001,.005+.83*footprint,abs(position-u));
        bands+=coverage*clamp(.020/footprint,.56,1.);
      }
      float epsilon=1.-smoothstep(.004,.017+.65*footprint,abs(.921-u));
      color=mix(vec3(.083,.157,.236),vec3(.67,.86,.921),day);
      alpha=(bands*.44+epsilon*.74+.035*smoothstep(.15,.34,u)*(1.-smoothstep(.91,.95,u)));
    }
    `+x+`
 }`;function z(n,r){let i=182377,a=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,c=r===`cinematic`||r===`high`||r===`auto`,u=c?2430:1210,d=c?540:282;function m(e){let t=new s(1,e),n=t.attributes.position;for(let e=0;e<n.count;e++){let t=n.getX(e),r=n.getY(e),i=n.getZ(e),a=Math.abs(t*.63+r*.28-i*.69),o=(.877+.08*Math.sin(6.4*t+3.82*r-3.6*i)+.042*Math.sin(t*13+r*21+i*16)+.055*Math.cos(t*2.2-r*4.7+i*3.14))*(1+.112*a);n.setXYZ(e,t*o,Math.max(-.714,Math.min(.624,r*o))+.12*t,i*o)}return t.computeVertexNormals(),t}let h=new _({uniforms:n,toneMapped:!1,vertexShader:`
      varying vec3 body, normalIce, loc, eye; varying float crystal;
      uniform float age;
      void main(){
        mat4 m=instanceMatrix;
        vec3 worldCamera=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
        vec3 mid=m[3].xyz;
        float speed=.031*(age+mid.z);
        float phase=.004*sin(speed+mid.x+mid.z);
        vec3 ice=mid+vec3(phase*mid.z,0.,-phase*mid.x);
        float d=distance(ice,worldCamera);
        if(d>.58){gl_Position=vec4(2.,2.,2.,1.);return;}
        float scale=smoothstep(.018,.046,d)*(1.-smoothstep(.25,.58,d));
        float sw=age*(.14+.11*sin(mid.y*84.+mid.x))+mid.x*26.;
        mat2 rot=mat2(cos(sw),sin(sw),-sin(sw),cos(sw));
        vec3 vertex=position;
        vertex.xz=rot*vertex.xz;
        vec3 n=normal;n.xz=rot*n.xz;
        body=ice+mat3(m)*vertex*scale;
        vec3 den=vec3(dot(m[0].xyz,m[0].xyz),dot(m[1].xyz,m[1].xyz),dot(m[2].xyz,m[2].xyz));
        normalIce=normalize(mat3(m)*((n*.55+vertex*.45)/max(vec3(1.e-10),den)));
        loc=position;
        eye=worldCamera-body;
        crystal=fract(sin(mid.z*1348.-mid.x*73.)*428.);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(body,1.);
      }`,fragmentShader:`
      varying vec3 body,normalIce,loc,eye;
      varying float crystal;
      uniform vec3 ringLight;
      uniform float printing;
      `+L+S+`
      void main(){
        vec3 raw=normalize(normalIce);
        vec3 light=normalize(ringLight),viewDir=normalize(eye);
        float d=length(eye);
        float inside=1.-smoothstep(.21,.42,d);
        float stone=smoothstep(.0,.26,crystal);
        vec3 samplePos=(loc+crystal*2.48)*vec3(5.2,4.7,6.25);
        float rough=.5,slit=0.,frost=.5;
        vec3 n=raw;
        if(d<.42){
          rough=fractal3(samplePos+crystal*3.72);
          float fault=value3(samplePos*.59+rough*.53);
          slit=1.-smoothstep(.011,.048,abs(fault-.476));
          vec3 micro=vec3(rough,value3(samplePos*2.1),value3(samplePos*3.1+fault))-.5;
          frost=value3(samplePos*15.8+rough);
          n=normalize(n+(micro+vec3(.018,.32,.16)*slit)*inside*(.5+.17*frost));
        }
        float direct=max(0.,dot(n,light));
        float scatter=max(.0,-dot(n,light));
        float incidence=abs(dot(viewDir,n));
        float fresnel=pow(max(0.,1.-incidence),2.7);
        float reflecting=max(.0,dot(n,normalize(light+viewDir)));
        float spec=pow(reflecting,36.)+.62*pow(reflecting,122.);
        float shadow=shadowOfPlanet(body,light);
        float transmitted=pow(max(0.,dot(-light,viewDir)),3.);
        float attenuation=mix(1.,.72+.46*rough,frost);
        vec3 ice=mix(vec3(.51,.429,.334),vec3(.571,.72,.851),stone);
        vec3 inner=vec3(.123,.233,.368)*(stone*.58+.28);
        vec3 bounce=mix(vec3(.045,.068,.128),vec3(.087,.165,.229),smoothstep(-1.,1.,n.y));
        vec3 color=(.32+.94*shadow)*bounce*(.39+.79*rough);
        color+=ice*(.028+shadow*pow(direct,.8)*.77)*attenuation;
        color+=inner*(scatter*.69+transmitted*.81)*(.24+.76*shadow);
        color+=vec3(.18,.45,.665)*fresnel*(.46+.57*direct)*(.25+.75*shadow);
        color+=vec3(1.,.836,.593)*shadow*(spec*(.77+.7*frost)+fresnel*.24);
        color+=vec3(.41,.716,.794)*inside*slit*(.068+.34*direct)*(.26+.74*shadow);
        color*=mix(.82,1.21,frost);
        float fog=1.-exp(-d*3.45);
        color=mix(color,mix(vec3(.069,.086,.15),vec3(.31,.31,.334),shadow),fog*.66);
        color*=1.-.165*printing;
        float alpha=1.;
        `+x+`
      }`}),g=new l(m(1),h,u-d),v=new l(m(3),h,d),y=new f,b=c?61e3:29e3,C=new Float32Array(b*3),w=new Float32Array(b);for(let e=0;e<b;e++){let t=1.37+a()*.968;Math.abs(t-1.982)<.032&&a()<.91&&(t-=.12);let n=a()*1.57-.23,r=e<u?.018:.003+.004*a()+.034*a()**5,i=(a()+a()+a()-1.5)*r+41e-5*Math.sin(n*52+t*29),o=t*Math.sin(n),s=t*Math.cos(n);if(C.set([o,i,s],e*3),w[e]=a(),e>=u)continue;let c=e<d?.0021+.0039*a()**2+.0028*a()**16:74e-5+.0018*a()**2;if(y.position.set(o,i*(c>.005?1.3:1),s),e<6){let[t,n,r,i]=[[.336,.054,.016,.0074],[.39,-.052,.021,.0061],[.478,.036,.011,.0082],[.485,-.032,-.021,.0045],[.513,.051,-.016,.0064],[.551,-.042,-.025,.0048]][e],a=P.getPoint(t),o=P.getTangent(t),s=new A().crossVectors(o,new A(0,1,0)).normalize();a.addScaledVector(o,.109).addScaledVector(s,n),a.y+=r,y.position.copy(a),c=i}y.rotation.set(a()*j,a()*j,a()*j),y.scale.set(c*(1+a()*.92),c*(.5+a()*.6),c*(.67+a()*.7)),y.updateMatrix(),e<d?v.setMatrixAt(e,y.matrix):g.setMatrixAt(e-d,y.matrix)}v.instanceMatrix.needsUpdate=!0,v.frustumCulled=!1,v.name=`Saturn · foreground boulders`,g.instanceMatrix.needsUpdate=!0,g.frustumCulled=!1,g.name=`Saturn · foreground ice fragments`;let T=new t;T.setAttribute(`position`,new e(C,3)),T.setAttribute(`particle`,new e(w,1));let E=new _({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:n,blending:2,vertexShader:`
      attribute float particle;
      varying float lightness;
      varying vec3 tint;
      uniform vec3 ringLight;
      uniform float age;
      `+L+`
      void main(){
        vec3 cameraLocal=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
        float t=age*.017;
        vec3 p=position;
        float drift=.0027*sin(particle*62.8+t*7.);
        p+=vec3(drift*p.z,.00044*sin(p.x*3.+t*5.),-drift*p.x);
        float d=length(cameraLocal-p);
        float sun=shadowOfPlanet(p,normalize(ringLight));
        float sparkle=.43+.55*pow(.5+.5*sin(age*1.1+particle*50.),5.);

        float glitter=pow(particle,10.);
        lightness=(1.-smoothstep(.38,.95,d))*smoothstep(.004,.015,d)*sparkle*(.28+.58*sun)*(.5+.42*glitter);
        tint=mix(vec3(.54,.72,.94),vec3(1.,.85,.64),particle);
        gl_PointSize=clamp(.8+(.1+glitter*.25)/max(.002,d),1.,12.);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:`varying vec3 tint;varying float lightness;
      void main(){
        vec3 color=tint;
        float r=length(gl_PointCoord-.5);
        float alpha=lightness*(exp(-r*r*21.)+.07*exp(-r*r*8.));
        `+x+`
      }`}),D=new p(T,E);D.name=`Saturn · ice dust`,D.frustumCulled=!1;let O=new o;return O.add(g,v,D,B(n,c)),O}function B(e,t){let n=new g(1.22,2.39,164,1),r=new c;r.index=n.index,r.setAttribute(`position`,n.attributes.position),r.instanceCount=t?12:6;let i=new _({uniforms:e,transparent:!0,depthWrite:!1,side:2,blending:2,toneMapped:!1,vertexShader:`
      varying vec3 pos,eye;
      varying float height;
      void main(){
        height=(float(gl_InstanceID)+.5)*${2/r.instanceCount} - 1.;
        vec3 cam=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
        pos=vec3(position.x,.029*height*abs(height),position.y);
        eye=cam-pos;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
      }`,fragmentShader:`
      varying vec3 pos,eye;
      varying float height;
      uniform vec3 ringLight;
      uniform float age;
      uniform sampler2D belt;
      `+L+`
      void main(){
        float d=length(eye);
        float angle=abs(eye.y/max(.0001,d));
        float radius=length(pos.xz);
        float uv=(radius-1.12)/1.26;
        float dust=texture2D(belt,vec2(uv,.5)).a;
        float shadow=shadowOfPlanet(pos,normalize(ringLight));
        float body=1.-smoothstep(.0,1.,abs(height));
        float cover=1.-smoothstep(.044,.34,angle);
        float column=smoothstep(.015,.38,d)*(1.-smoothstep(1.2,3.1,d));
        float wave=.84+.14*sin(radius*67.+sin(54.*pos.x+.035*age)+31.*pos.z);
        float alpha=wave*body*cover*column*(.15+.85*dust)*${.79/r.instanceCount};
        float glare=pow(max(.0,dot(-normalize(eye),normalize(ringLight))),4.);
        vec3 color=mix(vec3(.23,.4,.58),vec3(1.27,.924,.654),shadow*.89);
        color*=.89+glare;
        `+x+`
      }`});i.forceSinglePass=!0;let a=new d(r,i);return a.frustumCulled=!1,a.name=`Saturn · suspended ice veil`,a.renderOrder=2,a}function te(e,t,n,r){let i=new d(new g(n?1.12:1.4,n?2.38:2.09,342,1),new _({uniforms:t,vertexShader:I,fragmentShader:R,transparent:!0,depthWrite:!1,side:2,toneMapped:!1}));i.name=n?`Saturn · rings`:`Uranus · rings`,i.material.forceSinglePass=!0,e.add(i);let a;return i=>{n&&(i&&!a&&(a=z(t,r),e.add(a)),a&&(a.visible=i))}}var V={mercury:[0,`2k_mercury.jpg`,10127477,12234404,0,.01,0,0,1,.06],venus:[1,`2k_venus_surface.jpg`,15380852,16763753,40,-.005,-.15,.02,1,.85],moon:[2,`lroc_color_2k.jpg`,11579572,11455472,7,.001,0,0,1,0],mars:[3,`2k_mars.jpg`,13662034,16744536,-86,.008,.105,.3,1,.48],jupiter:[4,`2k_jupiter.jpg`,14862505,16768697,-37,.0035,.025,-.048,.935,.4],saturn:[5,`2k_saturn.jpg`,16309413,16636298,0,.014,.378,-.289,.902,.33],uranus:[6,`2k_uranus.jpg`,10347744,9436159,0,-.008,.34,-1.7,.977,.62],neptune:[7,`2k_neptune.jpg`,4618452,8108031,29,.008,-.12,-.46,.983,.84],io:[8,`io.jpg`,14862720,16760674,83,.007,.03,0,1,.08],europa:[9,`europa.jpg`,14208701,13822463,-50,.004,.08,0,1,.12],titan:[10,null,16229712,8768255,-5,.013,.06,.02,1,.88],sun:[11,`2k_sun.jpg`,16752950,16749852,4,.006,.03,.08,1,0]},H=Object.freeze(Object.keys(V)),U=Math.PI/180,W=new m;function ne(e){return new b((e>>16&255)/255,(e>>8&255)/255,(e&255)/255)}function re(e){return e!==`performance`&&e!==`balanced`}var G=e=>({value:e}),ie=e=>`./planets/`+e;function K(e,{quality:t=`high`,reduced:n=!1,onAsset:i=()=>{}}={}){if(!V[e])throw Error(`Unknown Atlas astronomical body `+e);let[a,s,c,l,f,p,m,g,x,S]=V[e],O=new o,k=new o,A=new o;O.name=`Cosmos · `+e,O.add(k),k.add(A),e===`saturn`?k.quaternion.copy(M):k.rotation.set(m,0,g,`ZXY`),A.rotation.y=-Math.PI*.5-f*U;let j=e===`moon`||e===`mars`,N=e===`sun`,P=e===`saturn`,F=new Set,I={illumination:G(new b(-.7,.4,.7).normalize()),ringLight:G(new b(-.7,.4,.7).normalize()),family:G(a),tint:G(ne(c)),rim:G(ne(l)),flatten:G(x),fade:G(S),chart:G(null),veil:G(null),relief:G(null),belt:G(null),beltReady:G(0),amount:G(j?e===`moon`?22e3/1737400:33e3/3396e3:0),offset:G(e===`moon`?.5:1/3),deep:G(0),focus:G(0),hasChart:G(0),hasVeil:G(0),printing:G(0),age:G(0),unveil:G(0),eruption:G(0),encounter:G(0)},L=new _({vertexShader:C,fragmentShader:N?D:w,uniforms:I,toneMapped:!1}),R=new v(1,56,36),z=new d(R,L);z.name=e+` · main body`,A.add(z),z.onBeforeRender=e=>{I.printing.value=+!!e.getRenderTarget()};let B=N?ee(O,I):null;B&&(B.visible=!1);let H=S>0?new d(new v(1.17,72,40),new _({uniforms:I,vertexShader:T,fragmentShader:E,side:1,blending:2,depthWrite:!1,transparent:!0,toneMapped:!1})):null;H&&(H.name=e+` · atmospheric scattering`,k.add(H));let K=P||e===`uranus`?te(k,I,P,t):null,ae=new y,q=!1,J=`normal`,Y=null,oe=!1,X=0,Z=-1,Q=-1,se={};function $(e,n,a,o){if(!n||typeof document>`u`)return;let s=ie(n);ae.load(s,n=>{q||se[e]>a?n.dispose():(se[e]=a,n.colorSpace=``,n.wrapS=e===`belt`?r:h,n.anisotropy=t===`performance`?1:4,I[e].value&&(F.delete(I[e].value),I[e].value.dispose()),F.add(n),I[e].value=n,o&&(I[o].value=1),i(s))},void 0,e=>{q||i(s,e)})}let ce=e=>`preview/`+e.replace(`.jpg`,`.webp`);s&&$(`chart`,ce(s),1,`hasChart`),P&&$(`belt`,`2k_saturn_ring_alpha.png`,1,`beltReady`),e===`venus`&&$(`veil`,ce(`2k_venus_atmosphere.jpg`),1,`hasVeil`);function le(){oe||(oe=!0,s&&$(`chart`,s,2,`hasChart`),j&&$(`relief`,e+`-relief.webp`,1,`deep`),e===`venus`&&$(`veil`,`2k_venus_atmosphere.jpg`,2,`hasVeil`),Y=new v(1,...j&&re(t)?[256,160]:re(t)?[144,96]:[104,72]))}function ue(e=`normal`){J=e,K?.(e===`rings`),I.encounter.value=+(e===`rings`),N&&e===`flare`&&(Z=I.age.value),e!==`normal`&&le()}function de(t=0,r=0,i,a=0){if(!q){if(a=u.clamp(a,0,1),a>.12&&le(),z.geometry=a>.12&&Y?Y:R,I.focus.value=a,B&&(B.visible=a>.045),X=!n&&t!==Q&&t!==0?Math.min(.16,Math.max(0,r)):0,Q=t,J!==`site`&&J!==`storm`&&(A.rotation.y+=p*X),I.age.value+=X,i?.isVector3&&i.lengthSq()>1e-5&&(I.ringLight.value.copy(i).applyQuaternion(W.copy(k.quaternion).invert()).normalize(),I.illumination.value.copy(I.ringLight.value).applyQuaternion(W.copy(A.quaternion).invert())),e===`venus`){let e=+(J===`surface`),i=n||t===0?1:1-Math.exp(-Math.max(0,r)*2.4);I.unveil.value+=(e-I.unveil.value)*i,Math.abs(e-I.unveil.value)<.002&&(I.unveil.value=e)}if(N){let e=I.age.value-Z,r=Z>=0&&e<7.3?Math.min(1,e/2.4)*Math.max(0,1-(e-3.96)/3.34):0;I.eruption.value=t===0||n?+(J===`flare`):Math.max(r,Math.max(0,Math.sin(I.age.value*.31-1))**16*.73)}}}function fe(e,t,n=1){let r=e*U,i=t*U,a=Math.cos(r);return new b(a*Math.cos(i),Math.sin(r)*x,-a*Math.sin(i)).multiplyScalar(n).applyQuaternion(A.quaternion).applyQuaternion(k.quaternion)}function pe(){if(q)return;q=!0;let e=new Set([R]),t=new Set;Y&&e.add(Y),O.traverse(n=>{n.geometry&&e.add(n.geometry),n.material&&t.add(n.material),n.isInstancedMesh&&n.dispose()});for(let t of e)t.dispose();for(let e of t)e.dispose();for(let e of F)e.dispose();F.clear(),O.clear(),O.removeFromParent()}return{group:O,update:de,mode:ue,pointAt:fe,dispose:pe}}export{H as BODY_IDS,M as SATURN_AXES,K as createBody,F as saturnPass};