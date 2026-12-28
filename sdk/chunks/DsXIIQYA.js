import{c as te,B as k,t as A,r as V,a as oe,l as q,b as z,d as ae,C as ie,e as re}from"./DHzidxp2.js";import*as y from"three";const S=[],se=e=>S.find(a=>a.id===e);function ne(e){S.splice(0,S.length,...te(e))}const F=`uniform float time,waterline;
float hash(vec2 p) {
  vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float noise(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
}
vec3 submerged(vec3 color,vec3 p){
  vec3 ray=p-cameraPosition;
  float dist=length(ray);
  float path=dist*clamp((waterline-p.y)/max(.001,cameraPosition.y-p.y),0.,1.);
  if(cameraPosition.y<waterline)path=dist;
  vec2 q=p.xz+p.y*vec2(.36,.21);
  vec2 caustic=q*2.7;
  caustic+=sin(caustic.yx*1.3+time)*.53+sin(caustic.yx*.74-time*.49)*.87;
  float ca=sin(caustic.x+.62*time)+cos(caustic.y-time*.72)+sin(dot(caustic,vec2(.89,1.17)));
  float rays=noise(q*.34+time*.026)+.42*noise(q*.92-time*.055);
  float shimmer=.53+.69*rays+.65*exp(-abs(ca)*2.9);
  vec3 lit=color*vec3(.82,1.,.91)*shimmer;
  vec3 haze=vec3(.028,.177,.204)*(.9+.52*normalize(ray).y);
  if(cameraPosition.y<waterline) {
    // Integrate light shafts along the view ray up to the nearest surface.
    vec3 stride=normalize(ray)*min(dist,17.)*.2;
    vec3 sampleAt=cameraPosition+stride*.45;
    float beam=0.;
    for(int i=0;i<5;i++){
      vec2 uv=sampleAt.xz+sampleAt.y*vec2(.36,.21);
      beam+=smoothstep(.44,.84,noise(.62*uv+time*.033));
      sampleAt+=stride;
    }
    haze+=vec3(.029,.069,.061)*beam*.31;
  }
  haze+=vec3(.08,.27,.25)*pow(max(0.,dot(normalize(ray),normalize(vec3(-.44,.78,.26)))),7.);
  vec3 water=mix(haze,lit,exp(-vec3(.206,.129,.117)*max(0.,path-1.6)));
  return mix(water,vec3(.024,.151,.177),smoothstep(12.,32.,path));
}
`;function ce(e){return e}const B=5;function C([e,a,p,s=5.8,h=5.8],m=!1){return{x:e,z:a,top:p,w:s,d:h,bottom:m?p-.64:0,kind:m?"deck":"tower"}}function R(e,a=[],p="slope"){const s=[],h=[],m=e.map((i,r)=>{const d=C(i);return d.number=r+1,r===0&&(d.kind=p),d});s.push(...m);function f(i,r,d,w,l){const o=[1.55,3.7,6,8.2,10.1,12.5,14.2,16.4,17.8,16,14,11.8,9.7,7.2,5,3.1,1.5],t=[];for(let c=0;c<l;c++){const n=Math.floor(c/3),b=n%2?2-c%3:c%3,$=o[Math.round(c*(o.length-1)/(l-1))],x=C([i+w*b*8,r+d*n*8,$,5.6,5.6]);if(t.push(x),s.push(x),c>0&&c%3===1&&$>=6){const v=t[c-1];s.push(C([(x.x+v.x)/2,x.z,Math.min(x.top,v.top),2.4,2.25],!0))}}const u=t[3];h.push({x:u.x+w*7.7,z:u.z,y:0,yaw:w*Math.PI/2})}for(const i of a)f(...i);return{pieces:s,route:m,pads:h}}function T(e,a){return a.map(p=>`<g transform="translate(${p.x} ${p.z}) rotate(${-p.yaw*180/Math.PI})">
      <rect x="-2.3" y="-2.3" width="4.6" height="4.6" fill="#087990" stroke="#5bf9ff" stroke-width=".34"/>
      <path d="M-1.6 1.3 0 0 1.6 1.3 M-1.6 -.2 0 -1.5 1.6 -.2" fill="none" stroke="#adffff" stroke-width=".52"/>
    </g>`).join("")}function le(){const e=V(8123);return A(256,a=>{for(let p=0;p<98;p++){const s=e()*6.28,h=Math.sqrt(e())*101,m=128+h*Math.sin(s),f=128+h*Math.cos(s);for(let i=0;i<52;i++){const r=Math.round(145+e()*74+(128-f)*.37);a.fillStyle="rgb("+r+","+r+","+r+")",a.beginPath(),a.ellipse(m+e()*46-23,f+e()*36-18,1.3+e()*5,1.1+e()*2,s+i,0,Math.PI*2),a.fill()}}})}function Z(e,a,p,s,h=()=>0){const m=new k,f=new y.PlaneGeometry,i=[6521659,9019190,9742665,4482864,4284983,11972937,12416812,5866801,6458698],r=new y.MeshLambertMaterial({map:le(),side:y.DoubleSide,alphaTest:.47});r.onBeforeCompile=l=>{l.vertexShader=l.vertexShader.replace("#include <defaultnormal_vertex>","vec3 transformedNormal=mat3(viewMatrix)*vec3(0.,1.,0.);"),l.fragmentShader=l.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
      normal *= faceDirection;`)};const d=[];function w(l,o,t,u,c=h(l,o),n=!1){const b=n?13485747:6179122,$=new y.Color(i[Math.floor(s()*i.length)]),x=t*(u?.135:.334),v=t*(n?.013:.03);if(d.push([l,o]),p.push({x:l,z:o,bottom:c,top:c+t*.54,d:v*1.72,w:v*1.72}),a.cylinder(l,c+t*.28,o,v,t*.56,b),n)for(let g=0;g<20;g++)a.cylinder(l,c+.12+s()*t*.46,o,v+.003,s()*.06+.01,6577746);for(let g=0;g<9;g++){const M=g*2.4,G=g===8?0:x*(.43+.32*s()),W=l+Math.sin(M)*G,L=o+Math.cos(M)*G,_=c+t*(g===8?.98:.52+.37*s());a.rod(new y.Vector3(l,c+t*(.25+.21*s()),o),new y.Vector3(W,_,L),v*.35,b);const ee=$.clone().multiplyScalar(.77+s()*.45+(_-c)/t*.26);for(let j=0;j<4;j++)m.add(f,W,_,L,x*(1.12+.55*s()),u?t*.46:x*1.53,1,ee,M+j*1.83,(s()-.5)*1.44,.42*s())}}return{tree:w,trunks:d,leaves:m,plane:f,finish:()=>m.build(e,r)}}const H=`varying vec2 coord;
void main(){
  coord=uv*2.-1.;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}
`,U=`varying vec2 coord;
uniform float time;
void main(){
  vec2 uv=coord;
  float d=max(abs(uv.x),abs(uv.y));
  float a=abs(fract((uv.y+abs(uv.x)*.58)*2.-time*1.35)-.5);
  float mask=step(a,.21)*step(abs(uv.x),.65)*step(abs(uv.y),.78);
  mask+=step(.9,d)+.25*step(.79,d);
  gl_FragColor=vec4(mix(vec3(.025,.046,.054),vec3(.60,1.,.002),min(1.,mask)),1.);
  #include <colorspace_fragment>
}
`,fe=new y.PlaneGeometry(3.35,3.35);function X(e,a,p,s,h=0){const m=new y.ShaderMaterial({vertexShader:H,fragmentShader:U,uniforms:{time:a}});for(const{x:f,y:i,z:r,yaw:d}of s){const w=new y.Mesh(fe,m);w.position.set(f,i+.018,r),w.rotation.set(-Math.PI/2,d,0,"YXZ"),e.add(w)}}const Y=`varying vec3 vDir;
void main(){
  vDir = position;
  gl_Position = projectionMatrix * viewMatrix * vec4(cameraPosition + position,1.0);
}
`;function E(e){const a=new y.Scene,p={value:0},s=new y.DirectionalLight(16772296,2.24);s.position.set(-88,156,52),s.castShadow=!0;const h=e>100?4096:2048;s.shadow.mapSize.set(h,h),Object.assign(s.shadow.camera,{left:-e,right:e,top:e,bottom:-e,near:1,far:420}),s.shadow.camera.updateProjectionMatrix(),s.shadow.bias=-16e-5,s.shadow.normalBias=e>100?.071:.022,s.shadow.autoUpdate=!1,s.shadow.needsUpdate=!0,a.fog=new y.FogExp2(13033196,.0063),a.add(s,new y.HemisphereLight(15004671,14007955,1.63));const m=new y.Mesh(new y.SphereGeometry(343,48,32),new y.ShaderMaterial({uniforms:{time:p},vertexShader:Y,side:y.BackSide,depthWrite:!1,fragmentShader:F+`
    varying vec3 vDir;
    void main(){
      vec3 d=normalize(vDir);
      vec3 c=mix(vec3(.81,1.01,1.18),vec3(.09,.35,.74),pow(max(d.y,0.),.59));
      vec2 p=d.xz/(max(d.y,.0)+.17)*3.+time*.009;
      float cloud=.47*noise(p)+.275*noise(p*2.08)+.15*noise(p*4.4)+.079*noise(p*8.6)+.036*noise(p*17.9);
      c=mix(c,vec3(1.47,1.38,1.34),smoothstep(.48,.75,cloud)*smoothstep(.02,.23,d.y));
      float a=max(0.,dot(d,normalize(vec3(-.44,.78,.26))));
      c+=vec3(1.,.86,.68)*(.45*pow(a,9.)+4.*pow(a,730.));
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`}));return m.frustumCulled=!1,a.add(m),{scene:a,time:p}}const D=new y.BoxGeometry,P=D.getAttribute("position");for(let e=0;e<P.count;e++)P.getY(e)<0&&P.setX(e,P.getX(e)*1.32);D.computeVertexNormals();function de(e,a,p,s,h,m){const{x:f,z:i,w:r,d,top:w,bottom:l}=s,o=w-l,t=m+w,u=t-o/2,c=2701120,n=5464683,b=7398120,$=h.facades[Math.floor(f+i)&1];if(a.box(f,u,i,r,o,d,s.kind==="deck"?c:$),e.box(f,t-.18,i,r+.07,.32,d+.07,c),e.box(f,t-.045,i,r+.13,.082,d+.13,n),p.box(f,t-.13,i,r+.09,.088,d+.09,b),s.kind!=="deck"){for(let x=.28;x<o-.43;x+=h.pitch)e.box(f,m+x,i,r+.012,.024,d+.012,h.joints??n);for(const x of[-1,1]){p.box(f,t+.008,i+x*(d/2-.25),r-.5,.012,.085,b),p.box(f+x*(r/2-.25),t+.008,i,.085,.012,d-.5,b);for(const v of[-1,1]){const g=f+x*(r/2-.12),M=i+v*(d/2-.12);e.box(g,u-.1,M,.33,o-.22,.33,c),e.box(g,u-.1,M,.36,o-.46,.22,n),p.box(g,t-.82,M,.085,.94,.365,b)}if(o>4){const v=f+x*(r/2-.78),g=i+x*d/2;e.box(v,t-1.04,g,.78,.9,.064,c);for(let M=0;M<5;M++)e.box(v,t-.73-M*.15,g+x*.046,.68,.057,.07,n);e.box(f+x*r/2,u,i-.28*d,.055,o-.82,.34,c),p.box(f+x*r/2,u,i-.28*d,.071,o*.52,.064,b)}}}}const pe={facades:[8619652,6911354],pitch:2.08};function K(e,a,p,s=pe,h=0){const m=new k,f=new k,i=10398125,r=6842727,d=(l,o)=>{for(const t of[-1,1])for(const u of[-1,1]){const c=l.x+t*(l.w/2-(l.kind==="vault"?.065:.125)),n=l.z+u*l.d/2;if(a.rod(new y.Vector3(c,o,n),new y.Vector3(c,o,n+u*.014),.051,i),a.rod(new y.Vector3(c,o,n),new y.Vector3(c,o,n+u*.018),.017,r),l.d<.44)continue;const b=l.x+t*l.w/2;a.rod(new y.Vector3(b,o,n-u*.12),new y.Vector3(b+t*.014,o,n-u*.12),.05,i)}};for(const l of p){const{x:o,z:t,w:u,d:c,top:n,kind:b}=l,$=h+n/2;if(b==="tower"||b==="deck")de(a,m,f,l,s,h);else if(b==="rail"){const x=oe(l).map(v=>(a.cylinder(v.x,$,v.z,.038,n,i),a.cylinder(v.x,h+.07,v.z,.057,.14,r),a.cylinder(v.x,h+n-.041,v.z,.051,.095,i),new y.Vector3(v.x,h+n-.038,v.z)));a.rod(x[0],x[1],.037,i)}else if(b==="beam"||b==="post"){const x=b==="post",v=x?n:Math.min(.39,n);if(a.box(o,h+n-v/2,t,u,v,c,9855803),a.box(o,h+n-.013,t,u,.026,c,12423008),!x)for(const g of[-1,1])a.box(o+g*u*.37,$,t,.26,n-.04,.33,6898985),a.cylinder(o+g*u*.37,h+n,t,.03,.009,r)}else if(b==="print"){m.box(o,$,t,u,n,c,14670542);for(let x=.052;x<n-.04;x+=.053)a.box(o,h+x,t,u+.004,.008,c+.004,12038826)}else if(b==="slope")m.add(D,o,$,t,u,n,c,11643808);else{if(b==="vault"){for(const v of[-1,1])m.box(o+v*(u-.13)/2,$,t,.13,n-.005,c,8947584);m.box(o,h+n-.13/2,t,u,.13,c,8947584)}else m.box(o,$,t,u,n-.005,c,8947584);const x=Math.ceil(n/1.26);for(let v=0;v<x;v++){const g=h+v*n/x;d(l,g+.12),d(l,g+n/x-.12),v&&a.box(o,g,t,u+.009,.019,c+.009,4933957)}for(const v of[-1,1])for(const g of[-1,1])a.box(o+v*(u/2-.024),$,t+g*(c/2-.024),.057,n-.025,.057,i);a.box(o,h+n-.029,t,u+.036,.052,c+.036,r),m.box(o,h+n-.009,t,u-.064,.021,c-.064,11184545)}}const w=new y.MeshLambertMaterial;w.onBeforeCompile=l=>{l.vertexShader=`varying vec3 surface;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 surface=(instanceMatrix*vec4(position,1.)).xyz;`),l.fragmentShader=`varying vec3 surface;
`+l.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec3 cell=floor(surface*190.);
      float fleck=fract(52.982*fract(dot(cell,vec3(.06711056,.00583715,.023835))));
      diffuseColor.rgb*=1.+(fleck-.5)*.49*(1.-smoothstep(2.,11.,distance(cameraPosition,surface)));`)},m.build(e,w),f.build(e,new y.MeshBasicMaterial,!1)}function I(e,a,p,s){return e==="oval"?`<ellipse rx="${a}" ry="${p}" fill="${s}"/>`:`<rect x="${-a}" y="${-p}" width="${a*2}" height="${p*2}" rx=".45" fill="${s}"/>`}function N(e){const{pieces:a,factor:p=1,zoom:s,grass:h,trees:m}=e,f=a.map(r=>({...r,x:r.x/p,z:r.z/p,w:r.w/p,d:r.d/p,top:r.top/p})),i=(r,d,w=0)=>[160+(r-d)*s,96+(r+d)*s*.47-w*10].map(l=>l.toFixed(1)).join(",");return`<svg viewBox="0 0 320 194" aria-hidden="true">
    <g transform="${`matrix(${s} ${s*.47} ${-s} ${s*.47} 160 96)`}">
      <rect x="-32" y="-32" width="64" height="64" fill="${h}"/>
      <path d="M-24 13H24 M-20 -17H22 M-19 -25V26" fill="none" stroke="#edd8ae" stroke-width="1.7" opacity=".8"/>
      ${e.decoration??""}
      ${e.surface}
      ${f.map(({x:r,z:d,w,d:l,top:o})=>`<rect x="${r-w/2+o*.56}" y="${d-l/2}" width="${w}" height="${l}" fill="#352327" opacity=".24"/>`).join("")}
    </g>
    ${m.map(([r,d],w)=>`<g transform="translate(${i(r,d)})">
        <ellipse rx="15" ry="5" cx="7" fill="#152b29" opacity=".28"/>
        <path d="M0 0V-22" stroke="#513d31" stroke-width="2.8"/>
        <ellipse cy="-23" rx="11" ry="${13+w%3*3}" fill="#294d36"/>
        <ellipse cx="-3" cy="-27" rx="9" ry="${11+w%3*3}" fill="${["#81a34d","#b0b652","#57804a"][w%3]}"/>
      </g>`).join("")}
    ${[...f].sort((r,d)=>r.x+r.z-d.x-d.z).map(({kind:r,x:d,z:w,w:l,d:o,top:t,number:u})=>{const c=d-l/2,n=w-o/2,b=d+l/2,$=w+o/2;if(r==="rail")return`<polyline points="${i(c,n)} ${i(c,n,t)} ${i(b,$,t)} ${i(b,$)}" fill="none" stroke="#233742" stroke-width="2" stroke-linejoin="round"/>`;const x=r==="beam"||r==="post",v=(g,M)=>`<polygon points="${g.join(" ")}" fill="${M}"/>`;return v([i(c,$),i(b,$),i(b,$,t),i(c,$,t)],x?"#98613c":"#b0b3ac")+v([i(b,n),i(b,$),i(b,$,t),i(b,n,t)],x?"#674027":"#707779")+v([i(c,n,t),i(b,n,t),i(b,$,t),i(c,$,t)],u?"#d3fc51":x?"#fdc581":"#fff4d9")}).join("")}
  </svg>`}function O(e,{x:a,z:p,yaw:s,enemies:h}){const{pieces:m,bounds:f,route:i,pads:r}=e,d=q(e.name),w=q(e.city),l=f.x+4,o=f.z+4;return`<div class="mapBody">
    <svg class="radar" viewBox="${-l} ${-o} ${l*2} ${o*2}" role="img" aria-label="${d}">
      <rect x="${-l}" y="${-o}" width="${l*2}" height="${o*2}" fill="#233e34"/>
      <rect x="${-f.x}" y="${-f.z}" width="${f.x*2}" height="${f.z*2}" stroke="#92af86" stroke-width=".15" fill="none"/>
      ${e.surface}
      ${m.map(t=>`<rect x="${t.x-t.w/2}" y="${t.z-t.d/2}" width="${t.w}" height="${t.d}" fill="${t.kind==="tower"?"#75bec7":t.kind==="beam"||t.kind==="post"?"#885333":"#e3dfd3"}" stroke="#283339" stroke-width=".14"/>`).join("")}
      ${T(i,r)}
      ${h.map(t=>`<circle cx="${t.x}" cy="${t.z}" r="1.12" fill="#ff674d" stroke="#351c21" stroke-width=".34"/>`).join("")}
      <g transform="translate(${a} ${p}) rotate(${-s*180/Math.PI}) scale(2.2)">
        <path d="M0 0 -4 -7Q0 -9 4 -7Z" fill="white" opacity=".28"/>
        <path d="M0 -1.7 1.22 1.12 0 .58 -1.22 1.12Z" fill="white" stroke="#10252e" stroke-width=".22"/>
      </g>
    </svg>
    <div class="mapKey riverKey"><small>${w}</small><h3>${d}</h3>
      <div><i class="you"></i>${z("You are here")}</div>
      <div><i class="bot"></i>${z("Bots")}</div>
      <div><i class="pad"></i>${z("Launch pad")}</div>
      <small>${z("Travel")}</small>
      ${e.spots.map((t,u)=>ae("visit-"+u,q(t),"row")).join("")}
    </div>
  </div>`}function he(e,a,p){const s=a.shape==="oval",{halfWidth:h,halfDepth:m}=p,f=2*(h+31),i=V(370),r=A(2048,o=>{o.fillStyle=a.colors.lawn,o.fillRect(0,0,2048,2048);for(let t=0;t<38e3;t++)o.fillStyle=t%2?"#b8c85b24":"#314b3020",o.beginPath(),o.arc(i()*2048,i()*2048,i()*36,0,Math.PI*2),o.fill();o.translate(1024,1024),o.scale(2048/f,2048/f),o.beginPath(),s?o.ellipse(0,0,h+5,m+5,0,0,Math.PI*2):(o.moveTo(-f/2,m+5),o.bezierCurveTo(-15,m+2,0,m+10,f/2,m+3)),o.lineWidth=2.3,o.strokeStyle="#b9ac8c",o.stroke(),o.beginPath(),s?o.ellipse(0,0,h,m,0,0,Math.PI*2):o.roundRect(-h,-m,h*2,m*2,.65),o.strokeStyle=a.colors.edge,o.lineWidth=.28,o.stroke(),o.fillStyle=a.colors.surface,o.fill();for(let t=0;t<14e4;t++){const u=(i()-.5)*f,c=(i()-.5)*f;o.fillStyle=t%2?"#1f1b1137":"#fffad437",o.fillRect(u,c,i()*.13,i()*.068)}}),d=new y.MeshLambertMaterial({map:r});d.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      vec2 cell=floor(vMapUv*${(f*78).toFixed(1)});
      float grain=fract(52.982*fract(dot(cell,vec2(.06711056,.00583715))));
      diffuseColor.rgb*=1.+(grain-.5)*.49*(1.-smoothstep(4.,22.,length(vViewPosition)));`)};const w=new y.Mesh(new y.PlaneGeometry(f,f),d),l=new y.Mesh(new y.PlaneGeometry(390,390),new y.MeshLambertMaterial({color:7373642}));w.rotation.x=l.rotation.x=-Math.PI/2,l.position.y=-.06,w.receiveShadow=l.receiveShadow=!0,e.add(w,l)}function me(e,a,p,s,h){const m=p.shape==="oval",{halfWidth:f,halfDepth:i,bounds:r}=s,d=V(p.trees.seed),{tree:w,finish:l,trunks:o}=Z(e,a,h,d);for(let t=0;t<1150;t++){const u=(d()*2-1)*(r.x+36),c=(d()*2-1)*(r.z+32);(m?(u/(f+8))**2+(c/(i+8))**2<1:Math.abs(u)<f+7&&Math.abs(c)<i+7)||Math.abs(u)<3&&c>0||p.trees.clearing?.(u,c)||o.some(([n,b])=>Math.hypot(n-u,b-c)<7.3)||w(u,c,p.trees.height+d()*8,d()<.18,0,t%9===1)}l();for(const t of[-1,1]){for(let n=-Math.ceil(r.x/2);n<=Math.ceil(r.x/2);n++)a.box(n*2,.55,t*(r.z+.38),.1,1.1,.1,6968382),Math.abs(n)*2<=r.z&&a.box(t*(r.x+.4),.55,n*2,.1,1.1,.1,6968382);for(const n of[.46,.96])a.box(0,n,t*(r.z+.38),r.x*2+1,.13,.09,9729369),a.box(t*(r.x+.4),n,0,.09,.13,r.z*2+1,9729369);const u=i+3,c=t*9;for(let n=-1;n<=1;n++)a.box(c,.49,u+n*.17,2.4,.086,.15,9328953);for(const n of[-1,1])a.box(c+n*.91,.23,u,.09,.47,.46,3360073);h.push({x:c,z:u,bottom:0,top:.53,w:2.4,d:.49})}p.scenery?.({scene:e,batch:a,solids:h,rand:d,court:s})}function Q(e){const a=e.scale??B,p=R(e.route,e.sideRuns,e.starter),s=e.size[0]*a,h=e.size[1]*a,[m,f]=e.trainingAt;return p.pieces.push(...e.training.map(i=>({...i,x:i.x+m,z:i.z+f}))),{...p,halfWidth:s,halfDepth:h,spawn:p.route[0].z+6,bounds:{x:Math.ceil(s)+10,z:Math.ceil(h)+10}}}const J=[z("Start"),z("West side"),z("East side")];function ue(e){const a=Q(e),{halfWidth:p,halfDepth:s}=a,h=e.scale??B;return{id:e.id,name:e.name,city:e.city,description:e.description,author:e.author,order:e.order,spots:J,court:a,bots:{zones:e.zones??[[-10,s-6,9],[12,s-7,9],[-p+10,0,10],[p-10,0,10],[-6,8,11],[8,-13,10],[-16,-s+8,9],[17,-s+8,10]]},walker:m=>new ie(a,m),build(m){const{scene:f,time:i}=E(a.bounds.x+4),r=re(a),d=new k;he(f,e,a),K(f,d,a.pieces,e.towers),X(f,i,a.route,a.pads),me(f,d,e,a,r),d.build(f);const w=new y.Group;return{scene:f,solids:r,render(l,o,t,u){i.value=t,l.shadowMap.enabled=u>0;try{m.render(f,o,t,w)}finally{l.shadowMap.enabled=!1}}}},preview:()=>N({pieces:a.pieces,factor:h,zoom:e.menuZoom??6.25,grass:e.colors.menuGrass,surface:I(e.shape,p/h,s/h,e.colors.plan),trees:e.trees.menu}),minimap:m=>O({...a,name:e.name,city:e.city,surface:I(e.shape,p,s,e.colors.plan),spots:J},m)}}const xe=F;async function ve(e){ne(e),await import("./BSOgfzHU.js")}export{H as a,Q as b,O as c,ue as d,ce as e,se as f,B as g,K as h,Z as i,N as j,X as k,ve as l,S as m,I as n,E as o,U as p,T as r,Y as s,R as t,xe as w};
