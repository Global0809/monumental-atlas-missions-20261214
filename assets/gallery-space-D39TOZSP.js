import{BufferGeometry as e,Color as t,Float32BufferAttribute as n,MathUtils as r,Mesh as i,PerspectiveCamera as a,PlaneGeometry as o,Points as s,Scene as c,ShaderMaterial as l,Vector2 as u,WebGLRenderer as d}from"./three.module-CeVBJVoU.js";var f=Math.PI*2,p=r.clamp,m=r.lerp;function h(e){return()=>((e=Math.imul(e,1664525)+1013904223)>>>0)/4294967296}function g(e){let t=17489;for(let n of e)t=t*31+n.codePointAt(0)>>>0;return t}function _(e){let t=new Set,n=new Set,r=new Set;e.traverse(e=>{e.geometry&&t.add(e.geometry),e.isInstancedMesh&&e.dispose();for(let t of Array.isArray(e.material)?e.material:[e.material])t&&(t.map&&r.add(t.map),n.add(t))});for(let e of[...t,...n,...r])e.dispose();e.removeFromParent()}function v(e,{reduced:t,onFallback:n,frame:r,resize:i,quality:o}){let s=document.createElement(`canvas`);s.setAttribute(`aria-hidden`,`true`);let l=s.getContext(`webgl2`,{alpha:!1,antialias:!0,powerPreference:`high-performance`});if(!l)return null;let u=new d({canvas:s,context:l,antialias:!0,alpha:!1}),f=new c,p=new a(39,1,.05,200);e.prepend(s);let m=0,h=0,g=!1,v=0,y=!0,b=1,x=new AbortController,S=x.signal,C=matchMedia(`(prefers-reduced-motion: reduce)`),w=()=>o===`performance`||innerWidth<500?1.35:1.85,T={scene:f,renderer:u,camera:p,canvas:s,signal:S,get still(){return t||C.matches},width:0,height:0,request:D},E=e=>{if(v=0,g||!y||document.hidden||!T.width||!T.height)return;let t=Math.min(.06,Math.max(0,(e-(m||e))*.001));m=e,T.still||(h+=t),r(T,h,t),u.render(f,p),T.still||D()};function D(){!v&&!g&&!document.hidden&&y&&(v=requestAnimationFrame(E))}function O(){let t=e.clientWidth,n=e.clientHeight;if(g||!t||!n)return;let r=o===`performance`?79e4:21e5;b=Math.min(Math.max(1,devicePixelRatio),w(),Math.sqrt(r/(t*n))),u.setPixelRatio(b),u.setSize(t,n,!1),T.width=t,T.height=n,p.aspect=t/n,p.updateProjectionMatrix(),i?.(T),D()}let k=new ResizeObserver(O),A=new IntersectionObserver(([e])=>{y=e.isIntersecting,y&&D()});k.observe(e),A.observe(e),document.addEventListener(`visibilitychange`,D,{signal:S}),C.addEventListener(`change`,D,{signal:S}),s.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),n?.()},{signal:S});function j(){g||(g=!0,cancelAnimationFrame(v),x.abort(),k.disconnect(),A.disconnect(),_(f),u.dispose(),u.forceContextLoss(),s.remove())}return O(),Object.assign(T,{dispose:j})}function y(r,{count:a=18500,mirror:c=!1}={}){let d=new e,p=[],m=[],g=[],_=h(53923),v=new t,y=c?[8241904,11377914,13302742,16760469]:[16627095,15568588,10322431,8837870,7396549];for(let e=0;e<a;e++){let n=_()*f,r=_()*f,i=_(),o=_(),s=e<a*.68?.025+o*o*.99:1.8+_()*5,l=(c?9.2:6.75)+s*Math.sin(r),u=l*Math.cos(n)+s*2*(i-.5),d=l*.48*Math.sin(n)-2,h=(c?.56:1.58)*Math.sin(n*2+.4)+s*(_()+_()-1)+u*(c?.18:.24);p.push(u,h,d);let b=(.5+.43*Math.sin(n*2.6)+_()*.12)*(y.length-1);v.setHex(y[Math.floor(b)]).lerp(new t(y[Math.ceil(b)]),b%1);let x=c?.4:1;m.push(v.r*x,v.g*x,v.b*x),g.push(_(),o,i)}for(let[e,t]of[[`position`,p],[`hue`,m],[`fin`,g]])d.setAttribute(e,new n(t,3));let b={clock:{value:0},flow:{value:new u},pointer:{value:new u(-10,-10)},size:{value:1},intensity:{value:c?.55:1}},x=new s(d,new l({uniforms:b,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      attribute vec3 hue,fin;
      uniform float clock,size;uniform vec2 pointer,flow;
      varying vec3 c; varying float strength;
      void main(){
        vec3 p=position;
        float wave=sin(clock*.45+p.x*.4+fin.x*.21);
        p.y+=.22*wave+.26*fin.y*cos(clock*.72+p.z);
        p.x+=fin.y*.2*sin(clock*.29+p.y*.51);
        vec4 v=modelViewMatrix*vec4(p,1.);
        vec4 proj=projectionMatrix*v;
        vec2 diff=proj.xy/proj.w-pointer;
        float pull=exp(-dot(diff,diff)*4.);
        proj.xy+=proj.w*pull*(flow*.18+diff*.27);
        gl_Position=proj;
        float bokeh=.65+pow(fin.x,6.)*5.;
        gl_PointSize=clamp(bokeh*size*9./max(1.,-v.z),.95,14.);
        c=hue;strength=(.13+.28*fin.z+.23*fin.x)*(1.-smoothstep(10.,19.,-v.z));
      }`,fragmentShader:`
      uniform float intensity;
      varying vec3 c;varying float strength;
      void main(){
        float r=2.*distance(gl_PointCoord,vec2(.5));
        float edge=1.-smoothstep(.82,1.,r);
        float light=.7*edge+.24*exp(-19.*r)+.25*exp(-50.*abs(r-.77));
        gl_FragColor=vec4(c,light*strength*intensity);
        #include <colorspace_fragment>
      }`}));r.add(x);let S=new i(new o(2,2),new l({uniforms:b,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,.999,1.);}`,fragmentShader:`
      varying vec2 st;uniform float clock,intensity;
      float noise(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
      void main(){
        vec2 q=st-.5;
        float h=length(q);
        float air=.5+.5*cos(clock*.23);
        vec3 c=vec3(.019,.034,.055);
        c+=vec3(.045,.23,.26)*.78*exp(-3.6*length(q-vec2(.42,.48)));
        c+=vec3(.195,.085,.27)*.95*exp(-4.7*length(q+vec2(.42,.46)));
        c+=vec3(.13,.17,.26)*(.57+air*.06)*exp(-3.6*abs(q.y-q.x*.43+.16));
        c*=1.02-.44*h;
        c+=(noise(gl_FragCoord.xy)-.5)*.026;
        gl_FragColor=vec4(c,1.);
      }`}));return S.frustumCulled=!1,S.renderOrder=-20,r.add(S),{dust:x,uniforms:b}}export{m as a,g as i,p as n,h as o,y as r,v as s,f as t};