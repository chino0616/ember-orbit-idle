import * as T from 'three';
import {EffectComposer} from 'three/examples/jsm/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/examples/jsm/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/examples/jsm/postprocessing/OutputPass.js';
const V=(x,y,z)=>new T.Vector3(x,y,z),PI=Math.PI,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
// ---- 材質
const cy=new T.Color('#37d8ff'),C=(c,m=1)=>new T.Color(c).multiplyScalar(m);
const FT={value:0},flame=(a,b,pl)=>new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,clipping:true,clippingPlanes:pl,uniforms:{t:FT,a:{value:C(a)},b:{value:C(b)},k:{value:1}},
vertexShader:`attribute vec2 q;varying vec2 u;varying float w;uniform float t;
#include <clipping_planes_pars_vertex>
void main(){u=q;vec3 p=position;w=fract(dot(modelMatrix[3].xyz,vec3(3.1,5.7,2.3)));float f=q.x*q.x;p.y+=sin(t*2.6-q.x*4.5+w*6.28)*.085*f;p.z+=sin(t*3.7-q.x*7.+w*9.)*.05*f;vec4 mvPosition=modelViewMatrix*vec4(p,1.);
#include <clipping_planes_vertex>
gl_Position=projectionMatrix*mvPosition;}`,
fragmentShader:`varying vec2 u;varying float w;uniform float t,k;uniform vec3 a,b;
#include <clipping_planes_pars_fragment>
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){
#include <clipping_planes_fragment>
float e=clamp(1.-abs(u.y),0.,1.),s=n(vec2(u.x*5.-t*3.2+w*20.,u.y*4.))*.6+n(vec2(u.x*12.-t*5.,u.y*9.+w*9.))*.4;float body=smoothstep(0.,.35,e)*(1.-smoothstep(.55,1.05,u.x+(1.-s)*.3));float core=pow(e,2.2)*pow(max(0.,1.-u.x),1.6);vec3 c=mix(a,b,clamp(core*1.2+s*.12,0.,1.));gl_FragColor=vec4(c*(body*(.38+.62*s)+core*.7)*k,1.);}`});
const theme=(w,d,trim,e,f0,f1,o={})=>{const pl=[],st=(c,m,r,x={})=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:r,flatShading:true,envMapIntensity:o.env||1.15,clippingPlanes:pl,...x}),b=(c,x={})=>new T.MeshBasicMaterial({color:c,clippingPlanes:pl,...x});
 return{pl,ec:C(e),f0:C(f0),f1:C(f1),w:st(w,o.wm??.78,o.wr??.36),d:st(d,.88,.38),k:st('#0b0f15',.7,.5),y:st(trim,o.ym??.95,.26),g:st('#071620',1,.06,{emissive:e,emissiveIntensity:.18}),e:b(C(e,2)),h:b(C(f1,3)),n:st('#10161d',.8,.5),f:flame(o.fa||f0,o.fb||f1,pl),
 p:b(C(e,.55),{transparent:true,opacity:.42,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide})}};
const T0=[theme('#857c70','#3a3631','#d9682c','#ffb052','#ff5a14','#ffe2a8',{wm:.6,wr:.5}),
 theme('#b9c9da','#1d3f78','#e9eef5','#37d8ff','#1f8cff','#d8ffff',{wm:.55,wr:.32}),
 theme('#343a47','#15181f','#a3141f','#ff2f45','#ff1438','#ffd0c0',{wm:.85,wr:.34,env:1.9}),
 theme('#39427e','#171b3c','#f0b84a','#a978ff','#7a34ff','#f0dcff',{wm:.7,wr:.42,env:1.5}),
 theme('#3a2226','#1a1014','#f0a93c','#ff7a2a','#ff4a12','#ffe08a',{wm:.7,wr:.46,env:1.7,fa:'#ff3a0c',fb:'#ffd060'})];
const T1=[theme('#6f6a66','#33302f','#c9743a','#9dff7a','#5dff5a','#eaffd0',{wm:.55,wr:.5}),
 theme('#2f5a63','#142a30','#9fd8d0','#4dffc3','#18e0a0','#d8fff0',{wm:.8,wr:.34,env:1.4}),
 theme('#50535f','#1d1f26','#c98a1e','#ffb02a','#ff8a10','#ffe9b0',{wm:.5,wr:.62,env:1.5}),
 theme('#241b40','#100b20','#c9a0ff','#ff5fd0','#ff3fc0','#ffd8f4',{wm:.6,wr:.45,env:1.6,fa:'#b01cff',fb:'#ff9ae6'}),
 theme('#2b3150','#10142a','#e8b04a','#ffd88a','#4a7dff','#dff0ff',{wm:.55,wr:.5,env:1.7,fa:'#2a4bff',fb:'#9fe0ff'})];
const T2=[theme('#c79a3c','#4b4538','#b4523a','#ffcf6a','#ff7a2a','#ffe6b8',{wm:.5,wr:.5,ym:.4}),
 theme('#6c7a5e','#2d3428','#d8c78a','#ffb347','#ff8a30','#ffeac0',{wm:.7,wr:.42,env:1.3}),
 theme('#d8621f','#26282c','#f2c23c','#ffd23c','#ffb21a','#fff2b0',{wm:.6,wr:.38,ym:.5}),
 theme('#8fa3b8','#2f3d50','#ff8a3c','#bfe4ff','#58b4ff','#ffffff',{wm:.8,wr:.32,env:1.3}),
 theme('#8a6a45','#2a2733','#f2c56a','#5ff0ff','#38d0ff','#ffffff',{wm:.92,wr:.28,env:1.5})];
let TH=T0,who=0;const TS=[T0,T1,T2];
// ---- 硬邊形狀
const NI=g=>g.index?g.toNonIndexed():g;const tri=a=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.computeVertexNormals();return g};
const loft=(secs)=>{const o=[],rs=secs.map(([z,w,h,dy=0,t=.45,s=.72])=>{const r=[[t*w,h],[w,h*.18],[s*w,-h*.75],[.25*w,-h]];return[...r,...r.slice().reverse().map(([x,y])=>[-x,y])].map(([x,y])=>[x,y+dy,z])});
 for(let i=0;i<rs.length-1;i++)for(let j=0;j<8;j++){const a=rs[i][j],b=rs[i][(j+1)%8],c=rs[i+1][j],d=rs[i+1][(j+1)%8];o.push(...a,...c,...b,...b,...c,...d)}
 for(const[e,f]of[[0,1],[rs.length-1,0]]){const r=rs[e];for(let j=1;j<7;j++)f?o.push(...r[0],...r[j],...r[j+1]):o.push(...r[0],...r[j+1],...r[j])}return tri(o)};
// 刀鋒翼：根部在原點，往 +x 伸，尖端往後掠
const blade=(l,c,s,t,tip=.0)=>{const A=[0,0,c*.5],B=[l*.5,0,c*.5-s*.42],C=[l,0,-s-tip],D=[l*.52,0,-c*.42-s*.5],E=[0,0,-c*.5],o=[];for(const u of[1,-1]){const r=[0,t*u,c*.08],m=[l*.5,t*.62*u,-s*.42+c*.06],f=(...v)=>{if(u<0)v.reverse();o.push(...v.flat())};f(A,B,m);f(A,m,r);f(B,C,m);f(C,D,m);f(D,E,m);f(E,r,m)}
 f0(o);function f0(){o.push(...A,...[0,t,c*.08],...[0,-t,c*.08],...E,...[0,-t,c*.08],...[0,t,c*.08])}return tri(o)};
const strip=(p,w,h=.012)=>{const o=[];for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1];for(const u of[1,-1]){const q=[[a[0],a[1]+h*u,a[2]],[b[0],b[1]+h*u,b[2]],[a[0],a[1],a[2]-w],[b[0],b[1],b[2]-w]];const T1=[q[0],q[1],q[2]],T2=[q[1],q[3],q[2]];for(const f of[T1,T2]){if(u<0)f.reverse();o.push(...f.flat())}}}return tri(o)};
const mv=(g,x,y,z,a=0,b=0,c=0,s=1)=>g.rotateX(a).rotateY(b).rotateZ(c).scale(s,s,s).translate(x,y,z),bx=(a,b,c)=>new T.BoxGeometry(a,b,c),cyl=(a,b,h,n=10,op=false)=>new T.CylinderGeometry(a,b,h,n,1,op).rotateX(PI/2);
const wing=(l,c,s,t,hot)=>()=>[[blade(l,c,s,t),hot==='p'?'p':'w'],[mv(blade(l*.6,c*.62,s*.52,t*1.7),0,0,-c*.03),'d'],[strip([[0,0,-c*.5],[l*.52,0,-c*.42-s*.5],[l,0,-s]],.022+t*.3),'e'],[strip([[l*.12,t*.95,c*.2-s*.08],[l*.47,t*.66,-s*.36+c*.06]],.03,.02),hot==='o'?'o':'e']];
const fire=(l,c,sw,up=0)=>{const N=14,o=[],uv=[],P=(i,v)=>{const x=i/N,w=c*.5*Math.pow(Math.sin(Math.PI*Math.min(1,.16+x*.84)),.75)*(1-x*.25);return[x*l,up*x*x+(1-Math.abs(v))*c*.12*(1-x),-sw*x*x+w*v]};for(let i=0;i<N;i++)for(const[a,b]of[[-1,0],[0,1]]){const r=[P(i,a),P(i+1,a),P(i,b),P(i+1,b)],u=[[i/N,a],[(i+1)/N,a],[i/N,b],[(i+1)/N,b]];for(const j of[0,1,2,1,3,2]){o.push(...r[j]);uv.push(...u[j])}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(o,3));g.setAttribute('q',new T.Float32BufferAttribute(uv,2));return g};
// 從上面看的外形，中線隆起：做大塊的飛翼
const plate=(half,cz,h,b)=>{const o=[],pt=half.map(([x,z,y=0])=>[x,y,z]);const c=[0,h,cz],d=[0,-b,cz];for(let i=0;i<pt.length-1;i++){const p=pt[i],r=pt[i+1],m=v=>[-v[0],v[1],v[2]];o.push(...p,...r,...c, ...r,...p,...d, ...m(r),...m(p),...c, ...m(p),...m(r),...d)}return tri(o)};
const B2=(l,c,s,t,tr)=>()=>[[blade(l,c,s,t),'w'],[mv(blade(l*.62,c*.6,s*.54,t*1.7),0,0,-c*.03),'d'],[strip([[0,0,-c*.5],[l*.52,0,-c*.42-s*.5],[l,0,-s]],.022+t*.3),'e'],...(tr?[[strip([[l*.12,t*1.02,c*.24-s*.08],[l*.47,t*.7,-s*.36+c*.1]],.035,.02),'y']]:[])];
const eng=(r)=>()=>[[cyl(.13*r,.16*r,.24*r,10),'d'],[mv(cyl(.175*r,.15*r,.07*r,10),0,0,-.13*r),'k'],[mv(cyl(.12*r,.12*r,.02,10),0,0,-.165*r),'h'],...[0,1,2,3,4].map(i=>[mv(bx(.03*r,.02*r,.2*r),Math.cos(i*1.257+.31)*.155*r,Math.sin(i*1.257+.31)*.155*r,-.02,0,0,i*1.257+.31),'w'])];
const glass=(z=1,h=1)=>[loft([[-.12,.05,.02,.17],[.08,.1,.09*h,.17],[.34,.095,.085*h,.135],[.7*z,.03,.02,.07]]),'g'];
const cb0=(w,h,l)=>loft([[-l/2,w/2,h/2,0,.84,.92],[l/2,w/2,h/2,0,.84,.92]]),ico0=r=>new T.IcosahedronGeometry(r,0);
const K={
 // 1 偵察艇：粗獷的短艇，外露的管線和大引擎
 s0:()=>[[loft([[-.72,.2,.17],[-.35,.26,.2],[.2,.24,.18],[.62,.15,.12,-.02],[1.02,.05,.045,-.06]]),'w'],[loft([[-.5,.13,.08,-.14],[.1,.15,.08,-.15],[.6,.08,.04,-.11]]),'d'],[mv(bx(.42,.05,.12),0,.12,-.42),'y'],[mv(bx(.06,.07,.5),.23,.07,-.2),'d'],[mv(bx(.06,.07,.5),-.23,.07,-.2),'d'],[mv(bx(.1,.06,.16),.1,.2,-.52),'k'],[mv(bx(.1,.06,.16),-.1,.2,-.52),'k'],glass(.85)],
 w0:B2(.62,.5,.2,.055,1),t0:B2(.42,.32,.26,.035),e0:eng(1.35),
 // 5 突擊翼：乾淨的三角翼戰機
 s1:()=>[[loft([[-.95,.14,.11],[-.4,.22,.16,.01],[.2,.21,.15],[.8,.12,.09,-.03],[1.55,.012,.012,-.1]]),'w'],[loft([[-.4,.13,.06,-.11],[.4,.1,.05,-.11],[1.2,.03,.02,-.1]]),'d'],[strip([[.066,-.07,1.2],[.13,-.03,.78],[.2,0,.3]],.03,.01),'e'],[strip([[.066,-.07,1.2],[.13,-.03,.78],[.2,0,.3]],.03,.01).scale(-1,1,1),'e'],glass()],
 c1:()=>[[loft([[-.72,.1,.1],[-.3,.13,.13,.01],[.22,.11,.12],[.36,.08,.09,-.01]]),'w'],[mv(loft([[0,.085,.085],[.05,.09,.095]]),0,0,.34),'k'],[mv(bx(.01,.02,.5),.128,.03,-.14),'e']],
 w1:B2(1.35,1.15,1.0,.06,1),t1:B2(.68,.44,.56,.034),e1:eng(.95),
 // 10 獵隼：扁平的黑色匿蹤機，翅膀往前掠
 s2:()=>[[loft([[-.95,.4,.05],[-.5,.5,.1,.01,.3,.8],[.1,.36,.13,.01,.3,.75],[.7,.17,.085,-.01,.35],[1.75,.012,.01,-.05]]),'w'],[loft([[-.8,.3,.03,-.06],[.1,.24,.05,-.1],[1,.06,.03,-.07]]),'d'],[mv(bx(.62,.045,.05),0,.0,-.96),'h'],[strip([[.02,-.045,1.7],[.175,.0,.7],[.37,.015,.1],[.5,.02,-.5]],.02,.012),'e'],[strip([[.02,-.045,1.7],[.175,.0,.7],[.37,.015,.1],[.5,.02,-.5]],.02,.012).scale(-1,1,1),'e'],[mv(loft([[-.12,.05,.02,.12],[.08,.09,.06,.11],[.34,.08,.055,.09],[.7,.02,.012,.05]]),0,0,.1),'g']],
 w2:()=>[[blade(1.55,.7,-.62,.05),'w'],[mv(blade(.95,.42,-.36,.075),0,0,-.03),'d'],[strip([[0,0,.36],[.78,0,.61],[1.55,0,.63]],.028,.012),'e'],[strip([[.15,.05,-.05],[.8,.035,.2]],.05,.016),'y']],
 t2:B2(.62,.46,.42,.03),c2:B2(.42,.24,.2,.022),g2:()=>[[loft([[-.3,.05,.05],[.3,.045,.045],[.95,.016,.016]]),'d'],[mv(bx(.012,.05,.5),.05,0,.1),'e']],
 // 15 環翼
 s3:()=>[[loft([[-1.35,.07,.07],[-.7,.15,.13],[.1,.17,.14],[.8,.11,.09],[2.1,.01,.01,-.03]]),'w'],[loft([[-.6,.09,.05,-.11],[.5,.08,.05,-.11],[1.5,.02,.02,-.05]]),'d'],[strip([[.03,.0,1.8],[.115,.0,.8],[.172,.0,.1]],.03,.012),'y'],[strip([[.03,.0,1.8],[.115,.0,.8],[.172,.0,.1]],.03,.012).scale(-1,1,1),'y'],[mv(blade(.42,.5,.36,.03),0,.1,-.55,0,0,PI/2),'w'],[mv(glass(1)[0],0,-.035,.1),'g']],
 r3:()=>[0,1,2,3,4,5,6,7].flatMap(i=>{const R0=1.18,sh=(a,b,r0,r1)=>{const s=new T.Shape();s.absarc(0,0,r1,a,b,false);s.absarc(0,0,r0,b,a,true);return s},g=(a,b,r0,r1,d,z)=>new T.ExtrudeGeometry(sh(a,b,r0,r1),{depth:d,bevelEnabled:true,bevelSize:.014,bevelThickness:.02,bevelSegments:1,curveSegments:4}).translate(0,0,z).rotateZ(i*PI/4);return[[g(.05,.72,R0-.06,R0+.1,.3,-.15),'w'],[g(.16,.6,R0+.1,R0+.15,.16,-.08),i%2?'y':'d']]}).concat([[new T.TorusGeometry(1.09,.022,4,64),'h'],[new T.TorusGeometry(1.2,.03,4,64),'e']]),
 o3:()=>[[new T.TorusGeometry(.72,.028,4,48),'y'],[new T.TorusGeometry(.67,.014,4,48),'e'],...[0,1,2].map(i=>[mv(blade(.34,.16,.12,.03),.7,0,0,PI/2,0,0).rotateZ(i*2.094),'w'])],
 b3:()=>[[blade(1.02,.34,.1,.05),'w'],[strip([[.1,.045,.08],[.95,.02,0]],.04,.012),'y']],
 w3:()=>[[fire(1.5,.34,.3),'f']],e3:eng(.95),t3:B2(.62,.3,.34,.03,1),
 // 20 不死鳥
 s4:()=>[[loft([[-.95,.05,.05,.02],[-.45,.17,.15,.01],[.1,.29,.23,.0],[.5,.2,.18,.06],[.78,.12,.13,.17]]),'w'],[loft([[-.3,.17,.08,-.17],[.2,.2,.1,-.19],[.55,.1,.07,-.1]]),'y'],[loft([[.68,.11,.1,.2],[.86,.155,.125,.24],[1.06,.115,.085,.215],[1.2,.06,.05,.17]]),'w'],[loft([[1.12,.065,.05,.19],[1.32,.04,.035,.15],[1.5,.008,.012,.045]]),'y'],...[1,-1].flatMap(d=>[[mv(bx(.09,.035,.03),d*.125,.265,1.0,0,d*.75,d*.35),'h'],[mv(blade(.62,.13,.3,.025),d*.06,.31,.84,0,PI/2-d*.22,d*.0).rotateX(-.0),'y']]),[mv(blade(.8,.17,.3,.03),0,.34,.9,0,PI/2,0),'y'],[mv(new T.OctahedronGeometry(.12).scale(1,.8,1.5),0,-.2,.36),'h'],[mv(cb0(.2,.05,.6),0,.2,-.02),'d']],
 a4:()=>[[blade(1.15,.46,-.28,.1),'w'],[mv(blade(1.0,.2,-.24,.13),0,.0,.1),'y'],[strip([[.1,.09,-.02],[1.0,.03,.24]],.03,.014),'e']],
 h4:()=>[[blade(1.35,.36,.42,.075),'w'],[mv(blade(1.2,.14,.36,.1),0,0,.08),'y'],[mv(ico0(.11),0,0,.02),'d']],
 c4:()=>[[blade(.86,.36,.3,.045),'w'],[mv(blade(.6,.2,.2,.07),0,0,0),'d'],[strip([[0,0,-.18],[.45,0,-.3],[.86,0,-.3]],.04,.014),'e']],
 f4:()=>[[fire(2.0,.62,.35,.12),'f'],[mv(fire(1.5,.3,.25,.1),0,.02,0),'f']],
 q4:()=>[[fire(2.7,.36,.3,-.12),'f'],[blade(.8,.2,.12,.03),'w'],[mv(blade(.6,.08,.08,.045),0,0,0),'y']],e4:eng(.62),
...(()=>{const cb=(w,h,l,x=0,y=0,z=0)=>mv(loft([[-l/2,w/2,h/2,0,.84,.92],[l/2,w/2,h/2,0,.84,.92]]),x,y,z),cy6=(a,b,h,y,zs=1.25)=>new T.CylinderGeometry(a,b,h,6).rotateY(PI/6).scale(1,1,zs).translate(0,y,0),ear=(r,h)=>new T.ConeGeometry(r,h,4).rotateY(PI/4).scale(1,1,.55),ico=r=>new T.IcosahedronGeometry(r,1),tor=(r,w,n,a=PI*2)=>new T.TorusGeometry(r,w,4,n,a);
 const head=(z,s,e)=>[[loft([[z-.2*s,.13*s,.12*s,.1,.7,.8],[z-.08*s,.225*s,.18*s,.1,.62,.86],[z+.1*s,.225*s,.175*s,.095,.6,.88],[z+.2*s,.15*s,.11*s,.075,.6,.85]]),'w'],[mv(cb(.15*s,.085*s,.1*s),0,.1-.065*s,z+.215*s),'d'],[mv(bx(.04*s,.022*s,.02*s),0,.1-.025*s,z+.265*s),'y'],...[1,-1].flatMap(d=>[[mv(bx(.1*s,.042*s,.03*s),d*.1*s,.1+.035*s,z+.19*s,0,d*.5,d*.3),'h'],[mv(ear(.12*s,e),d*.14*s,.1+.13*s+e*.4,z-.04*s,-.1,0,-d*.22),'w'],[mv(ear(.07*s,e*.7),d*.137*s,.1+.12*s+e*.34,z+.005*s,-.1,0,-d*.22),'e']])];
 const limb=(p,r)=>p.slice(1).map((b,i)=>{const a=p[i],d=V(b[0]-a[0],b[1]-a[1],b[2]-a[2]),l=d.length(),g=new T.CylinderGeometry(r[i],r[i+1],l,6).rotateX(-PI/2).translate(0,0,l/2);const m=new T.Matrix4().lookAt(V(0,0,0),d.clone().negate(),V(0,1,0));return g.applyMatrix4(m).translate(...a)});
 return{
 // 夜貓號
 'ca0':()=>[[loft([[-.72,.17,.17],[-.35,.29,.25],[.2,.31,.27],[.58,.2,.18,-.02]]),'w'],[loft([[-.4,.18,.1,-.2],[.35,.17,.09,-.2]]),'d'],[mv(bx(.3,.03,.26),.06,.262,-.2),'y'],[mv(bx(.03,.2,.3),.3,.02,.02),'y'],...[1,-1].flatMap(d=>[[mv(ico(.1),d*.14,.05,.52),'e'],[mv(bx(.022,.13,.03),d*.145,.05,.61),'k'],[mv(tor(.115,.022,10),d*.14,.05,.54),'d'],[mv(ear(.13,.3),d*.17,.36,.2,-.1,0,-d*.2),'w'],[mv(ear(.075,.2),d*.17,.345,.245,-.1,0,-d*.2),'e']]),[mv(bx(.05,.03,.04),0,-.03,.62),'y']],
 'cf0':B2(.42,.34,.24,.04,1),
 'y':()=>[[loft([[-.15,.05,.05],[.15,.06,.06]]),'d'],[mv(bx(.014,.016,.2),0,.058,0),'e']],'yt':()=>[[new T.OctahedronGeometry(.075).scale(.8,.8,1.5),'h']],
 'ca1':()=>[[loft([[-1.05,.07,.07],[-.4,.15,.13],[.3,.16,.13],[.72,.1,.1,.03]]),'w'],[loft([[-.3,.09,.06,-.12],[.4,.08,.05,-.12]]),'d'],...head(.82,1.15,.34),[mv(new T.CylinderGeometry(.03,.05,.16,6),0,.2,-.2),'d'],[mv(new T.CylinderGeometry(.36,.3,.05,12),0,.3,-.2),'w'],[mv(tor(.3,.014,24).rotateX(PI/2),0,.332,-.2),'e'],[mv(new T.OctahedronGeometry(.05),0,.37,-.2),'h']],
 'cw1':B2(.72,.46,.16,.05,1),'cv1':B2(1.0,.34,.62,.034),
 'ca2':()=>[[loft([[-1.2,.12,.1],[-.8,.27,.2,.03],[-.2,.2,.15,0],[.35,.29,.21,.04],[.72,.14,.13,.08]]),'w'],[loft([[-.7,.14,.06,-.15],[.4,.15,.06,-.15]]),'d'],...head(.92,1.65,.26),[strip([[.12,.2,.3],[.09,.13,-.2],[.12,.2,-.8]],.02,.012),'e'],[strip([[.12,.2,.3],[.09,.13,-.2],[.12,.2,-.8]],.02,.012).scale(-1,1,1),'e'],[mv(blade(.3,.4,.3,.03),0,.2,.2,0,0,PI/2),'y'],[mv(blade(.26,.34,.26,.03),0,.15,-.4,0,0,PI/2),'y']],
 'cl2':()=>[...limb([[0,0,0],[.2,-.12,.22],[.18,-.3,.74]],[.13,.1,.075]).map(g=>[g,'w']),[mv(cb(.2,.11,.26),.18,-.32,.84),'d'],...[-1,0,1].map(i=>[mv(blade(.26,.05,.04,.014),.18+i*.065,-.35,.95,0,-PI/2,0),'h'])],
 'ck2':()=>[...limb([[0,0,0],[.16,-.12,.1],[.16,-.2,-.5]],[.17,.12,.09]).map(g=>[g,'w']),[mv(cyl(.1,.12,.14,8),.16,-.21,-.55),'d'],[mv(cyl(.085,.085,.02,8),.16,-.21,-.63),'h']],
 'ca3':()=>[[plate([[0,1.2,-.1],[.34,1.02,-.05],[.8,.42,0],[1.02,-.12,.0],[1.36,-1.3,.1],[.7,-.5,.05],[.4,-.34,.04],[0,-.42,.02]],.2,.26,.16),'w'],[mv(plate([[0,.62],[.3,.42],[.42,.0],[.26,-.3],[0,-.36]],.1,.13,.0),0,.155,0),'d'],...[1,-1].flatMap(d=>[[tri((d>0?[[.17,.2,.6],[.62,.135,.36],[.36,.21,.27],[.17,.2,.6],[.36,.21,.27],[.2,.225,.42]]:[[-.17,.2,.6],[-.36,.21,.27],[-.62,.135,.36],[-.17,.2,.6],[-.2,.225,.42],[-.36,.21,.27]]).flat()),'h'],[tri((d>0?[[.86,.075,-.1],[1.24,.115,-1.05],[.76,.085,-.45]]:[[-.86,.075,-.1],[-.76,.085,-.45],[-1.24,.115,-1.05]]).flat()),'e']]),[mv(new T.OctahedronGeometry(.07).scale(1.2,.6,.9),0,.035,.98),'e'],[strip([[.0,-.08,1.19],[.34,-.04,1.0],[.8,.0,.4],[1.02,.0,-.14]].reverse(),.03,.012),'y'],[strip([[.0,-.08,1.19],[.34,-.04,1.0],[.8,.0,.4],[1.02,.0,-.14]].reverse(),.03,.012).scale(-1,1,1),'y']],
 'cy3':()=>[[blade(.8,.04,-.1,.012),'e']],'cq3':()=>[[fire(3.0,.42,.5,.7),'f'],[mv(fire(2.4,.2,.4,.6),0,.02,0),'f']],
 'cw3':()=>[[blade(1.2,.42,.7,.03),'p'],[strip([[0,0,.21],[.6,0,-.08],[1.2,0,-.7]],.022,.012),'e'],[mv(blade(.55,.2,.26,.045),0,0,.05),'w']],
 'ca4':()=>[[loft([[-1.15,.14,.14,.02],[-.8,.3,.27,.05],[-.2,.25,.22,.02],[.3,.38,.33,.08],[.62,.3,.28,.2]]),'w'],[loft([[-.7,.16,.06,-.2],[.4,.2,.07,-.23]]),'d'],...head(1.0,2.1,.36).map(([g,m])=>[g.translate(0,.12,0),m]),
  [mv(plate([[0,.5],[.13,.36],[.2,.08],[.1,-.1],[0,-.12]],.12,.05,0),0,.5,.92,.5),'y'],...[1,-1].flatMap(d=>[[mv(blade(.5,.42,.36,.09),d*.24,.28,.36,0,d>0?.5:PI-.5,0),'y'],[mv(ico0(.05),d*.33,.3,.36),'h'],[mv(blade(.34,.3,.24,.06),d*.2,.2,-.68,0,d>0?.6:PI-.6,0),'y']]),[mv(new T.OctahedronGeometry(.1).scale(1,1.3,.8),0,-.1,.72),'h'],...[[-.85,.33,.16],[-.5,.3,-.1],[-.15,.26,.13],[.15,.4,-.12]].flatMap((a,i,l)=>[[mv(new T.OctahedronGeometry(.036),a[2],a[1]+.0,a[0]),'h'],...(i?limb([[l[i-1][2],l[i-1][1],l[i-1][0]],[a[2],a[1],a[0]]],[.008,.008]).map(g=>[g,'e']):[])])],
 'cf4':()=>[[fire(1.35,.5,.2,.1),'f'],[mv(fire(1.0,.26,.12,.1),0,.02,0),'f']],'cq4':()=>[[fire(2.6,.5,.4,1.2),'f'],[mv(fire(2.0,.24,.3,1.0),0,.02,0),'f']],'cp4':()=>[[fire(.8,.26,.1,.05),'f']],
 'cl4':()=>[...limb([[0,0,0],[.12,-.2,.3],[.08,-.16,.78],[.08,-.1,1.05]],[.15,.115,.08,.075]).map(g=>[g,'w']),[mv(cb(.2,.12,.24),.08,-.09,1.12),'d'],[mv(new T.OctahedronGeometry(.03),.18,-.14,.3),'h'],[mv(new T.OctahedronGeometry(.024),.13,-.1,.78),'h'],...[-1,0,1].map(i=>[mv(blade(.13,.04,.02,.012),.08+i*.06,-.12,1.22,0,-PI/2,0),'e'])],
 'ck4':()=>[...limb([[0,0,0],[.14,-.18,-.12],[.1,-.1,-.62],[.1,-.2,-1.0]],[.2,.15,.09,.07]).map(g=>[g,'w']),[mv(cb(.18,.11,.24),.1,-.22,-1.08),'d'],[mv(new T.OctahedronGeometry(.032),.26,-.12,-.1),'h'],[mv(new T.OctahedronGeometry(.024),.17,-.06,-.6),'h']],
 'cm4':()=>[[blade(1.05,.26,.4,.016),'p'],[strip([[0,0,.13],[.52,0,-.04],[1.05,0,-.4]],.016,.008),'e']],
 'y4':()=>[[loft([[-.2,.08,.08],[.2,.095,.095]]),'w'],[mv(new T.OctahedronGeometry(.03),0,.1,0),'h']],
 // 老黃號
 'ga0':()=>[[cb(.62,.3,1.7),'d'],[cb(.68,.12,1.74,0,.12),'w'],[loft([[.84,.3,.14],[1.12,.16,.07]]),'w'],[cb(.42,.26,.34,0,.3,.62),'w'],[mv(bx(.34,.11,.03),0,.33,.8),'g'],[mv(bx(.3,.025,.03),0,.45,.76),'e'],[mv(bx(.05,.5,.05),.24,.42,.36),'d'],[mv(bx(.04,.04,.7),.24,.66,.05),'y'],[mv(bx(.012,.26,.012),.24,.52,-.26),'k'],[mv(bx(.7,.05,.06),0,.02,-.86),'y']],
 'gb':()=>[[cb(.29,.26,.42),'y'],...[-.12,0,.12].map(z=>[mv(bx(.3,.27,.025),0,0,z),'d'])],'gc':()=>[[cb(.29,.26,.42),'w'],...[-.12,0,.12].map(z=>[mv(bx(.3,.27,.025),0,0,z),'d'])],'gd':()=>[[cb(.6,.24,.42),'d'],[mv(bx(.5,.02,.03),0,.13,.1),'e'],[mv(bx(.62,.05,.08),0,0,0),'y']],
 'ga1':()=>[[loft([[-1,.36,.2],[-.5,.5,.27],[.2,.46,.24],[.8,.26,.14,-.03],[1.2,.12,.05,-.06]]),'w'],[loft([[-.8,.26,.1,-.24],[.5,.22,.08,-.2]]),'d'],[cb(.4,.14,.5,0,.29,-.1),'d'],[mv(bx(.3,.05,.03),0,.31,.17),'h'],[mv(bx(.03,.02,.9),.3,.225,-.1),'e'],[mv(bx(.03,.02,.9),-.3,.225,-.1),'e'],[mv(bx(.5,.03,.1),0,.255,-.62),'y']],
 'gp1':()=>[[cb(.24,.34,1.0),'w'],[mv(cb(.27,.2,.36),0,0,.1),'d'],[mv(bx(.02,.05,.6),.125,.05,0),'e'],[loft([[.5,.1,.14],[.72,.05,.06]]),'y']],'gt1':()=>[[cyl(.09,.11,.08,8).rotateX(-PI/2),'d'],[mv(cyl(.022,.026,.42,6),0,.04,.24),'k'],[mv(cb(.15,.1,.18),0,.06,0),'w']],
 'ga2':()=>[[loft([[-.7,.3,.26],[-.2,.42,.34],[.4,.42,.34],[.72,.34,.27]]),'w'],[mv(cb(.94,.5,.16),0,-.02,.82),'d'],...[-.36,-.12,.12,.36].map((x,i)=>[mv(bx(.1,.5,.03),x,-.02,.91,0,0,.35),i%2?'k':'y']),[cb(.46,.24,.36,0,.42,.1),'d'],[mv(bx(.36,.09,.03),0,.45,.285),'g'],[mv(bx(.5,.03,.06),0,.56,.1),'e'],[mv(cyl(.07,.09,.3,8).rotateX(-PI/2),.26,.42,-.3),'k'],[mv(cyl(.07,.09,.3,8).rotateX(-PI/2),-.26,.42,-.3),'k']],
 'gk2':()=>[...limb([[0,0,0],[.34,.05,.3],[.2,0,.95]],[.12,.1,.08]).map(g=>[g,'d']),[mv(ico(.12),.34,.05,.3),'y'],[mv(blade(.5,.2,.1,.05),.2,0,.95,0,-PI/2+.35),'w'],[mv(blade(.36,.16,-.08,.05),.2,-.02,.95,0,-PI/2-.55),'w'],[mv(ico(.04),.34,.17,.3),'h']],
 'ga3':()=>[[cb(1.3,.24,.42,0,.02,-1.05),'w'],[cb(.5,.24,.3,0,.24,-1.05),'d'],[mv(bx(.4,.06,.03),0,.27,-.89),'h'],[mv(bx(1.0,.03,.05),0,.16,-.86),'e']],
 'gr3':()=>[[cb(.2,.26,2.5),'w'],[mv(cb(.23,.12,1.5),0,-.1,.1),'d'],...[-.8,-.4,0,.4,.8].map(z=>[mv(bx(.03,.04,.16),-.1,.08,z),'e']),[loft([[1.24,.09,.12],[1.6,.03,.03]]),'y'],[mv(bx(.06,.05,2.2),0,.15,0),'y']],
 'go3':()=>[[mv(tor(.66,.05,12,PI),0,0,0),'w'],[mv(tor(.6,.014,18,PI),0,0,.0),'e'],[mv(cb(.16,.12,.16),0,.66,0),'y'],[mv(bx(.015,.22,.015),0,.5,0),'k']],
 'gs3':()=>[[loft([[-.5,.12,.1],[.1,.13,.1],[.62,.02,.02]]),'d'],[mv(blade(.36,.28,.26,.03),.1,0,-.1),'w'],[mv(blade(.36,.28,.26,.03),.1,0,-.1).rotateZ(PI),'w'],[mv(cyl(.07,.08,.08,8),0,0,-.52),'h']],
 'ga4':()=>[[cy6(1.0,.92,.18,0),'w'],[cy6(1.03,1.03,.035,.0),'e'],[cy6(.9,.35,.34,-.26),'d'],[cy6(.3,.02,.42,-.62),'d'],[mv(new T.OctahedronGeometry(.13),0,-.88,0),'h'],[cy6(.98,.98,.04,.11),'y']],
 'gx4':()=>[[cy6(.66,.72,.26,0),'w'],[cy6(.735,.735,.028,.0),'e'],[cy6(.7,.7,.04,.14),'y']],'gy4':()=>[[cy6(.4,.46,.3,0),'d'],[cy6(.44,.44,.025,.06),'e'],[mv(cb(.2,.6,.2),0,.42,-.05),'w'],[mv(ear(.12,.5),0,.95,-.05),'y'],[mv(new T.OctahedronGeometry(.07),0,1.24,-.05),'h'],[mv(bx(.16,.05,.02),0,.5,.06),'h']],
 'gw4':()=>[[cb(.16,.5,.16,0,.2),'w'],[cb(.21,.08,.21,0,.46),'d'],[mv(ear(.11,.26),0,.62,0),'y'],[mv(bx(.06,.16,.012),0,.28,.085),'e']],'gn4':()=>[[mv(cb(.2,.18,.34),0,0,0),'d'],[mv(cyl(.04,.05,.8,8),.05,.02,.5),'w'],[mv(cyl(.04,.05,.8,8),-.05,.02,.5),'w'],[mv(cyl(.03,.03,.02,8),.05,.02,.91),'h'],[mv(cyl(.03,.03,.02,8),-.05,.02,.91),'h']],
 'gz4':()=>[[tor(1.62,.016,6).rotateX(PI/2).scale(1,1,1.15),'e'],...[0,1,2,3,4,5].map(i=>[mv(new T.OctahedronGeometry(.08),Math.cos(i*PI/3)*1.62,0,Math.sin(i*PI/3)*1.62*1.15),'y'])]}})(),
 n:()=>[[mv(bx(.05,.014,.075),0,0,0),'n']],l:()=>[[mv(bx(.05,.018,.075),0,0,0),'e']]};
const kc={},kit=k=>kc[k]??=K[k]();

let NZ=[[.215,-.1,.12],[.17,-.42,.13],[.12,-.35,.12],[.165,-.55,-9],[.175,-.32,.1]];
// ---- 五艘完全不同的船：id → [形狀, 位置, 旋轉, 大小, 是不是翅膀]
function form(k){if(who)return(who<2?cat:cargo)(k);const p={},a=(id,g,q,r=[0,0,0],s=1,w=0)=>p[id]=[g,q,r,[s,s,s],w],b=(id,g,x,y,z,ry=0,rz=0,s=1,w=1,rx=0)=>{p[id+'R']=[g,[x,y,z],[rx,ry,rz],[s,s,s],w];p[id+'L']=[g,[-x,y,z],[rx,-ry,-rz],[-s,s,s],w]};
 a('s','s'+k,[0,0,0]);
 if(k===0){b('w','w0',.2,-.03,-.15,.1,-.2);b('t','t0',.14,.12,-.5,.1,.95);a('e','e0',[0,0,-.84])}
 if(k===1){b('c','c1',.31,-.03,-.2,0,0,1,0);b('w','w1',.36,-.02,-.22,0,.06);b('t','t1',.22,.12,-.72,.05,1.05);b('e','e1',.31,-.03,-1.0,0,0,1,0)}
 if(k===2){b('w','w2',.4,.0,-.42,0,.05);b('t','t2',.32,.05,-.75,.12,.7);b('c','c2',.2,.0,.62,.12,-.08);b('g','g2',.34,-.09,.25,0,0,1,0)}
 if(k===3){a('r','r3',[0,0,-.35]);a('o','o3',[0,0,-1.0]);for(let i=0;i<2;i++)b('b'+i,'b3',.12,i?-.05:.05,-.3,0,i?-.62:.62,1,1);b('t','t3',.1,.0,1.0,.1,.0);for(let i=0;i<3;i++)b('w'+i,'w3',[1.02,.55,1.02][i],[.55,1.02,-.55][i],-.5,1.45,0,1-i*.0);a('e','e3',[0,0,-1.42])}
 if(k===4){b('a','a4',.2,.1,.18,.0,.72);b('h','h4',1.06,.85,.45,.05,.5);for(let i=0;i<7;i++){const u=i/6,x=u<.45?.27+u*1.75:1.06+(u-.45)*1.95,y=u<.45?.16+u*1.55:.86+(u-.45)*1.08,z=u<.45?.05+u*.62:.33-(u-.45)*.6;b('f'+i,'f4',x,y-.03,z,1.32-u*.8,.32+u*.1,1.0+u*.35)}for(let i=0;i<5;i++){const u=i/4,x=u<.45?.28+u*1.72:1.05+(u-.45)*1.8,y=u<.45?.17+u*1.52:.85+(u-.45)*1.0,z=u<.45?.06+u*.62:.34-(u-.45)*.5;b('c'+i,'c4',x,y+.015*i,z,1.3-u*.8,.4,.8+u*.2)}a('q9','q4',[0,.02,-.75],[0,PI/2,0],1.15,0);b('q0','q4',.06,.0,-.72,1.32,0,.95)}
 const n=NZ[k];for(let i=0;i<4;i++)p['n'+i]=['n',k===4?[0,.232-i*.012,.16-i*.12]:k===3?[0,.155+i*.0,-.0]:[0,n[0]-(k===4?i*.028:0),n[1]-i*n[2]],[0,0,0],[k===2?1.5:1,1,1],0];if(k===3)for(let i=0;i<4;i++)p['n'+i][1]=[0,.148-i*.006,.22-i*.1];return p}
const mkf=()=>{const p={};return{p,a:(id,g,q,r=[0,0,0],s=1,w=0)=>p[id]=[g,q,r,[s,s,s],w],b:(id,g,x,y,z,ry=0,rz=0,s=1,w=1,rx=0)=>{p[id+'R']=[g,[x,y,z],[rx,ry,rz],[s,s,s],w];p[id+'L']=[g,[-x,y,z],[rx,-ry,-rz],[-s,s,s],w]}}},nl=(p,n,sx=1)=>{for(let i=0;i<4;i++)p['n'+i]=['n',[n[3]?(i-1.5)*n[3]:0,n[0],n[1]-(n[3]?0:i*n[2])],[0,0,0],[sx,1,1],0]};
// 尾巴：一節一節接起來
const tail=(a,id,n,x,y,z,len,up,out,g='y',s=1)=>{for(let i=0;i<n;i++){const u=i/(n-1),an=up*u*u,q=[x+out*u*u,y+Math.sin(an)*len*u*.9,z-len*u*(1-.35*u*Math.min(1,up))];a(id+i,i===n-1&&g==='y'?'yt':g,q,[an*.9,-out*u*1.2,0],s*(1-u*.35))}};
function cat(k){const{p,a,b}=mkf();a('s','ca'+k,[0,0,0]);
 if(k===0){b('w','cf0',.26,-.08,-.25,.1,-.25);a('e','e0',[0,-.02,-.86],[0,0,0],.95);tail(a,'y',6,0,.16,-.72,.95,.75,.12)}
 if(k===1){b('w','cw1',.13,.03,.05,.05,.42);b('v','cv1',.77,.33,-.02,.1,-.2);b('e','e1',.17,-.06,-.72,0,0,.75,0);tail(a,'y',8,0,.02,-1.1,1.15,.3,.1,'y',.85)}
 if(k===2){b('l','cl2',.24,-.02,.38,0,0,1);b('k','ck2',.22,-.02,-.75,0,0,1);tail(a,'y',9,0,.08,-1.25,1.35,.7,.25)}
 if(k===3){for(let i=0;i<3;i++)b('w'+i,'cy3',.5-i*.0,.06+i*.012,.78-i*.13,-.35+i*.3,.12+i*.03,1.1-i*.08);b('q','cq3',.24,.04,-.42,1.32,0,1);b('e','e1',.24,.02,-.42,0,0,.9,0)}
 if(k===4){b('l','cl4',.26,-.04,.42,0,0,1.18);b('k','ck4',.2,-.02,-.8,0,0,1.15);for(let i=0;i<6;i++){const t=.1+i*.36;b('m'+i,'cf4',.2*Math.cos(t-.5)+.1,.24+Math.sin(t-.5)*.26,.6,1.0,(1.25-t)*.95,1.12-Math.abs(i-1.5)*.1)}a('m9','cf4',[0,.5,.58],[0,PI/2,.45],1.25,0);a('q9','cq4',[0,.1,-1.1],[0,PI/2,0],1,0);b('p','cp4',.38,-.14,.75,1.45,0,1);b('v','cp4',.33,-.2,-1.7,1.5,0,1.1)}
 nl(p,[[.275,.0,.11],[.145,.35,.12],[.17,.05,.1],[.262,.02,.1],[.292,.12,.13]][k]);return p}
function cargo(k){const{p,a,b}=mkf();a('s','ga'+k,[0,0,0]);
 if(k===0){b('c','gb',.155,.32,-.62,0,0,1,2);a('c1','gc',[.155,.32,-.17],[0,0,0],1,2);a('c2','gb',[-.155,.32,-.17],[0,0,0],1,2);a('c3','gd',[0,.57,-.42],[0,0,0],1,2);b('e','eng'.length?'e1':'',.2,-.02,-.98,0,0,1.05,0)}
 if(k===1){b('p','gp1',.62,-.05,-.2,0,0,1,1);b('t','gt1',.2,.33,-.4,0,0,1,2);b('e','e1',.2,.0,-1.08,0,0,1.15,0);b('f','e1',.62,-.05,-.8,0,0,.95,0)}
 if(k===2){b('g','gk2',.4,-.05,.45,0,0,1,1);b('e','e0',.36,-.02,-.78,0,0,1.35,0);b('t','t0',.3,.25,-.45,.1,1.1,1.2)}
 if(k===3){b('r','gr3',.66,0,.1,0,0,1,1);for(let i=0;i<3;i++)a('o'+i,'go3',[0,.1,.85-i*.62],[0,0,0],1,2);a('m','gs3',[0,.13,.1],[0,0,0],1.15,2);b('e','e1',.3,0,-1.32,0,0,1.1,0);b('f','e1',.66,0,-1.24,0,0,.8,0)}
 if(k===4){a('x','gx4',[0,.26,-.05],[0,0,0],1,2);a('y9','gy4',[0,.52,-.1],[0,0,0],1,2);b('w','gw4',.62,.12,.52,0,0,1,2);b('v','gw4',.84,.12,-.1,0,0,1.1,2);b('u','gw4',.6,.12,-.72,0,0,1,2);b('g','gn4',.4,.2,.95,.08,0,1,2);a('g9','gn4',[0,.18,1.1],[0,0,0],1.15,2);a('z','gz4',[0,-.05,0]);b('e','e0',.28,-.18,-1.1,0,0,1,0);b('f','e1',.66,-.12,-.92,0,0,1,0)}
 nl(p,[[.475,.62,0,.07],[.375,-.1,0,.08],[.555,.0,0,.09],[.375,-1.05,0,.1],[.12,1.18,0,.13]][k],k>2?1.5:1.1);return p}
export function flat(w,k){const o=who,oh=TH;who=w;TH=TS[w];const f=form(k),t=TS[w][k];who=o;TH=oh;const P=[],D=[],E=[],m=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler(),v=V(0,0,0),bk=C('#05070a'),z0=C('#000');
 for(const id in f){const[g,p,r,s]=f[id];m.compose(V(...p),q.setFromEuler(e.set(...r)),V(...s));const flip=s[0]*s[1]*s[2]<0;for(const[ge,ma]of kit(g)){const G=ge.index?ge.toNonIndexed():ge,a=G.attributes.position,u=G.attributes.q,lit=/[ehpfn]/.test(ma),c=lit?bk:t[ma].color,em=ma==='h'?t.f1:ma==='e'||ma==='n'?t.ec:ma==='p'?t.ec.clone().multiplyScalar(.3):null;
  for(let i=0;i<a.count;i+=3)for(const j of flip?[0,2,1]:[0,1,2]){v.fromBufferAttribute(a,i+j).applyMatrix4(m);P.push(v.x,v.y,v.z);D.push(c.r,c.g,c.b);let l=em||z0;if(ma==='f'){const x=u?u.getX(i+j):.5;l=t.f.uniforms.b.value.clone().lerp(t.f.uniforms.a.value,Math.min(1,x*1.5)).multiplyScalar(1-x*.8)}else if(!lit&&ma==='g')l=t.ec.clone().multiplyScalar(.18);E.push(l.r,l.g,l.b)}}}
 const G=new T.BufferGeometry();for(const[n,a]of[['position',P],['color',D],['em',E]])G.setAttribute(n,new T.Float32BufferAttribute(a,3));G.computeVertexNormals();return G}
export const NAMES=[['偵察艇','突擊翼','獵隼','環翼','不死鳥'],['夜巡艇','暗影','黑豹','鬼面','星夜'],['舊貨船','裝甲運輸艦','重型拖船','移動船塢','飛行要塞']];
export function boot(H){
const $=i=>document.getElementById('z_'+i),root=document.getElementById('shipv'),cv=$('c'),R=new T.WebGLRenderer({canvas:cv,antialias:false,powerPreference:'high-performance'});
R.localClippingEnabled=true;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
const S=new T.Scene(),cam=new T.PerspectiveCamera(28,1,.1,90);
// ---- 攝影棚反光：幾塊長燈條，金屬才會有俐落的亮邊
{const e=new T.Scene(),b=(c,i,x,y,z,sx,sy,sz)=>{const m=new T.Mesh(new T.BoxGeometry(sx,sy,sz),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i)}));m.position.set(x,y,z);e.add(m)};e.background=new T.Color('#060a12');
b('#dff0ff',9,0,7,0,9,.2,1.6);b('#ffffff',7,5,3,5,.2,5,1.2);b('#35c8ff',9,-7,1,-3,.2,4,7);b('#ff7a3c',4,3,-4,-7,7,1,.2);b('#7f9fff',3,-3,-6,3,8,.2,3);b('#cfe4ff',5,-3,4,7,4,.5,.2);S.environment=new T.PMREMGenerator(R).fromScene(e,.025).texture}
const key=new T.DirectionalLight('#fff4e4',1.7);key.position.set(4,6,5);S.add(key);const rim=new T.DirectionalLight('#38c6ff',2.6);rim.position.set(-5,2,-5);S.add(rim);const r2=new T.DirectionalLight('#ff7440',1.6);r2.position.set(4,-3,-4);S.add(r2);
// ---- 深空背景
const sky=new T.Mesh(new T.IcosahedronGeometry(60,4),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{t:{value:0},b:{value:0}},vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:`varying vec3 p;uniform float t,b;float h(vec3 q){return fract(sin(dot(q,vec3(12.99,78.23,37.72)))*43758.55);}float n(vec3 q){vec3 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){vec3 q=p*3.2;float a=n(q)*.55+n(q*2.3)*.28+n(q*5.1)*.17;float w=smoothstep(.46,.86,a);vec3 c=mix(vec3(.006,.012,.03),vec3(.02,.09,.17),w);c+=vec3(.09,.035,.05)*smoothstep(.5,1.,n(q*.9+7.)*.6+n(q*2.7+3.)*.4)*.6;c*=.75;gl_FragColor=vec4(c*(1.+b),1.);}`}));S.add(sky);{const a=[];for(let i=0;i<500;i++){const v=V(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize().multiplyScalar(55);a.push(v.x,v.y,v.z)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));S.add(new T.Points(g,new T.PointsMaterial({color:'#b9d8ee',size:1.6,sizeAttenuation:false})))}
const ship=new T.Group(),body=new T.Group();S.add(ship);ship.add(body);
const put=(g,p)=>{g.position.set(...p[1]);g.rotation.set(...p[2]);g.scale.set(...p[3])};
const mk=(p,k,o)=>{const g=new T.Group();for(const[q,m]of kit(p[0]))g.add(new T.Mesh(q,o||TH[k][m]));put(g,p);g.userData.p=p;return g};
const load=(k,g,o)=>{const f=form(k),r={};for(const i in f){r[i]=mk(f[i],k,o);g.add(r[i])}return r};
const lights=()=>{for(let i=0;i<4;i++)parts['n'+i].children[0].material=TH[stage][i<lv-AT[stage]||lv>=20?'e':'n']};
// 光門：船從裡面穿過去，出來就是新的一艘
const gate=new T.Group(),gm=new T.MeshBasicMaterial({color:C('#fff',2),transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}),gf=new T.MeshBasicMaterial({color:'#fff',transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide});gate.add(new T.Mesh(new T.RingGeometry(1.36,1.4,6),gm),new T.Mesh(new T.RingGeometry(1.27,1.28,6),gm),new T.Mesh(new T.CircleGeometry(1.27,6),gf));
const bots=[0,1,2].map(()=>{const m=new T.Mesh(new T.OctahedronGeometry(.06),gm);gate.add(m);return m});ship.add(gate);
// 噴焰
const pl=(r,l)=>{const m=new T.Mesh(new T.CylinderGeometry(r,r*.12,l,14,8,true).rotateX(PI/2).translate(0,0,-l/2),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,uniforms:{c0:{value:C('#fff')},c1:{value:C('#fff')},t:{value:0},a:{value:1},l:{value:l}},vertexShader:'varying float z;varying vec3 n,v;uniform float l;void main(){z=-position.z/l;n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}',fragmentShader:'varying float z;varying vec3 n,v;uniform float t,a;uniform vec3 c0,c1;void main(){float f=pow(abs(dot(n,v)),1.4),d=.75+.25*sin(z*26.-t*42.);float k=pow(max(0.,1.-z),1.7)*f*d*a;gl_FragColor=vec4(mix(c0,c1,pow(max(0.,1.-z),4.)*f)*k*2.4,1.);}'}));ship.add(m);return m},J=[0,0,0,0].map(()=>pl(.13,1.5));
const gT=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.3,'#ffffff66');g.addColorStop(1,'#fff0');x.fillStyle=g;x.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();
// 掠過的光絲
const NS=70,sa=new Float32Array(NS*6),ss=[],sG=new T.BufferGeometry();for(let i=0;i<NS;i++){const a=Math.random()*6.28,r=1.3+Math.random()*4;ss.push([Math.cos(a)*r,Math.sin(a)*r*.7,Math.random()*18-9,.6+Math.random()])}sG.setAttribute('position',new T.BufferAttribute(sa,3));const sL=new T.LineSegments(sG,new T.LineBasicMaterial({color:'#8fdcff',transparent:true,opacity:.25,blending:T.AdditiveBlending,depthWrite:false}));sL.frustumCulled=false;ship.add(sL);
// 火花
const NP=220,pp=new Float32Array(NP*3).fill(-99),pv=[],pt=new Float32Array(NP),pG=new T.BufferGeometry();for(let i=0;i<NP;i++)pv.push(V(0,0,0));pG.setAttribute('position',new T.BufferAttribute(pp,3));const pM=new T.Points(pG,new T.PointsMaterial({map:gT,color:new T.Color('#ffc890').multiplyScalar(2),size:.055,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));pM.frustumCulled=false;S.add(pM);let pi=0;
const spark=(q,n,f)=>{for(let k=0;k<n;k++){const i=pi++%NP;pp.set([q.x,q.y,q.z],i*3);pv[i].set(Math.random()-.5,Math.random()-.35,Math.random()-.5).normalize().multiplyScalar(f*(.4+Math.random()*1.2));pt[i]=.25+Math.random()*.4}};
const wave=new T.Mesh(new T.RingGeometry(.95,1,72),new T.MeshBasicMaterial({color:cy.clone().multiplyScalar(2),transparent:true,opacity:0,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending}));ship.add(wave);
// ---- 聲音
const au=()=>H.ac&&H.ac();
const tone=(f,d,t='triangle',v=.1,at=0,to=f,cut=9e3)=>{const c=au();if(!c)return;const o=c.createOscillator(),g=c.createGain(),l=c.createBiquadFilter(),n=c.currentTime+at;l.type='lowpass';l.frequency.value=cut;o.type=t;o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(to,n+d);g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+.01);g.gain.exponentialRampToValueAtTime(.0006,n+d);o.connect(l).connect(g).connect(c.destination);o.start(n);o.stop(n+d+.05)};
const noise=(d,v,f0,f1,at=0)=>{const c=au();if(!c)return;const b=c.createBuffer(1,c.sampleRate*d,c.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;const s=c.createBufferSource(),l=c.createBiquadFilter(),g=c.createGain(),n=c.currentTime+at;s.buffer=b;l.type='bandpass';l.Q.value=1.1;l.frequency.setValueAtTime(f0,n);l.frequency.exponentialRampToValueAtTime(f1,n+d);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.0008,n+d);s.connect(l).connect(g).connect(c.destination);s.start(n)};
const lock=i=>{noise(.09,.16,2600-i*60,700);tone(120+i*5,.1,'square',.06,0,60,900)},boom=()=>{noise(1.4,.5,300,4200);tone(95,1.5,'sawtooth',.2,0,34,500);tone(46,1.8,'sine',.4,0,30);tone(220,1.2,'sawtooth',.05,.05,880,2600)};
// ---- 變形
const eO=x=>1-Math.pow(1-x,4),eI=x=>x*x*x,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),eB=x=>1+2.3*Math.pow(x-1,3)+1.3*Math.pow(x-1,2);
let parts={},stage=0,lv=1,A=null,yaw=.66,pit=.5,vy=0,hold=0,shake=0,fl=0,wv=9,tt=0,jet=1,warp=0,zoom=6,punch=0,dr=null,mvd=0;const v1=V(0,0,0),q1=new T.Quaternion(),e1=new T.Euler();
const ng=new T.Group();let og=new T.Group(),P1=new T.Plane(),P2=new T.Plane();
const fold=(m,p,s,e)=>{if(p[4]===2){const x=cl(e);m.position.set(p[1][0],p[1][1]+(1-e)*.9,p[1][2]);m.rotation.set(...p[2]);m.scale.set(p[3][0]*(.5+.5*x),p[3][1]*(.5+.5*x),p[3][2]*(.5+.5*x));m.visible=x>.02;return}const g=Math.sign(p[1][0]);m.position.set(p[1][0]*(.45+.55*e),p[1][1],p[1][2]-.12*(1-e));m.rotation.set(p[2][0],p[2][1]+g*(1-e)*Math.max(0,1.42-Math.abs(p[2][1])),p[2][2]*e);const z=.45+.55*Math.min(1,e);m.scale.set(p[3][0]*z,p[3][1]*z,p[3][2]*z)};
function morph(k){const g=new T.Group(),n=load(k,g);const W=[...new Set(Object.keys(n).filter(i=>n[i].userData.p[4]).map(i=>i.replace(/[RL]$/,'')))].sort();for(const i in n)if(n[i].userData.p[4])fold(n[i],n[i].userData.p,0,0);body.add(g);TH[stage].pl.length=0;TH[k].pl.length=0;TH[stage].pl.push(P1);TH[k].pl.push(P2);for(const t of[stage,k])for(const m in TH[t])if(TH[t][m].isMaterial)TH[t][m].needsUpdate=true;
 A={k,g,n,W,t:0,t1:.55,d1:1.15,t2:1.85,st:Math.min(.12,.55/W.length),from:stage};A.end=A.t2+W.length*A.st+.42;root.classList.add('go');gm.color.copy(TH[k].ec).multiplyScalar(1.7);gf.color.copy(TH[k].ec);tone(55,1.9,'sawtooth',.14,0,220,700);noise(1.9,.14,180,2600);[0,.12,.24].forEach((x,i)=>tone(880+i*220,.07,'square',.025,x))}
function finish(){const k=A.k;body.remove(og);og=A.g;parts=A.n;for(const i in parts){parts[i].visible=true;put(parts[i],parts[i].userData.p)}for(const t of[A.from,k]){TH[t].pl.length=0;for(const m in TH[t])if(TH[t][m].isMaterial)TH[t][m].needsUpdate=true}stage=k;A=null;gm.opacity=gf.opacity=0;fl=1;wv=0;shake=calm?0:1;punch=1;jet=3.4;warp=1;wave.material.color.copy(TH[k].ec).multiplyScalar(2);pM.material.color.copy(TH[k].f1).multiplyScalar(2);spark(v1.set(0,0,0),120,3.4);boom();root.classList.remove('go');jc();lights();ui();H.done&&H.done(who,k);const t=$('big');t.style.textShadow='0 0 22px #'+TH[k].ec.getHexString();t.innerHTML=`<b>${NM[stage]}</b>`;t.className='on';setTimeout(()=>t.className='',2000)}
const zA=2.1,zB=-2.5,wp=V(0,0,0),wn=V(0,0,0);
function stepA(dt){A.t+=dt;const t=A.t,u=cl((t-A.t1)/A.d1),e=u*u*(3-2*u),z=zA+(zB-zA)*e,on=cl((t-.2)/.35)*(1-cl((t-A.t1-A.d1)/.25));
 gate.position.z=z;gate.rotation.z=t*1.4;gm.opacity=on;gf.opacity=on*.018;gate.scale.setScalar(.6+.4*eO(cl((t-.2)/.4))+(1-on)*.3*(u>.5?1:0));bots.forEach((b,i)=>{const a=i*2.094-t*5;b.position.set(Math.cos(a)*1.38,Math.sin(a)*1.38,0);b.rotation.set(t*6,t*5,0)});
 ship.updateMatrixWorld(true);wn.set(0,0,1).transformDirection(ship.matrixWorld);wp.set(0,0,z).applyMatrix4(ship.matrixWorld);P2.setFromNormalAndCoplanarPoint(wn,wp);P1.copy(P2).negate();
 if(u>0&&u<1)for(let i=0;i<2;i++){const a=Math.random()*6.28,r=.2+Math.random()*.7;v1.set(Math.cos(a)*r,Math.sin(a)*r*.4,z);ship.localToWorld(v1);spark(v1,2,1.3)}
 if(u>0&&!A.h){A.h=1;noise(1.1,.3,3200,300)}
 A.W.forEach((w,j)=>{const x=cl((t-A.t2-j*A.st)/.4),e=eB(x);for(const s of['R','L','']){const m=A.n[w+s];if(m)fold(m,m.userData.p,0,x?e:0)}if(x>=1&&!A['w'+j]){A['w'+j]=1;shake=Math.max(shake,calm?0:.25);lock(j);const m=A.n[w+'R']||A.n[w];m.getWorldPosition(v1);spark(v1,8,1.4)}});if(t>=A.end)finish()}
let JP=[[[0,0,-1.05,1.35]],[[.31,-.03,-1.16,.95],[-.31,-.03,-1.16,.95]],[[.19,0,-1.0,1.05,2.1,.3],[-.19,0,-1.0,1.05,2.1,.3]],[[0,0,-1.57,1.25]],[]];
const J1=[[[0,-.02,-1.02,1.1]],[[.17,-.06,-.85,.75],[-.17,-.06,-.85,.75]],[[.38,-.23,-1.4,.6],[-.38,-.23,-1.4,.6]],[[.24,.02,-.6,.9],[-.24,.02,-.6,.9]],[]],J2=[[[.2,-.02,-1.16,1.05],[-.2,-.02,-1.16,1.05]],[[.2,0,-1.27,1.1],[-.2,0,-1.27,1.1],[.62,-.05,-.96,.9],[-.62,-.05,-.96,.9]],[[.36,-.02,-1.08,1.85],[-.36,-.02,-1.08,1.85]],[[.3,0,-1.5,1.05],[-.3,0,-1.5,1.05],[.66,0,-1.38,.75],[-.66,0,-1.38,.75]],[[.28,-.18,-1.32,1.35],[-.28,-.18,-1.32,1.35],[.66,-.12,-1.08,.95],[-.66,-.12,-1.08,.95]]];
const jc=()=>J.forEach(m=>{m.material.uniforms.c0.value.copy(TH[stage].f0);m.material.uniforms.c1.value.copy(TH[stage].f1)});
// ---- 下一階段剪影
const S2=new T.Scene(),c2=new T.PerspectiveCamera(28,1,.1,30),sil=new T.Group();S2.add(sil);const slm=new T.MeshBasicMaterial({color:'#02060a',side:T.DoubleSide}),x2=$('n').getContext('2d'),rt=new T.WebGLRenderTarget(240,240,{samples:4});
let NM=['偵察艇','突擊翼','獵隼','環翼','不死鳥'];const AT=[1,5,10,15,20],EF=0;let CZ=[6,8.4,8.8,9.6,13.4],PT=[.52,.55,.66,.36,.5],YW=[.66,.66,.66,.86,.5];
function next(){sil.clear();if(stage>3)return;load(stage+1,sil,slm);sil.rotation.set(PT[stage+1],YW[stage+1],-.1);c2.position.set(0,.2,CZ[stage+1]*.92);c2.lookAt(0,0,0);R.setRenderTarget(rt);R.setClearColor(0,0);R.clear();R.render(S2,c2);const b=new Uint8Array(230400);R.readRenderTargetPixels(rt,0,0,240,240,b);R.setRenderTarget(null);const d=x2.createImageData(240,240);for(let y=0;y<240;y++)d.data.set(b.subarray((239-y)*960,(240-y)*960),y*960);x2.putImageData(d,0,0)}
const cost=l=>H.cost(l);
function ui(){const d=H.info(who);$('nn').textContent=d.n;$('lv').textContent=lv+' 級';$('nm').textContent=NM[stage];$('sv').textContent=d.sv(stage);$('pt').textContent=d.pt.toLocaleString('en-US');const u=$('up'),nx=AT[stage+1],c=cost(lv),ok=d.pt>=c;u.disabled=lv>=20||!ok;u.innerHTML=lv>=20?'滿級了':`${AT.includes(lv+1)?'升級，變形':'升級'}<small>${ok?`零件 ${c}`:`零件 ${d.pt} / ${c}`}</small>`;$('nx').style.visibility=nx?'visible':'hidden';$('nt').textContent=nx?`${nx} 級變形`:'';$('no').innerHTML=d.next(lv,stage);root.querySelectorAll('[data-s]').forEach(b=>{b.hidden=!d.has[+b.dataset.s];b.setAttribute('aria-pressed',+b.dataset.s===who)});next()}
let mini=0;$('up').onclick=()=>{if(A||lv>=20||!H.up(who))return;lv++;const k=AT.indexOf(lv);if(k>0){morph(k);$('up').innerHTML='變形中<small>點一下船可以跳過</small>'}else{mini=1;lights();punch=.7;jet=1.9;lock(2);tone(330,.25,'triangle',.07,.05,660);spark(v1.set(0,.1,0),26,2);ui()}};
const DT=[[T0,NZ,JP,NM,CZ,PT,YW],[T1,0,J1,['夜巡艇','暗影','黑豹','鬼面','星夜'],[5.6,8.2,8,9.2,8.4],[.4,.6,.42,.86,.3],[.55,.62,.58,.4,.6]],[T2,0,J2,['舊貨船','裝甲運輸艦','重型拖船','移動船塢','飛行要塞'],[6.4,7.4,7.6,8.6,9.6],[.5,.55,.5,.62,.42],[.72,.68,.7,.66,.6]]],LV=[1,1,1];
const pickS=(w,l)=>{if(A)finish();body.remove(og);who=w;const d=DT[w];TH=d[0];JP=d[2];NM=d[3];CZ=d[4];PT=d[5];YW=d[6];lv=l;stage=AT.filter(x=>x<=lv).length-1;og=new T.Group();body.add(og);parts=load(stage,og);jc();lights();ui();fl=.35;punch=.6;yaw=YW[stage]-.5};
root.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const w=+b.dataset.s;if(A||w===who)return;pickS(w,H.info(w).lv)});
cv.onpointerdown=e=>{dr=[e.clientX,e.clientY];mvd=0;cv.setPointerCapture(e.pointerId)};cv.onpointermove=e=>{if(!dr)return;const x=e.clientX-dr[0],y=e.clientY-dr[1];mvd+=Math.abs(x)+Math.abs(y);yaw+=x*.009;pit=cl(pit+y*.006,-.9,1.3);vy=x*.009;dr=[e.clientX,e.clientY]};cv.onpointerup=cv.onpointercancel=()=>{if(dr&&mvd<8&&A&&A.t>.3){A.t=99;stepA(0)}dr=null;hold=3.5};
const comp=new EffectComposer(R,new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:4})),bl=new UnrealBloomPass(new T.Vector2(256,256),.42,.42,1.15);comp.addPass(new RenderPass(S,cam));comp.addPass(bl);comp.addPass(new OutputPass());
function size(){const w=cv.clientWidth,h=cv.clientHeight,d=Math.min(2,devicePixelRatio||1);R.setPixelRatio(d);R.setSize(w,h,false);comp.setPixelRatio(d);comp.setSize(w,h);bl.setSize(w*d/2,h*d/2);cam.aspect=w/h;cam.updateProjectionMatrix()}
const LY=()=>{const k=A?A.k:stage,w=who?who===1?(k===3?.45:.2):-.3:k===4?.75:-.3;return ly+=(w-ly)*.06};let ly=-.3;function tick(dt){tt+=dt;FT.value=tt;if(A)stepA(dt);const s0=calm?0:1;
 if(!dr){yaw+=vy;vy*=.92;hold-=dt;if(A||hold<0){let y=A?.78-Math.sin(cl(A.t/A.end)*PI)*1.15*s0:YW[stage]+Math.sin(tt*.4)*.16*s0,p=A?.1+cl(A.t/A.end)*.1:PT[stage]+Math.sin(tt*.31)*.05*s0,d=(y-yaw)%6.2832;if(d>PI)d-=6.2832;if(d<-PI)d+=6.2832;yaw+=d*Math.min(1,dt*(A?4:2));pit+=(p-pit)*Math.min(1,dt*2.4)}}
 punch=Math.max(0,punch-dt*3);shake=Math.max(0,shake-dt*2);fl=Math.max(0,fl-dt*1.9);wv+=dt;jet+=(1-jet)*Math.min(1,dt*1.5);warp=Math.max(0,warp-dt*.55);mini=Math.max(0,mini-dt*2);
 ship.rotation.set(pit,yaw,-.1+Math.sin(tt*.8)*.06*s0);ship.position.y=.05+Math.sin(tt*1.2)*.035*s0;body.scale.setScalar(1+punch*.05);
 if(!A&&who===1)for(const i in parts)if(/^[yu]\d/.test(i)){const n=+i.slice(1),p=parts[i].userData.p,w=Math.sin(tt*1.5-n*.45)*.006*n*n*s0*(stage>2?.55:1);parts[i].position.x=p[1][0]+w;parts[i].position.y=p[1][1]+Math.cos(tt*1.1-n*.4)*.003*n*n*s0}
 if(!A&&who===1&&stage===3)for(const i in parts)if(/^w\d/.test(i)){const p=parts[i].userData.p;parts[i].rotation.z=p[2][2]+Math.sin(tt*1.4-(+i[1])*.6)*.06*s0*(i.endsWith('R')?1:-1)}
 if(!A&&who===2&&stage>3)parts.z.rotation.y=tt*.35*s0;
 if(!A&&!who){if(stage===3){parts.r.rotation.z=tt*.3*s0;parts.o.rotation.z=-tt*1.7*s0}for(const i in parts){const p=parts[i].userData.p,s=i.endsWith('R')?1:-1;
  if(stage===4&&/^[ahfqc]/.test(i)){const w=Math.sin(tt*1.35)*.09*s0,x=Math.abs(p[1][0]);parts[i].position.y=p[1][1]+x*w*(1+x*.35);parts[i].rotation.z=p[2][2]+(w*(1+x*.7)+(i[0]==='f'?Math.sin(tt*1.35-.5-x*.6)*.05*s0:0))*s;if(i[0]==='q')parts[i].rotation.y=p[2][1]+Math.sin(tt*1.1+(+i[1]))*.05*s*s0}}}
 J.forEach((m,i)=>{const c=JP[stage][i];m.visible=!!c&&!A;if(!c)return;m.material.uniforms.t.value=tt;m.material.uniforms.a.value=Math.min(1.7,jet);m.position.set(c[0],c[1],c[2]);m.scale.set(c[3]*(c[4]||1),c[3]*(c[5]||1),c[3]*(.75+stage*.08)*jet*(.96+.04*Math.sin(tt*47)))});
 const pu=.8+.2*Math.sin(tt*2.6)+fl*2.5+mini*2+(A?Math.abs(Math.sin(A.t*11))*.9:0);for(const t of A?[A.from,A.k]:[stage]){TH[t].e.color.copy(TH[t].ec).multiplyScalar(2.1*pu);TH[t].p.opacity=.4+.1*Math.sin(tt*3)+fl*.4}
 const v=(3+warp*46+(A?-1.5:0))*dt;for(let i=0;i<NS;i++){const q=ss[i];q[2]-=v*q[3];if(q[2]<-10)q[2]+=20;const l=.12+warp*2.6*q[3];sa.set([q[0],q[1],q[2],q[0],q[1],q[2]+l],i*6)}sG.attributes.position.needsUpdate=true;sL.material.opacity=.16+warp*.55;
 for(let i=0;i<NP;i++){pt[i]-=dt;if(pt[i]<=0){pp[i*3+1]=-99;continue}for(let j=0;j<3;j++)pp[i*3+j]+=pv[i].getComponent(j)*dt;pv[i].multiplyScalar(1-dt*2.2)}pG.attributes.position.needsUpdate=true;
 wave.material.opacity=Math.max(0,.9-wv*1.3);wave.scale.setScalar(.2+eO(cl(wv/.8))*4.2);sky.material.uniforms.b.value=fl*2.2;R.toneMappingExposure=1.15+fl*.7;
 const nar=Math.max(1,.86/cam.aspect),want=CZ[A?A.k:stage]*nar*(A?.8+.2*cl(A.t/A.end):1);zoom+=(want-zoom)*Math.min(1,dt*2.6);const f=28+warp*9;if(Math.abs(cam.fov-f)>.02){cam.fov=f;cam.updateProjectionMatrix()}cam.position.set((Math.random()-.5)*shake*.14,LY()+.12+(Math.random()-.5)*shake*.14,zoom);cam.lookAt(0,LY(),0);comp.render()}
let on=0,last=0;const loop=t=>{if(!on)return;const dt=Math.min(.05,(t-last)/1e3||0);last=t;tick(dt);requestAnimationFrame(loop)};
 new ResizeObserver(()=>on&&cv.clientWidth&&size()).observe(cv);
 return{open(w){size();pickS(w,H.info(w).lv);zoom=CZ[stage]*Math.max(1,.86/cam.aspect)*1.25;if(!on){on=1;last=0;requestAnimationFrame(loop)}},close(){if(A)finish();on=0},tick,get A(){return A},stop(){on=0}}}
