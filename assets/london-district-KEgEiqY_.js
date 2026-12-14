import{BoxGeometry as e,BufferGeometry as t,CanvasTexture as n,CapsuleGeometry as r,CircleGeometry as i,Color as a,CylinderGeometry as o,Euler as s,ExtrudeGeometry as c,Float32BufferAttribute as l,Group as u,LineBasicMaterial as d,LineSegments as f,MathUtils as p,Mesh as m,Points as h,Quaternion as g,ShaderMaterial as _,Shape as v,ShapeUtils as y,SphereGeometry as b,TorusGeometry as x,Vector2 as S,Vector3 as C}from"./three.module-CeVBJVoU.js";import{t as w}from"./terrestrial-reflection-CcsL5jZQ.js";var T=Math.PI*2,E=(...e)=>new C(...e),D=9606811,O=7633546,k=3362908,A=14129745,j=4753280,M=13091502,N=4350857,P=2043968,F=16766627,I=11990015;function L(n,r,i,c,d){let f=[],p=[],h=[],v=[],y=new u;y.position.fromArray(r),y.rotation.y=i,y.name=d,n.add(y);let b=new g,x=E(0,1,0);function S(e,t,n,r=[0,0,0],i=0){r.isQuaternion?e.applyQuaternion(r):e.applyQuaternion(b.setFromEuler(new s(...r))),e.translate(...n);let{position:o,normal:c}=e.attributes,l=new a(t),u=f.length/3;for(let e=0;e<o.count;e++)f.push(o.getX(e),o.getY(e),o.getZ(e)),p.push(c.getX(e),c.getY(e),c.getZ(e)),h.push(l.r,l.g,l.b,i);for(let t=0;t<(e.index?.count||o.count);t++)v.push(u+(e.index?e.index.getX(t):t));e.dispose()}let C=(t,n,r,i,a,o,s,c=0,l=0)=>S(new e(a,o,s),t,[n,r,i],[0,c,0],l),w=(e,t,n,r,i,a,s=i,c=12,l=0)=>S(new o(s,i,a,c,1,!1,c===4?Math.PI/4:0),e,[t,n,r],void 0,l);function T(e,t,n,r=.2,i=0){let a=E(...n).sub(E(...t)),s=a.clone().multiplyScalar(.5).add(E(...t));S(new o(r,r,a.length(),6),e,s.toArray(),b.setFromUnitVectors(x,a.normalize()),i)}return{box:C,cyl:w,line:T,bake:S,finish:()=>{let e=new t;e.setIndex(v),e.setAttribute(`position`,new l(f,3)),e.setAttribute(`normal`,new l(p,3)),e.setAttribute(`tint`,new l(h,4));let n=new _({uniforms:{night:c},side:2,vertexShader:`
        attribute vec4 tint;
        varying vec3 n,viewRay,local;varying vec4 base;
        void main(){
          vec4 p=modelViewMatrix*vec4(position,1.);
          viewRay=-p.xyz;n=normalMatrix*normal;base=tint;local=position;
          gl_Position=projectionMatrix*p;
        }`,fragmentShader:`
        uniform float night;
        varying vec3 n,viewRay,local;varying vec4 base;
        float grain(vec2 p){
          vec3 p3=fract(p.xyx*.1078);
          p3+=dot(p3,p3.yzx+13.13);
          return fract((p3.x+p3.y)*p3.z);
        }
        void main(){
          vec3 N=normalize(n);
          float side=max(0.,dot(N,normalize(vec3(-1.,.85,.48))));
          float rim=pow(1.-abs(dot(normalize(viewRay),N)),2.3);
          vec3 fill=mix(vec3(.54,.57,.72),vec3(.035,.069,.16),night);
          vec3 mask=base.rgb*(fill+vec3(1.,.74,.48)*side*(.84-.43*night));
          vec2 surface=vec2(local.x-local.z*1.2,local.y+.4*local.x+.24*local.z);
          float horizontal=local.y;
          float seam=abs(fract(horizontal*1.2)-.5);
          float cut=1.-smoothstep(.0,.085,seam);
          float textured=grain(floor(surface*1.45));
          mask*=.82+.26*textured-.15*cut;
          float edge=pow(1.-abs(dot(normalize(viewRay),N)),3.);
          vec3 reflected=reflect(-normalize(viewRay),N);
          float pearl=.2*.5*(1.+sin(reflected.y*29.+reflected.x*12.));
          vec3 sheen=.5+.5*cos(vec3(0.,1.9,4.0)+reflected.x*4.1+reflected.y*3.1);
          mask+=sheen*pearl*(.25+edge)*(.28+.67*night);
          mask+=.22*vec3(1.,.52,.18)*exp(-abs(local.y-4.)*.26)*night;
          mask*=.34+.66*smoothstep(.0,4.2,local.y);
          mask+=vec3(.038,.089,.146)*rim+base.rgb*base.a*(.28+night);
          gl_FragColor=vec4(mask,1.);
          #include <colorspace_fragment>
        }`}),r=new m(e,n);return y.add(r),y}}}function R(e,t){let{box:n,cyl:r,bake:a,line:o,finish:s}=L(e,[223,0,741],-.16,t,`Elizabeth Tower`);n(A,0,29,0,13.8,58,13.8);for(let e of[-1,1]){for(let t of[-1,1])n(M,e*6.7,28,t*6.7,1.45,56,1.45),r(A,e*6.9,68,t*6.9,.96,12,0,4);for(let t=-4;t<=4;t+=2)n(P,t,26,e*6.99,.98,38,.2),n(P,e*6.99,26,t,.2,38,.98)}for(let e of[5,17,27,37,47,49,62,64])n(M,0,e,0,15,.9,15);for(let e=0;e<4;e++){let t=e*Math.PI/2,n=Math.sin(t),r=Math.cos(t);a(new i(4.35,40),P,[7.67*n,55.45,7.67*r],[0,t,0]),a(new i(3.65,40),F,[7.74*n,55.45,7.74*r],[0,t,0],1.42);for(let e=0;e<12;e++){let t=e*T/12;o(P,[7.92*n+2.77*r*Math.cos(t),55.45+2.77*Math.sin(t),7.92*r-2.77*n*Math.cos(t)],[7.92*n+3.5*r*Math.cos(t),55.45+3.5*Math.sin(t),7.92*r-3.5*n*Math.cos(t)],.13)}for(let e of[2.43,.5])o(P,[8*n,55.45,8*r],[8*n+2.8*r*Math.cos(e),55.45+2.8*Math.sin(e),8*r-2.8*n*Math.cos(e)],.2)}for(let e of[-1,1])for(let t of[-1,1]){for(let r=0;r<7;r++)n(M,e*6.6,6+r*6.8,t*6.7,1.82,.48,1.82);r(M,e*6.95,55.5,t*6.95,.51,16),r(M,e*3.76,75,t*3.76,.42,6.2)}r(k,0,68.5,0,11,9,6,4),n(A,0,75,0,8.9,5,8.9);for(let e of[73,76,78])n(M,0,e,0,9.9,.54,9.9);return r(k,0,83.5,0,7.8,11,1.38,4),r(A,0,92.5,0,1.78,7,0,6,.6),s()}function z(e,t){let{box:n,cyl:r,bake:i,finish:a}=L(e,[169,0,1003],-.16,t,`Victoria Tower`);n(A,0,43,0,21.5,86,21.5);for(let e of[-1,1]){for(let t=-7;t<=7;t+=3.5)n(P,t,45,e*10.86,1.7,71,.28),n(P,e*10.86,45,t,.28,71,1.7);for(let t of[-1,1])r(M,e*10.3,46,t*10.3,1.72,92,1.39,8),r(A,e*10.3,95,t*10.3,1.96,7,0,8)}for(let e=0;e<11;e++)n(M,0,6+e*7.7,0,22.9,1.6,22.9);for(let e=-9;e<=9;e+=3)for(let t of[-1,1])r(A,e,88,t*10.7,1.22,7,0,4),r(A,t*10.7,88,e,1.22,7,0,4);return r(k,0,92,0,13,12,1,4),r(F,0,109,0,.21,22,.19,6,.66),i(new b(.8,10,6),F,[0,120,0],void 0,1),a()}function B(e,t){let{box:n,cyl:r,bake:i,finish:a}=L(e,[-36,0,-187],.041,t,`National Gallery`);n(D,0,10,-4,111,20,24),n(O,0,16,-20,40,8,28),r(j,0,23,-2,11,7);for(let e=0;e<24;e++){let t=e*T/24;r(M,10.93*Math.cos(t),23.45,-2+10.93*Math.sin(t),.39,7)}for(let e=0;e<6;e++)n(e%2?M:D,0,1.42+e*3.69,-4,113,.41,25);for(let e of[-1,1])for(let t=0;t<9;t++)r(M,e*(16+t*3.9),11.4,8.72,.48,12.6),n(M,e*(18+t*3.75),15.4,8.44,2.9,.56,1.3);i(new b(10.6,24,12,0,T,0,Math.PI/2),j,[0,26.55,-2]),r(M,0,38,-2,1.9,4,1.2),r(j,0,41,-2,1.9,2,0);for(let e=0;e<5;e++)n(O,0,1.2*e,19-e*2,31-e,1.2,8);for(let e=-3;e<=3;e++)r(M,e*3.8,11,12,1.1,12,.81,11);n(M,0,17.8,11,29,2.5,8);let o=new v;o.moveTo(-15,0),o.lineTo(15,0),o.lineTo(0,4.4),o.closePath(),i(new c(o,{depth:7,bevelEnabled:!1}),D,[0,19,8]);for(let e of[-1,1]){for(let t=0;t<9;t++)n(t%2?P:F,e*(18+t*3.75),12,8.15,1.9,6,.3,0,t%2?0:.44);r(j,e*43,21.6,-3,8,4),i(new b(7.2,20,9,0,T,0,Math.PI/2),j,[e*43,23.5,-3])}return a()}function V(e,t){let{box:n,cyl:r,bake:i,finish:a}=L(e,[710,0,-410],-.31,t,`Somerset House`);for(let e of[-1,1]){n(D,e*46,10,0,17,20,114),n(k,e*46,21.5,0,16.5,3,112),n(D,0,10,e*49,112,20,19),n(k,0,21.6,e*49,112,3.2,17),n(M,0,12,e*52,24,24,16);for(let t=-9;t<=9;t++)for(let r=0;r<3;r++)n(t%3==0?F:P,t*5,5+r*5,e*58.6,2,3,.45,0,t%3==0?.42:0)}return r(D,0,24,-48,8,5),i(new b(8,22,10,0,T,0,Math.PI/2),k,[0,26,-48]),a()}function H(e,t){let{box:n,finish:r}=L(e,[764,0,174],-.6,t,`Royal Festival Hall`);n(O,0,10,0,77,20,70),n(N,0,18,-32,77,15,12),n(M,0,26,0,80,1.4,78),n(M,0,16,-35,80,1.2,13);for(let e=-17;e<=17;e++)n(e%3==0?F:M,e*2.15,17,-38.1,.41,14,.48,0,e%3==0?.65:0);n(A,0,31,-1,53,10,43),n(D,0,36,-1,55,1.2,44);for(let e=-16;e<=16;e++)n(M,e*1.6,31,-22.65,.25,10,.36);for(let e of[-1,1]){for(let t=-11;t<=11;t++)n(P,e*26.62,31,t*1.81,.34,9,.26);for(let t=-9;t<=9;t++)n(N,e*38.61,15,t*2.92,.31,12,2.48);for(let e=0;e<5;e++)n(D,0,.6+e*.79,-44+e*1.3,57-e,1.2,2);for(let t=-14;t<=14;t++)n(t%4?P:F,t*2.49,5,e*35.1,2.24,6,.49,0,t%4?0:.92);for(let t=0;t<4;t++)n(k,e*38.7,12+t*3.27,-2,.49,.32,55)}for(let e=-9;e<=9;e++)n(M,e*3.85,21,-38.7,.39,9,.52);return n(F,0,25.41,-39.1,79,.15,.19,0,.94),r()}function U(e,t){let{box:n,cyl:i,bake:a,line:s,finish:c}=L(e,[563,0,449],Math.PI*.46,t,`London Eye`);for(let e of[-1.48,1.48])a(new x(60,.54,6,96),I,[0,75,e],void 0,1.33);for(let e=0;e<96;e++){let t=e*T/96,n=(e+1)*T/96,i=[60*Math.cos(t),75+60*Math.sin(t),1.48];if(s(M,i,[60*Math.cos(n),75+60*Math.sin(n),-1.48],.23),e%3==0){for(let e of[-1,1])s(I,i,[0,75,e*4],.115,.48);a(new r(1.72,2.16,3,8),F,[62*Math.cos(t),75+62*Math.sin(t),0],[Math.PI/2,0,0],.72)}}for(let e of[-1,1])s(M,[0,75,5],[e*32,1,23],1.8);return a(new o(3.6,3.6,13,12),k,[0,75,1],[Math.PI/2,0,0]),n(P,0,2,23,83,4,12),c()}function W(e,t){return[H,U,R,B,V,z].map(n=>n(e,t))}function G(e,t){let{line:n,box:r,finish:i}=L(e,[0,0,0],0,t,`Thames crossings`);for(let[e,t,i,a,o,s,c]of[[286,707,545,770,25,7,5999485],[369,151,611,309,27,5,k],[674,-257,849,-2,22,5,D],[1624,-384,1683,-127,24,5,A]]){let l=Math.hypot(i-e,a-t),u=-Math.atan2(a-t,i-e),d=(n,r,o)=>[e+(i-e)*n-(a-t)*o/l,r,t+(a-t)*n+(i-e)*o/l];r(P,...d(.5,8.6,0),l,1.66,o,u);for(let e=1;e<s;e++)r(D,...d(e/s,2.85,0),4,7,o+3,u);for(let t of[-1,1]){let r=t*o*.5;for(let t=0;t<s;t++){let i=e=>d((t+e)/s,1.25+6.25*Math.sin(Math.PI*e),r);for(let e=0;e<8;e++)n(c,i(e/8),i((e+1)/8),1.08);if(e===369){let e=d((t+.5)/s,26,r);for(let i=0;i<=6;i++)n(I,e,d((t+i/6)/s,10,r),.13,.43);n(M,d((t+.5)/s,7,r),e,.89)}}n(I,d(0,10,r),d(1,10,r),.29,.65);for(let e=0;e<22;e++)n(D,d(e/22,9,r),d(e/22,14,r),.19),n(F,d(e/22,14,r),d(e/22,15,r),.56,1.4)}}return i()}var{sin:K,cos:q,PI:ee,hypot:J}=Math;p.lerp;function Y(e,t,r){let i=document.createElement(`canvas`);i.width=r?1536:3072,i.height=i.width*.625;let a=i.getContext(`2d`,{alpha:!1}),o=i.width/3648;a.scale(o,o),a.translate(1130,814),a.fillStyle=`black`,a.fillRect(-1200,-900,3900,2600);let s=[],c=[],l=[],u=(e,t=0)=>{a.moveTo(e[0]-t*.91,e[1]+t*.61);for(let n=2;n<e.length;n+=2)a.lineTo(e[n]-t*.91,e[n+1]+t*.61)};a.fillStyle=`rgb(224,0,0)`;for(let[t,n]of e.buildings){if(n.length<6)continue;let e=n.map((e,t)=>t%2?-e:e),r=t||12;a.beginPath();for(let t=0;t<4;t++)u(e,r*(t+1)/4);a.fill()}a.globalCompositeOperation=`lighter`,a.lineJoin=a.lineCap=`round`;for(let e=0;e<3;e++){a.beginPath();for(let[n,r,i]of t)if(n===e){u(i);for(let t=2;t<i.length;t+=2){let[n,a,o,u]=[i[t-2],i[t-1],i[t],i[t+1]],d=J(o-n,u-a);if(d<8||d>170||!e&&t%4)continue;let f=r?10.5:.8;s.push(n,f,a),c.push(o,f,u),l.push(d,e,.5+.5*K(t*5.23+n*.34))}}for(let[t,n]of[[38,7],[21,9],[12,16],[7,36],[2,129]])a.lineWidth=t*(.64+e*.28),a.strokeStyle=`rgb(0,`+Math.round(n*(.44+.27*e))+`,0)`,a.stroke()}let d=new n(i);return d.flipY=!1,d.anisotropy=4,{texture:d,starts:s,ends:c,ticks:l}}function X(e,n,r,i){let a=new _({uniforms:i,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      attribute vec3 state,goal;
      varying vec4 tint;
      uniform float night,t,activity,pixelRatio,era,chart,low;
      void main(){
        vec3 p=position;
        float light=1.;
        bool car=state.x>0.;
        if(car){
          float f=fract(state.z*3.+t*(4.+6.*state.z)/max(state.x,5.));
          if(state.z>.5)f=1.-f;
          p=mix(p,goal,f);
          vec2 travel=normalize(goal.xz-position.xz);
          p.xz+=vec2(travel.y,-travel.x)*sign(state.z-.5)*(1.+state.y);
          light=(.3+.7*night)*(.35+state.y*.3)*chart;
        }else{
          p.y*=.06+.94*chart;
          p.y+=sin(state.y+t*.55)*1.8;
          p.y+=sin(3.14159*activity)*(-state.x)*200.;
          p.xz+=sin(3.14159*activity)*vec2(cos(state.y),sin(state.y))*42.;
          light=(.1+night*.29+(1.-chart)*.13+sin(3.14159*activity)*.56);
        }
        float edge=max(abs(p.x-650.)/1710.,abs(p.z-180.)/1090.);
        vec4 v=modelViewMatrix*vec4(p,1.);
        float falloff=(1.-smoothstep(.63,1.01,edge))*(1.-smoothstep(2600.,5200.,-v.z));
        vec3 warm=vec3(1.,.59,.23),cool=vec3(.22,.82,1.);
        tint=vec4(car?mix(warm,cool,step(.5,state.z)):mix(vec3(.44,.53,1.),vec3(1.,.69,.28),state.z),light*falloff);
        gl_PointSize=clamp(pixelRatio*(car?12.:7.5)*1200./max(440.,-v.z),1.,32.);
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:`
      varying vec4 tint;
      void main(){
        float r=distance(gl_PointCoord,vec2(.5));
        gl_FragColor=vec4(tint.rgb,tint.a*(1.12*exp(-r*10.)+.46*(1.-smoothstep(.04,.145,r))));
      }`}),o=new t;for(let[t,i]of[[`position`,e],[`state`,n],[`goal`,r]])o.setAttribute(t,new l(i,3));return new h(o,a)}function Z(e){return new _({side:2,uniforms:e,vertexShader:`
      varying vec3 point;
      varying vec2 style;
      uniform float chart,t;
      void main(){
        point=position;
        style=uv;
        float height=smoothstep(uv.y*.16,.84+uv.y*.16,chart);
        if (style.x==1.)point.y*=.055+.945*height;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(point,1.);
      }`,fragmentShader:`
      varying vec3 point; varying vec2 style;
      uniform vec3 selected;
      uniform float t,chart,night,activity,era;
      uniform sampler2D streetmap;
      float hash(vec2 p){
        vec3 p3 = fract(p.xyx * .1031);
        p3 += dot(p3,p3.yzx + 33.33);
        return fract((p3.x + p3.y)*p3.z);
      }
      void main(){
        vec2 p=point.xz;
        vec3 n=normalize(cross(dFdx(point),dFdy(point)));
        float d=distance(p,selected.xz);
        float dist=distance(cameraPosition,point);
        float film=hash(floor(gl_FragCoord.xy))-.5;
        vec2 uv=(p+vec2(1130.,814.))/vec2(3648.,2280.);
        vec2 atlas=texture2D(streetmap,uv).rg;
        float shadow=atlas.x;
        float sun=max(0.,dot(n,normalize(vec3(.71,.53,-.35))));
        vec3 direct=vec3(.72,.54,.38);
        vec3 blue=vec3(.055,.102,.182);
        vec3 color=mix(vec3(.055,.079,.123),vec3(.009,.014,.036),night);
        if(style.x>1.5) {
          color=mix(vec3(.063,.17,.142),vec3(.004,.035,.046),night)*(.6+.5*hash(floor(p*.45)));
        }else if(style.x>.5){
          float shade=style.y;
          float height=smoothstep(8.,103.,point.y);
          if(abs(n.y)>.65){
            vec3 day=mix(vec3(.119,.155,.217),vec3(.68,.687,.702),shade);
            vec3 dusk=mix(vec3(.006,.016,.041),vec3(.037,.095,.141),shade);
            color=mix(day,dusk,night);
            color*=.8+.2*hash(floor(p*.15));
            color+=vec3(.1,.138,.157)*height;
            vec2 pt=fract(p*.175+shade);
            color*=1.-.37*step(.81,hash(floor(p*.175+shade)))*step(max(abs(pt.x-.5),abs(pt.y-.5)),.33);
          } else {
            float orientation=.5+.5*dot(n.xz,vec2(.56,-.82));
            vec2 cell=vec2(dot(p,vec2(-n.z,n.x))/(2.3+shade),point.y/(3.25+.38*shade));
            vec2 aperture=abs(fract(cell)-.5);
            float pane=(1.-smoothstep(.23,.34,aperture.x))*(1.-smoothstep(.21,.29,aperture.y));
            float win=hash(floor(cell)+shade*571.);
            vec3 warm=vec3(1.,.54,.21);
            vec3 cool=vec3(.2,.64,1.);
            float facade=.62+.39*shade;
            vec3 day=blue+direct*sun*.76;
            vec3 dusk=vec3(.002,.006,.021)+blue*orientation*.21;
            color=mix(day,dusk,night)*facade;
            color=mix(color,blue*(.17+height*.92),pane*.77);
            color+=vec3(.064,.096,.172)*height*pow(orientation,2.);
            color+=pane*smoothstep(.6,.72,win)*mix(warm,cool,step(.69,shade))*(.6+.45*win)*night;
            color*=.51+.49*smoothstep(0.,7.,point.y);
            shadow*=1.-height;
          }
        }else{
          vec2 index=abs(fract(p*.01-.5)-.5)/fwidth(p*.01);
          float wire=1.-min(1.,min(index.x,index.y));
          color+=wire*vec3(.012,.021,.027)*(.5+.5*(1.-chart));
          color+=mix(vec3(.17,.165,.17),vec3(.35,.155,.043),night)*atlas.g*.71;
          color+=night*step(.69,atlas.g)*vec3(.27,.16,.12)*hash(floor(p*.28));
        }
        color*=1.-shadow*mix(.64,.27,night);
        color+=mix(vec3(.018,.044,.093),vec3(.006,.009,.026),night)*smoothstep(180.,2900.,dist);
        float ring=abs(d-activity*390.);
        color+=vec3(.27,.57,.82)*exp(-ring*.078)*(1.-activity);
        color+=vec3(.034,.124,.14)*exp(-d*.009)+vec3(.42,.141,.036)*exp(-d*.022)*(.12+.88*step(.5,style.x)*step(style.x,1.5));
        color=mix(dot(color,vec3(.22,.56,.22))*vec3(.31,.41,.5),color,chart);
        vec2 edge=abs(p-vec2(650.,180.))/vec2(1710.,1090.);
        float fog=max(edge.x,edge.y);
        color=mix(color,vec3(.003,.008,.019),smoothstep(.61,1.02,fog));
        color+=film*min(color*.1,vec3(.008));
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`})}function Q(e){return new _({side:2,uniforms:e,vertexShader:`
      varying vec3 point;
      void main(){
        point=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 point;
      uniform float t,chart,night;
      uniform sampler2D reflection;
      uniform vec2 pixels;
      float hash(vec2 p){return fract(sin(dot(p,vec2(27.71,43.49)))*913.22);}
      void main(){
        vec2 uv=gl_FragCoord.xy/pixels;
        vec2 p=point.xz;
        float noise=hash(floor(p*vec2(.173,.86)+vec2(.031,t*.45)));
        float wave=sin(p.y*.49+2.*sin(.09*p.x+.38*t)+.84*t)+sin(p.y*1.7+p.x*.14+.61*t);
        float intensity=.065+.086*noise+wave*.024;
        vec3 deep=mix(vec3(.014,.127,.159),vec3(.004,.024,.056),night);
        vec3 base=deep*(.7+intensity)+vec3(.007,.06,.092)*smoothstep(.8,1.,noise);
        float f=pow(1.-abs(normalize(cameraPosition-point).y),1.2);
        vec2 flow=vec2(noise-.5,wave)*.0035;
        vec3 reflectionColor=texture2D(reflection,uv+flow).rgb;
        reflectionColor+=texture2D(reflection,uv+2.4*flow).rgb*.38;
        base+=reflectionColor*(.32+f*.52)*(.83+.26*noise);
        base+=vec3(.19,.49,.61)*step(1.02,noise+.051*wave)*(.085+f*.63);
        base=mix(vec3(.002,.005,.015),base,1.-smoothstep(.76,1.08,max(abs(p.x-650.)/1710.,abs(p.y-180.)/1090.)));
        gl_FragColor=vec4(base,1.);
        #include <colorspace_fragment>
      }`})}function $(e,n,r,i,a,o,s){let c=new u;n.add(c);let p=w(c,.25,o),h=Y(r,i,o),g=[],_=[],v={position:[],styles:[],faces:[]},b=h.starts,x=h.ticks,C=h.ends,T={...p.uniforms,t:{value:0},night:{value:s.night},selected:{value:a},pixelRatio:{value:e.getPixelRatio()},chart:{value:1},streetmap:{value:h.texture},activity:{value:1}};function E(e,t,n,r=0){let i=[];for(let t=0;t<e.length;t+=2){let n=new S(e[t],-e[t+1]);i.length&&i.at(-1).equals(n)||i.push(n)}if(i.length<3)return;let a=y.triangulateShape(i,[]),{position:s,styles:c,faces:l}=v,u=r*.61803399%1,d=s.length/3;for(let e of i)s.push(e.x,t,e.y),c.push(n,u);for(let[e,t,n]of a)l.push(e+d,t+d,n+d);if(n===1){let e=d+i.length;for(let e of i)s.push(e.x,0,e.y),c.push(n,u);for(let n=0;n<i.length;n++){let a=i[n],s=(n+1)%i.length,c=i[s];l.push(d+n,e+n,e+s,d+n,e+s,d+s),g.push(a.x,t+.14,a.y,c.x,t+.14,c.y),n%(o?7:3)==0&&(b.push(a.x,t+.8,a.y),C.push(0,0,0),x.push(-.11-u,n*6.8+r*.42,(u+n*.2)%1))}}}function D(e,n){let r=new t;r.setIndex(v.faces),r.setAttribute(`position`,new l(v.position,3)),r.setAttribute(`uv`,new l(v.styles,2)),v.faces=[],v.position=[],v.styles=[];let i=new m(r,e);return n.add(i),i}E([-16e3,-16e3,-16e3,16e3,16e3,16e3,16e3,-16e3],-.9,0),r.parks.forEach(e=>E(e,.01,2));let O=D(Z(T),n);r.buildings.forEach(([e,t],n)=>{t.length<6||e===137&&t[0]===576||e===96&&[218,179].includes(t[0])||e===19&&t[0]===711||E(t,e||12,1,n)}),D(Z(T),c);for(let e of[...r.water,...r.thames])E(e,.25,3);let k=D(Q(T),n),A=(e,n,r,i)=>{let a=new t;a.setAttribute(`position`,new l(e,3));let o=new f(a,new d({color:n,transparent:!0,opacity:r,depthWrite:!1}));return i.add(o),o};for(let e of r.thames)for(let t=2;t<e.length;t+=2)J(e[t-2]-e[t],e[t-1]-e[t+1])<118&&_.push(e[t-2],.48,-e[t-1],e[t],.48,-e[t+1]);A(_,8834273,.37,c);let j=A(g,9887743,.32,c),M=W(c,T.night),N=G(c,T.night),P=X(b,x,C,T);return c.add(P),{draw(t,r,i,a){T.t.value=r,T.night.value=s.night,T.chart.value=s.chart,T.activity.value=s.activity,j.scale.y=.055+.945*s.chart,j.material.opacity=(.05+.11*s.night)*s.chart,N.visible=s.chart>.25,N.scale.y=s.chart,M.forEach((e,t)=>{e.scale.y=Math.max(1e-4,s.levels[t]),e.visible=s.levels[t]>.001}),p.render(e,n,t,[O,k,j],i,a,o?4:9),e.render(n,t)},dispose(){p.dispose(),h.texture.dispose()}}}export{$ as makeDistrict};