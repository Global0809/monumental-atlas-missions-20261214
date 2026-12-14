import{BoxGeometry as e,BufferGeometry as t,Camera as n,CatmullRomCurve3 as r,Color as i,CylinderGeometry as a,Float32BufferAttribute as o,Group as s,InstancedMesh as c,MathUtils as l,Mesh as u,MeshBasicMaterial as d,Object3D as f,PerspectiveCamera as p,PlaneGeometry as m,Points as h,Scene as g,ShaderMaterial as _,TubeGeometry as v,Vector2 as y,Vector3 as b,WebGLRenderTarget as x,WebGLRenderer as S}from"./three.module-CeVBJVoU.js";import{p as C}from"./index-gcXoRURD.js";import{t as w}from"./terrestrial-reflection-CcsL5jZQ.js";import{t as T}from"./forest-figure-DidZeK3r.js";var E=l.lerp,{PI:D,cos:O,sin:k,max:A,min:j,abs:M,sqrt:N}=Math,P=2*D,F=(e,t,n)=>new b(e,t,n);function I(e){let t=e>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}var L={amazon:[`#012023`,`#0c544b`,`#a4d858`,`#019a7d`,`#d1f7a9`,`#f8cb75`,1.04,12],congo:[`#140f25`,`#443657`,`#c9af55`,`#939c4d`,`#ffccc0`,`#ffa96c`,1.18,10],mist:[`#071121`,`#42506c`,`#ce9fff`,`#5091aa`,`#caf4ff`,`#8bd4ff`,.78,15],borneo:[`#001933`,`#164b65`,`#61e5de`,`#006d82`,`#b3fbef`,`#7bf5ea`,.94,13],temperate:[`#141522`,`#25444d`,`#b38a51`,`#407869`,`#eddbbf`,`#ff955f`,.64,19],coastal:[`#07172c`,`#414b56`,`#ffae93`,`#668878`,`#ffe0a3`,`#ffc764`,.77,8]};function R(e,t){let[n,r,a,o,s,c,u,d]=L[e]||L.amazon,f=I(t),p=e=>new i(e).offsetHSL((f()-.5)*.048,0,0),m=p(r),h=e===`coastal`?1.72:e===`mist`?.94:e===`temperate`?1.17:1.34,g=f()*2,_=e=>.74*k(e*.21+g)-.31*k(e*.31-.1*g),v=e=>_(e)+1.04+.85*k(e*.26+g);return{deep:p(n),sky:m,light:p(a),leaf:p(o),sun:p(s),pollen:p(c),girth:u,height:d,id:e,seed:t,wave:g,path:_,water:v,level:(e,t)=>{let n=e-v(t),r=M(n),i=h*(n<0?1:1.6)+.21*k(t*.82),a=l.smoothstep(r,i-.54,i+.87),o=.22*k(e*1.4+t*.19)+.17*O(t*.92-e*.28)+.031*k(e*7.8+t*2.4),s=(.33+.37*k(t*.33+g))*l.smoothstep(r,3,9);return j(-.46+.74*a+(o+s)*a,.12+l.smoothstep(M(_(t)-e),.81,1.88)*1.74)}}}function z(){let e=[],n=[],r=[],i=[],a=0;return{pos(t,i,o,s,c,l,u=0,d=0,f=0){return e.push(t,i,o),n.push(s,c,l),r.push(u,d,f),a++},pair(e,t,n,r){i.push(e,t,n,t,r,n)},build(){let a=new t;for(let[t,i]of[[`position`,e],[`normal`,n],[`mark`,r]])a.setAttribute(t,new o(i,3));return i.length&&a.setIndex(i),a}}}function B(e,t,n,r,i){let a=F(0,0,0),o=F(0,0,0),s=F(0,0,0),c=0,l=0,u=0;for(let d=0;d<t.length;d++){o.copy(t[j(t.length-1,d+1)]).sub(t[A(0,d-1)]).normalize(),d===0&&a.set(.32,.06,.95),s.crossVectors(a,o).normalize(),a.crossVectors(o,s).normalize();let f=t[d];d>0&&(u+=f.distanceTo(t[d-1]));for(let t=0;t<r;t++){let o=P*t/r,p=a.x*O(o)+s.x*k(o),m=a.y*O(o)+s.y*k(o),h=a.z*O(o)+s.z*k(o),g=n[d]*(1+.068*k(5*o+u*.6)+.046*O(o*3)),_=e.pos(f.x+p*g,f.y+m*g,f.z+h*g,p,m,h,o,u,i);if(t||(l=_),d>0){let n=(t+1)%r;e.pair(c+t,c+n,l+t,l+n)}}c=l}}function V(e,t,n,r,i,a,o,s=5){let c=0,l=O(n),u=k(n);for(let n=0;n<=s;n++){let d=n/s,f=i*(.02+k(d*D)**.82),p=d*r,m=t.y+r*(k(d*D)*.28+a*d),h=0;for(let r=-1;r<=1;r++){let i=t.x+l*p-r*f*u,a=t.z+u*p+r*f*l,s=e.pos(i,m-M(r)*f*.26,a,-u*r-.3*l,.7,u*.25+l*r,o,d,r);r===-1&&(h=s),n&&r>-1&&e.pair(c+r,c+r+1,s-1,s)}c=h}}var H=`
  varying vec3 wp,wn,f;
  attribute vec3 mark;
  uniform float time,wind;
  void main(){
    wp=position;wn=normal;f=mark;
    #ifdef LEAF
      wp+=vec3(.095*sin(time*.76+position.z*.42),.06*cos(.62*time+position.x*2.5),.04*sin(time+position.y))*f.y*wind;
    #endif
    gl_Position=projectionMatrix*modelViewMatrix*vec4(wp,1.);
  }`,U=`
  varying vec3 wp,wn,f;
  uniform vec3 sky,deep,lightTint,leaf,sun;
  uniform float time,wind,haze,seed;
  float hash(vec2 p){
    vec3 v=fract(p.xyx*.1031);
    v+=dot(v,v.yzx+33.33);
    return fract((v.x+v.y)*v.z);
  }
  float noise(vec2 p){
    vec2 a=floor(p),b=fract(p);b=b*b*(3.-2.*b);
    return mix(mix(hash(a),hash(a+vec2(1.,0.)),b.x),mix(hash(a+vec2(0.,1.)),hash(a+1.),b.x),b.y);
  }
  void main(){
    vec3 N=normalize(wn),V=normalize(cameraPosition-wp);
    float dist=distance(wp,cameraPosition);
    vec3 L=normalize(vec3(.38,.72,-.54));
    float facing=max(dot(N,L),0.);
    float rim=pow(1.-abs(dot(V,N)),3.3);
    vec2 shadeUV=wp.xz-vec2(.46,-.7)*wp.y+seed*8.;
    float cut=noise(shadeUV*.53+time*.018)*.6+.23*noise(shadeUV*2.3)+.17*noise(shadeUV*6.3);
    float spot=smoothstep(.49,.8,cut);
    vec3 c;
    #ifdef LEAF
      float vein=pow(1.-abs(f.z),14.);
      float lateral=.78+.22*cos((f.y-abs(f.z)*.17)*69.);
      float back=.12+.69*abs(dot(L,N));
      c=mix(leaf,lightTint,f.x*.64)*(.11+.62*spot)*back*(.52+.48*f.y)*lateral;
      c+=lightTint*(.052*vein+.17*rim+pow(abs(f.z),8.)*.026);
      c+=vec3(.024,.028,.053)*rim;
    #elif defined(BARK)
      float fibre=noise(vec2(f.x*13.+noise(wp.yz*.49)*2.5,f.y*.68));
      float furrow=noise(vec2(f.x*42.,f.y*1.77));
      float moss=smoothstep(.47,.76,noise(wp.xz*2.+wp.y*.52)+.15*f.z);
      c=mix(deep*.32+vec3(.015,.008,.014),leaf*.12,moss);
      c+=vec3(.019,.008,.011)*(fibre+.24*furrow);
      c*=.44+1.1*facing+.74*fibre+.59*spot;
      c+=lightTint*(.097*rim+.45*facing*spot)*(.43+.57*furrow);
      c+=sky*rim*.74;
      c*=.38+.62*smoothstep(.06,1.1,wp.y);
    #else
      float earth=noise(wp.xz*2.3)*.74+noise(wp.xz*18.)*.26;
      c=mix(deep*.21,leaf*.16,earth)*(.56+.65*facing);
      c+=lightTint*(spot*.19+rim*.045)*earth;
      c*=.42+.58*smoothstep(-.12,.51,wp.y);
    #endif
    c+=lightTint*.026*smoothstep(.03,1.,wp.y);
    float fog=1.-exp(-max(0.,dist-3.)*haze*.026);
    vec3 atmosphere=sky*(.8+1.36*smoothstep(1.,14.,wp.y))+sun*pow(max(0.,dot(-V,L)),9.)*.29;
    c=mix(c,atmosphere,fog);
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
  }`;function W(e,t,n,r){let i=new _({uniforms:r,defines:n,side:2,vertexShader:H,fragmentShader:U}),a=new u(t,i);e.add(a)}function G(e,n,r,i){let{id:a,seed:s,level:c,path:l,water:u,girth:d,height:f,wave:p}=n,g=I(s),v=z(),y=z(),b=[],x=[],S=i?41:73,C=a===`temperate`,w=a===`coastal`,T=a===`borneo`,j=new m(58,69,144,186).rotateX(-D/2),L=j.attributes.position;for(let e=0;e<L.count;e++){let t=L.getX(e),n=L.getZ(e)-15;L.setXYZ(e,t,c(t,n),n)}j.computeVertexNormals(),j.setAttribute(`mark`,new o(new Float32Array(L.count*3),3)),W(e,j,{},r);function R(e,t,n,r,i,a,o,s=g()){for(let c=0;c<o;c++){let o=g()*P,c=g()*2-1,l=(.45+.55*g())*N(1-c*c)*(.78+.14*O(o*3)+.12*k(c*6+o*5)),u=e+O(o)*r*l,d=n+k(o)*r*l,f=t+c*i;b.push(u,f,d),x.push(a*(.45+g()*.92),s*.6+g()*.4,g())}}for(let e=0;e<S;e++){let t=e%2==0?1:-1,n=e<31?7.1-e*1.48:-42+g()*53,r=e<31?2.75+g()*1.63:5.2+g()*14.34,o=l(n)+t*r+(t===1?.75:0),s=c(o,n)-.23,u=(.51+.72*g())*f,p=(g()-.4)*1.8,m=(g()-.5)*1.5,h=g()-.5,_=(.14+g()**1.3*.66)*d,b=e<31?10:6,x=g(),S=[],T=[],j=g()*D,N=e=>F(o+p*e+.39*k(e*5.7+j)*e+h*1.7*k(e*3.5),s+u*e,n+m*e+.57*k(e*5.72)*e);for(let e of[0,.075,.25,.43,.68,.84,1])S.push(N(e)),T.push(_*(1.01-.78*e+(e===0?.71:0)));if(B(v,S,T,b,x),e<31)for(let e=0;e<(w?10:6);e++){let r=P*e/(w?10:6)+j,i=(.8+g()*1.49)*(a===`congo`?1.77:w?2.13:1),d=o+O(r)*i,f=n+k(r)*i;if((d-l(f))*t<1.12)continue;let p=a===`congo`?3.7:w?2.39:1.55;B(v,[N(p/u),F(E(o,d,.42),s+p*.36,E(n,f,.48)),F(d,c(d,f)-.28,f)],[_*.42,_*(w?.2:.35),.07],6,x)}let I=C?11:7;for(let t=0;t<I;t++){let n=.26+t/I*.67,r=N(n),o=t*2.4+j,s=(1.64+g()*2.34)*(C?1-n*.75:1),c=N(n).add(F(O(o)*s,C?.1:.51+g()*2.64,k(o)*s)),u=r.clone().lerp(c,.55).add(F(g()-.5,(C?-.31:.11)-g()*.43,g()-.5));M(c.x-l(c.z))<1.8&&c.y<4.7&&(c.y+=2.65),M(u.x-l(u.z))<1.71&&(u.y=A(u.y,3.33)),B(v,[r,u,c],[_*.49,.19*_,.018],5,x);let d=C?1.34:w?1.7:2;for(let t=0;t<(e<31?3:1);t++){let t=c.clone().add(F((g()-.5)*.83,g()*.4,(g()-.5)*.63)),n=d*(.39+.58*g());if(R(t.x,t.y,t.z,n,.35*n+.25,1.12,i?26:e<31?82:43),!(e>=31&&i))for(let n=0;n<(e<31?10:5);n++)V(y,t,g()*P,.29+g()*.67,.06+g()*.13,-.24+.4*g(),g(),2)}if(e<31&&g()<(a===`mist`?.75:.27)){let e=c.clone(),t=[e],n=[.04];for(let r=1;r<=5;r++){let i=e.clone().add(F(.29*k(r*.95+o),-r*.92,.35*O(r+o)));if(i.y<.35||M(i.x-l(i.z))<1.38)break;t.push(i),n.push(.037-.004*r),g()>.42&&R(i.x,i.y,i.z,.27,.4,.74,20)}t.length>1&&B(v,t,n,4,.98)}}}for(let e=0;e<(i?460:830);e++){let t=10-g()*42,n=e%2==0?-1:1,r=l(t)+n*(1.2+g()**1.9*8.9),a=c(r,t);if(a<.02)continue;let o=.24+g()**2*.97,s=F(r,a-.04,t),u=g()*P;for(let e=0;e<(i?5:9);e++)V(y,s,u+e*2.4,o*(.49+.6*g()),o*(.04+g()*.1),.24+g()*.69,g(),4);g()>.42&&R(r,a+.34*o,t,.73*o,.43*o,.72,i?12:43)}if(T)for(let e=0;e<12;e++){let t=(e%2==0?1:-1)*(5+g()*6),n=-6-e*2.6,r=3+g()*9.3;B(v,[F(t,-.4,n),F(t+.28,r*.52,n-.4),F(t-.42,r*.88,n),F(t-.74,r,n)],[2.8,2.44,1.67,.047],11,.8),R(t-.45,r,n,2.34,1.24,.91,550)}W(e,v.build(),{BARK:1},r),W(e,y.build(),{LEAF:1},r);let H=new t;H.setAttribute(`position`,new o(b,3)),H.setAttribute(`spore`,new o(x,3));let U=new _({uniforms:r,depthWrite:!1,transparent:!0,blending:1,vertexShader:`
      uniform float time,wind,haze,travel,sizeScale;
      uniform vec2 pointer;
      uniform vec3 sky,leaf,lightTint,sun;
      attribute vec3 spore;
      varying vec4 tint;
      void main(){
        vec3 p=position;
        float phi=time*.47+p.y*.29+spore.z*6.28;
        vec2 wake=p.xz-cameraPosition.xz;
        float dynamic=(1.-smoothstep(.0,4.8,length(wake)))*travel;
        p.xz+=vec2(cos(phi),sin(phi*1.48))*(.048+dynamic*1.2)*wind;
        p.y+=(.096*sin(p.x*1.35+time*.46)+dynamic*spore.z)*wind;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        vec4 clip=projectionMatrix*mv;
        vec2 delta=clip.xy/max(.1,clip.w)-pointer;
        float force=(1.-smoothstep(.02,.4,length(delta)))*wind*(1.-smoothstep(2.,17.,-mv.z));
        mv.xy+=vec2(delta.x-delta.y*.37,delta.y+delta.x*.37)*force*3.6;
        gl_Position=projectionMatrix*mv;
        float faraway=1.-smoothstep(21.,46.,-mv.z);
        float dapple=pow(.5+.5*sin(p.x*1.57+p.z*.87+p.y*.56),2.);
        float spark=step(.98,spore.z);
        vec3 base=mix(leaf,lightTint,spore.y)*(.23+.46*dapple+spore.z*.23);
        vec3 shade=mix(base,sky,1.-exp(-max(0.,-mv.z-4.)*.044*haze));
        shade+=sun*spark*.69;
        tint=vec4(shade,(.39+.59*spore.y)*faraway*smoothstep(.25,2.,-mv.z));
        gl_PointSize=clamp((spore.x*sizeScale*59.)/max(1.,-mv.z),1.,22.);
      }`,fragmentShader:`
      varying vec4 tint;
      void main(){
        float dd=length(gl_PointCoord-.5);
        if(dd>.5)discard;
        float edge=1.-smoothstep(.28,.5,dd);
        gl_FragColor=vec4(tint.rgb*(.86+.28*edge),tint.a*edge);
        #include <colorspace_fragment>
      }`}),G=new h(H,U);G.renderOrder=1,e.add(G)}function ee(e,n,r,i){let a=I(n.seed+12),s=n.path(-17.3),c=i?5200:13900,l=[],u=[],d=8+Math.floor(a()*7),f=a()*.45+.65;for(let e=0;e<c;e++){let t=e%d*2.3999,n=.5+.5*Math.cos(5*t),r=a(),i=t+r*1.62+f,o=(.3+r**2*(2.7+.76*n))*(.86+.26*a()),c=(.34+1.45*a())*r**3,p=s+Math.cos(i)*o+Math.cos(5*t+a()*5)*c,m=-17.3+Math.sin(i)*o+Math.sin(5*t+a()*5)*c,h=.58+r*(4.2+2.5*n)+c*(a()-.45);l.push(p,h,m),u.push(a(),r,a())}let p=new t;p.setAttribute(`position`,new o(l,3)),p.setAttribute(`identity`,new o(u,3));let m=new _({uniforms:r,depthWrite:!1,transparent:!0,blending:2,vertexShader:`
      attribute vec3 identity;
      varying vec4 ink;
      uniform float time,wind,sizeScale,arrival;
      uniform vec3 pollen,leaf,sun,lightTint;
      uniform vec2 pointer;
      void main(){
        float leafMass=identity.y;
        float phi=identity.x*6.283+time*.34;
        float packedMass=smoothstep(.0,.54,arrival+.22-identity.y*.59);
        vec3 rest=vec3(cos(phi)*3.1,.23+sin(phi)*.15,sin(phi)*4.);
        vec3 p=position;
        p.xz+=rest.xz*(1.-packedMass);
        p.y=mix(rest.y,p.y,packedMass);
        p.xz+=vec2(cos(phi+p.y),sin(phi))*leafMass*.12*wind;
        vec4 view=modelViewMatrix*vec4(p,1.);
        vec4 clip=projectionMatrix*view;
        vec2 off=clip.xy/max(.01,clip.w)-pointer;
        float wake=(1.-smoothstep(.0,.34,length(off)))*wind;
        view.xy+=off*wake*(1.+2.1*identity.x);
        gl_Position=projectionMatrix*view;
        float pointLight=.5+.5*pow(.5+.5*sin(3.*phi),4.);
        vec3 c=mix(lightTint,pollen,leafMass*.65+identity.x*.28);
        c=mix(c,sun,.15+.32*identity.z);
        ink=vec4(c,pointLight*(.07+.61*packedMass)*(.38+.62*identity.x));
        gl_PointSize=clamp((2.+identity.z*4.)*sizeScale*8./max(1.,-view.z),.7,15.);
      }`,fragmentShader:`
      varying vec4 ink;
      void main(){
        float radius=distance(gl_PointCoord,vec2(.5));
        gl_FragColor=vec4(ink.rgb,ink.a*(1.-smoothstep(.015,.5,radius)));
      }`}),g=new h(p,m);g.renderOrder=5,e.add(g)}function te(e,t){let r=new x(64,64,{depthBuffer:!0,samples:t?0:2}),i={frame:{value:r.texture},texel:{value:new y(1/640,1/480)}},a=new u(new m(2,2),new _({uniforms:i,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
      varying vec2 st;
      uniform sampler2D frame;
      uniform vec2 texel;
      float hash(vec2 p){vec3 u=fract(p.xyx*.1031);u+=dot(u,u.yzx+33.33);return fract((u.x+u.y)*u.z);}
      void main(){
        vec2 uv=st-.5;
        float v=dot(uv,uv);
        vec3 c=texture2D(frame,st).rgb;
        vec3 halo=vec3(0.);
        for(int i=0;i<10;i++){
          float n=float(i),a=2.399963*n;
          vec2 sampleAt=st+vec2(cos(a),sin(a))*(2.+n*1.18)*texel;
          vec3 hit=texture2D(frame,sampleAt).rgb;
          halo+=max(hit-.25,vec3(0.));
        }
        c+=halo*.095;
        c*=1.13;
        c=c/(.89+c*.19);
        c*=mix(1.,.53,smoothstep(.08,.47,v));
        c=pow(max(c,vec3(.0)),vec3(1.16,1.10,1.07));
        c+=(hash(floor(gl_FragCoord.xy))-.5)*min(vec3(.016),c*.45);
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`}));a.frustumCulled=!1;let o=new n;return{resize(e,t){r.setSize(e,t),i.texel.value.set(1/e,1/t)},draw(t,n){e.setRenderTarget(r),e.render(t,n),e.setRenderTarget(null),e.render(a,o)},dispose(){r.dispose(),a.material.dispose(),a.geometry.dispose()}}}var K=2*Math.PI,q=(e,t,n)=>new b(e,t,n),J={fern:`#70df94`,copper:`#ee9a5c`,glacier:`#87e0f4`,indigo:`#ac9cfa`},Y=e=>{let t=new Set,n=new Set;e.traverse(e=>{e.geometry&&t.add(e.geometry),e.material&&n.add(e.material),e.isInstancedMesh&&e.dispose()});for(let e of t)e.dispose();for(let e of n)e.dispose();e.clear()},X=(e,t,n)=>{let r=new u(t,n);return e.add(r),r};function ne(t,n,i){let o=I(i.seed+311),{path:s}=i,l=new _({uniforms:n,vertexShader:`
      varying vec3 p;varying vec2 st;
      void main(){
        st=uv;
        vec4 pt=vec4(position,1.);
        #ifdef USE_INSTANCING
          pt=instanceMatrix*pt;
        #endif
        p=pt.xyz;
        gl_Position=projectionMatrix*modelViewMatrix*pt;
      }`,fragmentShader:`
      uniform vec3 sun,sky,lightTint,deep;
      uniform float time,haze,seed;
      varying vec3 p;varying vec2 st;
      float hash(vec2 q){
        vec3 a=fract(q.xyx*.1031);
        a+=dot(a,a.yzx+33.33);
        return fract((a.x+a.y)*a.z);
      }
      void main(){
        float dist=length(p-cameraPosition);
        float plank=hash(vec2(19.,floor((p.z+.13)*3.3)));
        float fiber=sin(143.*st.y+2.3*sin(st.x*3.7)+.83*sin(st.x*10.33));
        float darkEdge=smoothstep(.0,.075,min(st.y,1.-st.y));
        vec3 c=mix(vec3(.018,.009,.008),vec3(.063,.033,.021),plank);
        c*=.53+.38*darkEdge+.135*fiber+.24*hash(floor(p.xz*67.));
        float stripe=fract((p.z-1.24)/3.2);
        float pool=exp(-abs(stripe-.5)*5.1)*.27;
        c+=sun*pool*(.46+.47*st.y);
        c+=lightTint*.039;
        c*=.5+.5*smoothstep(.0,.37,p.y);
        c=mix(c,sky,1.-exp(-haze*max(0.,dist-3.)*.041));
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`});function u(e,n,r){let i=new c(e,n,r.length),a=new f;r.forEach(([e,t,n,r,o,s,c],l)=>{a.position.set(e,t,n),a.scale.set(r,o,s),a.rotation.y=c,a.updateMatrix(),i.setMatrixAt(l,a.matrix)}),t.add(i)}let p=[],m=[],h=[],g=[];for(let e=0;e<143;e++){let t=10-e*.32,n=s(t),r=Math.atan2(s(t+.1)-s(t-.1),.2);if(p.push([n,.32,t,1.82+.075*o(),.105,.301,r]),e%5==0)for(let i of[-1,1])m.push([n+.858*i,.23,t,.074,1.33,.074,r]),(e%10==0||e%10==5&&i<0)&&(h.push([n+.858*i,.953,t,.032,.108,.032,r]),g.push(n+.858*i,.955,t))}u(new e,l,[...p,...m]),u(new a(1,1,1,8),new d({color:`#ffe4ad`}),h);for(let e of[-1,1]){let n=new r(Array.from({length:61},(t,n)=>{let r=10-n*.76;return q(s(r)+.858*e,.817,r)}));X(t,new v(n,140,.034,7),l);let a=X(t,new v(n,140,.007,5),new d({color:i.light,transparent:!0,opacity:.64}));a.position.y=.034}return g}function re(e,n,r,i,a){let s=I(r.seed+912),c=[],l=[],u=(e,t,n,r,i)=>{c.push(e,t,n),l.push(s()*K,r,i)};for(let e=0;e<a.length;e+=3)u(...a.slice(e,e+3),1.6,2);for(let e=0;e<(i?850:1760);e++){let e=10-s()*45;u(r.path(e)+(s()-.5)*16,.14+s()**2*7,e,.63+s()*.82,0)}for(let e=0;e<490;e++){let t=8-s()*33,n=r.path(t)+(e%2?1:-1)*(1.15+s()*3.3);u(n,Math.max(.07,r.level(n,t)+.23*s()),t,.57+s(),1)}let d=new t;d.setAttribute(`position`,new o(c,3)),d.setAttribute(`state`,new o(l,3));let f=new _({uniforms:n,depthWrite:!1,transparent:!0,blending:2,vertexShader:`
      attribute vec3 state;
      uniform vec3 pollen,lightTint,sun;
      uniform float time,wind,sizeScale;
      varying vec4 tone;
      void main(){
        float phase=state.x+time*.72;
        vec3 p=position;
        if(state.z<.5)p+=.37*wind*vec3(sin(phase+p.y),sin(phase*.67+p.x),cos(phase*.73));
        vec4 mv=modelViewMatrix*vec4(p,1.);
        float d=-mv.z;
        gl_Position=projectionMatrix*mv;
        float brightness=.65+.35*sin(phase*2.3+p.z*1.2);
        float lamp=step(1.5,state.z);
        vec3 color=mix(mix(pollen,lightTint,state.z),vec3(1.,.54,.22),lamp);
        tone=vec4(color,(.4+.6*brightness+lamp*.33)*smoothstep(.48,2.,d)*(1.-smoothstep(13.,37.,d)));
        gl_PointSize=clamp((85.+lamp*160.)*sizeScale*state.y/max(1.,d),2.,160.);
      }`,fragmentShader:`
      varying vec4 tone;
      void main(){
        float d=length(gl_PointCoord-.5);
        float core=(1.-smoothstep(.012,.048,d));
        float energy=.51*exp(-11.*d)+core*.91;
        gl_FragColor=vec4(tone.rgb+vec3(.33,.35,.34)*core,tone.a*energy);
      }`}),p=new h(d,f);p.renderOrder=4,e.add(p)}function ie(e,n,r){let i=I(r.seed+37),a=new t,s=[],c=[];for(let e=0;e<28;e++){let t=-1.5-e*.96,n=-3.8+i()*6.1,r=.49+i()*2.23,a=4.31+i()*1.97;for(let[e,i]of[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]])s.push(n+i*a+e*r*(1-.5*i),-.5+13.8*i,t),c.push(e,i)}a.setAttribute(`position`,new o(s,3)),a.setAttribute(`uv`,new o(c,2));let l=X(e,a,new _({uniforms:n,side:2,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      varying vec2 st;
      varying vec3 p;
      uniform float time;
      void main(){
        st=uv;p=position;
        p.x+=.14*sin(time*.2+p.z*.11);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying vec2 st;varying vec3 p;
      uniform vec3 sun;uniform float time;
      void main(){
        float ray=pow(max(0.,1.-abs(st.x)),2.3)*(.7+.24*sin(8.*st.x+time*.19)+.10*sin(st.x*27.1));
        float edge=smoothstep(.0,.14,st.y)*(1.-smoothstep(.76,1.,st.y));
        float distance=abs(p.z-cameraPosition.z);
        float fade=smoothstep(1.4,4.,distance)*(1.-smoothstep(17.,32.,distance));
        gl_FragColor=vec4(sun,ray*edge*fade*.083);
      }`}));l.renderOrder=3,l.material.forceSinglePass=!0}function ae(e,t){return X(e,new m(54,56).rotateX(-Math.PI/2).translate(0,0,-12),new _({uniforms:t,vertexShader:`varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
        varying vec3 p;uniform vec3 sky,lightTint,deep;
        uniform vec2 pixels;uniform sampler2D reflection;
        uniform float time;
        void main(){
          vec2 uv=gl_FragCoord.xy/pixels;
          float f=pow(1.-abs(normalize(cameraPosition-p).y),2.);
          float wave=sin(p.z*11.+sin(p.x*9.+time*.91)+time*1.44)+sin(p.z*24.-p.x*2.3+time*1.3);
          float ripple=wave*.0034+sin(91.*p.z+time)*.0017;
          vec2 flow=vec2(.4*ripple,ripple);
          vec3 reflected=texture2D(reflection,uv+flow).rgb;
          reflected+=.22*texture2D(reflection,uv+flow*3.7).rgb;
          vec3 c=deep*.78+sky*.39+reflected*(.47+.29*f);
          c+=lightTint*.083*smoothstep(1.45,1.91,wave);
          gl_FragColor=vec4(c,1.);
          #include <colorspace_fragment>
        }`}))}function Z(e,t,n=100557,{quality:r=`high`,slug:a=``}={}){let o=document.createElement(`canvas`),c=o.getContext(`webgl2`,{antialias:!0,powerPreference:`high-performance`});if(!c)throw Error(`Forest graphics unavailable. Using the still clearing.`);let u=new S({canvas:o,context:c,antialias:!0,powerPreference:`high-performance`});u.domElement.setAttribute(`aria-hidden`,`true`);let d=r===`performance`||innerWidth<770,f=new p(54,1,.12,86),m=e.parentElement?.querySelector(`.grovecap`),h=new s,_=new g;_.add(h);let v=w(h,0,d),x=r===`performance`?null:te(u,d),E=new y(4,4),D=new y(4,4),O=new b,k={...v.uniforms,arrival:{value:0},time:{value:0},wind:{value:+!t},travel:{value:0},pointer:{value:D},sizeScale:{value:1},seed:{value:n%5717/5717},sky:{value:null},lightTint:{value:null},leaf:{value:null},deep:{value:null},sun:{value:null},pollen:{value:null},haze:{value:1},suit:{value:new i(J.glacier)}},A=ae(_,k),j=new AbortController,M={entry:[9,3.4,2.91],walk:[4.45,1.94,2.07],clearing:[-6.85,2.02,3.31]},N={z:9,y:3,ty:3,amount:0},P=null,F,I=!1,L=!1,z=!1,B=`entry`,V=null,H=0,U=0,W=matchMedia(`(prefers-reduced-motion: reduce)`),K=()=>!!t||W.matches;function q(t,n=!1){if(I||L||!P||!F||!e.clientWidth)return;let r=K()?0:t/1e3,i=Math.max(.01,Math.min(.15,(t-U)/1e3));U=t,k.time.value=r,k.wind.value=+!K(),D.lerp(E,1-Math.exp(-i*7.2));let a=K()||Math.abs(D.x)>1.1?0:D.x,o=K()||Math.abs(D.y)>1.1?0:D.y,{z:s,y:c,ty:p,amount:m}=N,h=K()?0:.078*Math.sin(r*.49),g=z?-.41:0,y=m>.01&&!K(),{path:b}=P;if(k.travel.value=y?m:0,k.arrival.value=l.smoothstep(3-s,.2,9.76),f.position.set(b(s)+h+g+a*.21,c+(z?.34:0)+.017*Math.sin(r*1.5),s),f.lookAt(O.set(b(s-9)+a*1.82,p+o*1.38-(z?.33:0),s-11)),F.root.visible=z&&B!==`entry`,F.root.visible){let e=s-4.67;F.root.position.set(b(e)+.19,.378,e),F.root.rotation.y=Math.atan2(b(e+.1)-b(e-.1),.2),F.pose((4.45-s)*Math.PI/.582,m,r)}let S=y||Math.abs(E.x-D.x)+Math.abs(E.y-D.y)>.004;v.render(u,_,f,[A],n||S,t,d?6:12),x?x.draw(_,f):u.render(_,f)}function X(e){H=0,I||L||document.hidden||K()||!P||(e-U>=1e3/(d?30:60)-1&&q(e),Z())}function Z(){H||I||L||document.hidden||K()||!P||(H=requestAnimationFrame(X))}function oe(){let t=e.clientWidth,n=e.clientHeight;if(!t||!n||I)return;let r=Math.min(devicePixelRatio||1,d?1.24:1.69,Math.sqrt((d?5e5:16e5)/(t*n)));f.aspect=t/n;let i=m?Math.min(n*.28,Math.max(0,m.offsetHeight-48)):0;f.setViewOffset(t,n,0,i,t,n),f.updateProjectionMatrix(),u.setPixelRatio(r),u.setSize(t,n,!1),x?.resize(u.domElement.width,u.domElement.height),k.sizeScale.value=r*l.clamp(n/570,.63,1.39),q(performance.now(),!0)}function se(e,t=!1){if(!M[e]||I)return;B=e,V?.kill();let[n,r,i]=M[e];if(K()||t||Math.abs(n-N.z)<.04){Object.assign(N,{z:n,y:r,ty:i,amount:0}),q(performance.now(),!0);return}let a={t:0},o={...N};V=C.to(a,{t:1,duration:l.clamp(Math.abs(n-N.z)/2.14,1.98,7),ease:`sine.inOut`,onUpdate(){for(let[e,t]of Object.entries({z:n,y:r,ty:i}))N[e]=l.lerp(o[e],t,a.t);N.amount=Math.sin(a.t*Math.PI)**.54},onComplete(){N.amount=0,q(performance.now(),!0)}})}function ce(e){if(P?.id===e||I)return;Y(h),P=R(e,n);for(let e of[`sky`,`leaf`,`deep`,`sun`,`pollen`])k[e].value=P[e];k.lightTint.value=P.light,k.haze.value=e===`mist`?1.85:e===`coastal`?.74:e===`congo`?1.28:1,_.background=P.sky.clone().multiplyScalar(.76),G(h,P,k,d);let t=ne(h,k,P);re(h,k,P,d,t),ie(h,k,P),ee(h,P,k,d),F=T(h,k),q(performance.now(),!0),Z()}function le(e,t){z=!!e,k.suit.value.set(J[t]||J.glacier),q(performance.now(),!0)}function ue(t){if(K())return;let n=e.getBoundingClientRect();E.set((t.clientX-n.left)/n.width*2-1,1-(t.clientY-n.top)/n.height*2)}function de(t){t.preventDefault(),L=!0,e.dataset.scene=`fallback`,cancelAnimationFrame(H)}function fe(){K()?(V?.kill(),se(B,!0)):Z()}let{signal:Q}=j;e.addEventListener(`pointermove`,ue,{signal:Q}),e.addEventListener(`pointerleave`,()=>E.set(0,0),{signal:Q}),document.addEventListener(`visibilitychange`,()=>{document.hidden?(cancelAnimationFrame(H),H=0):Z()},{signal:Q}),W.addEventListener(`change`,fe,{signal:Q}),u.domElement.addEventListener(`webglcontextlost`,de,{signal:Q}),e.append(u.domElement);let $=new ResizeObserver(oe);return oe(),$.observe(e),m&&$.observe(m),queueMicrotask(()=>{!P&&!I&&ce(`amazon`)}),{habitat:ce,shot:se,setAvatar:le,dispose(){I=!0,j.abort(),$.disconnect(),V?.kill(),cancelAnimationFrame(H),Y(_),x?.dispose(),v.dispose(),u.dispose(),u.forceContextLoss?.(),u.domElement.remove()}}}export{Z as createForestScene};