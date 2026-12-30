const compact=matchMedia('(pointer: coarse)').matches||innerWidth<768;
const $=s=>document.getElementById(s),T=THREE,S=new T.Scene,C=new T.OrthographicCamera(-1,1,1,-1,.1,180),R=new T.WebGLRenderer({antialias:!compact})
document.body.prepend(R.domElement)
const pi=Math.PI, sin=Math.sin,cos=Math.cos,abs=Math.abs
const sky=new T.HemisphereLight(0xfff6e3,0xffd7c8,1.85),sun=new T.DirectionalLight(0xffe2b8,2.1)
sun.position.set(-14,24,10);S.add(sky,sun)
const group=(p,x=0,y=0,z=0)=>{let g=new T.Group();g.position.set(x,y,z);p.add(g);return g}
const town=group(S),materials={},cube=new T.BoxGeometry(),ball=new T.DodecahedronGeometry(.5),tube=new T.CylinderGeometry(.5,.5,1,12)
function put(p,geo,c,x,y,z,w,h,d){let m=new T.Mesh(geo,materials[c]??=new T.MeshStandardMaterial({color:c,flatShading:true}));m.position.set(x,y,z);m.scale.set(w,h,d);p.add(m);return m}
const b=(p,...v)=>put(p,cube,...v),o=(p,...v)=>put(p,ball,...v),cy=(p,c,x,y,z,w,h)=>put(p,tube,c,x,y,z,w,h,w)
const red=0xba3022,gold=0xffb938,ink=0x253e44,cream=0xffdfad,wood=0x773825,tile=0x31625e
function sign(p,str,x,y,z,w,h,bg='#153b39'){
 let el=document.createElement('canvas');el.width=1024;el.height=320;let a=el.getContext('2d');a.scale(2,2);a.fillStyle=bg;a.fillRect(0,0,512,160);a.strokeStyle=a.fillStyle='#ffe297';a.lineWidth=6;a.strokeRect(9,9,494,142);a.font='bold 106px serif';a.textAlign='center';a.fillText(str,256,118,472);let map=new T.CanvasTexture(el);map.anisotropy=Math.min(4,R.capabilities.getMaxAnisotropy());map.colorSpace=T.SRGBColorSpace;let m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}));p.add(m);m.position.set(x,y,z)
}
function shadow(p,x,z,w,d){let q=new T.Mesh(new T.CircleGeometry(1,24),shade);q.rotation.x=-pi/2;q.position.set(x,.038,z);q.scale.set(w,d,1);p.add(q)}
const shade=new T.MeshBasicMaterial({color:0x532b26,transparent:true,opacity:.21,depthWrite:false})
const alleySolids=[];
function tree(x,z,k){let p=group(town,x,0,z);if(z<=-28&&z>=-40&&Math.abs(x)>=18&&Math.abs(x)<=28)alleySolids.push({p,w:.41*k,d:.41*k});p.scale.setScalar(k);shadow(p,.45,-.3,1.7,1);cy(p,wood,0,1,0,.41,2.6);for(let j=0;j<6;j++)o(p,[0x427357,0x65944e,0x99b948][j%3],cos(j*2)*.77,2.5+j*.24,sin(j*2)*.72,2.6,2.4,2.5)}
const lampSites=[]
function lamp(p,x,y,z,k=1){let g=group(p,x,y,z);g.scale.setScalar(k);if(p===town||p.parent===town)lampSites.push(g.localToWorld(new T.Vector3()));cy(g,wood,0,.66,0,.055,.7);o(g,0xf0371f,0,0,0,.81,1,.81);for(let s of [-1,1])cy(g,gold,0,s*.4,0,.45,.13);cy(g,red,0,-.65,0,.11,.45)}
function planter(p,x,z,k){
 const g=group(p,x,0,z);g.scale.setScalar(k)
 cy(g,0xb05836,0,.211,0,.51,.417);cy(g,0xf39964,0,.398,0,.58,.11)
 for(let j=0;j<7;j++){
 let a=j*6.28/7;let q=o(g,[0x4b805c,0x669538,0x87ba57][j%3],.22*sin(a),.68+.08*cos(j*3),.22*cos(a),.24,.76,.24)
 q.rotation.z=-sin(a)*.76;q.rotation.x=cos(a)*.76
 if(j%2)o(g,0xf5704b,.23*sin(a),.98,.23*cos(a),.19,.19,.19)}
}
function shopDetails(p,i,n){
 let accent=[0x296359,0x974124,0x2e4257,0x6b3544][i%4]
 // Wood shutters, brick courses, parapets and window boxes.
 for(let s of [-1,1]){
 for(let j=0;j<13;j++){
 b(p,j%2?0x934329:0xb86240,1.934*s,j*.287+.155,2.04,.39,.266,.1)}
 b(p,cream,1.935*s,3.93,2.06,.49,.17,.224)
 b(p,accent,s,3.048,2.154,1.55,.075,.063)
 b(p,wood,s,2.484,2.196,1.49,.185,.308)
 for(let j=-2;j<=2;j++){
 o(p,j%2?0x50914a:0x78a541,s+.26*j,2.622,2.26,.33,.24,.26)
 o(p,i%2?0xe88b78:gold,s+.26*j,2.726,2.326,.116,.143,.115)}
 }
 for(let j=0;j<4;j++){
 let zz=2.082+j*.028
 b(p,j%2?cream:accent,0,3.76+.144*j,zz,4.52,.119,.155)}
 if(i%2){
 for(let j=-6;j<=6;j++)b(p,accent,j*.254,4.15,2.15,.26,.23+.79*(1-(j/6)**2),.13)
 b(p,cream,0,4.26,2.25,.396,.396,.092).rotation.z=.785
 }else for(let j=-8;j<=8;j++)b(p,0x405753,j*.253,4.473,1.08,.117,.085,2.48).rotation.x=.35
 b(p,0x332221,0,1.07,2.09,3.56,1.87,.125)
 for(let j=0;j<4;j++)b(p,wood,0,.22+j*.397,2.22,3.36,.096,.32)
 for(let j=0;j<10;j++){
 let x=(j-4.5)*.296
 b(p,j%2?accent:0xbe7651,x,.44,2.43,.29,.84,.089)
 for(let k=0;k<2;k++){
 let h=.26+.07*sin(j*32+k);cy(p,[cream,0xc76939,0x568d7e,gold][(j+k+i)%4],x,1.166+k*.394,2.24,.212,h)
 cy(p,wood,x,1.166+k*.394+h*.5,2.24,.194,.051)}
 }
 b(p,wood,0,.93,2.47,3.4,.118,.66)
 for(let j=-5;j<=5;j++)b(p,j%2?cream:i%2?tile:red,j*.4,1.963,3.09,.394,.26,.079)
 if(i%2===0)planter(p,1.61,2.96,.9)
}
function templeDetails(p,name){
 const trim=name==='福佑宮'?0x236761:name==='清水巖'?0x8b241d:0x304965
 for(let s of [-1,1]){
 for(let j=0;j<6;j++){
 b(p,trim,s*(2+j*.395),3.461,2.846,.342,.393,.29)
 b(p,gold,s*(2+j*.395),3.461,3.01,.147,.147,.061).rotation.z=.785}
 for(let k=0;k<4;k++)for(let j=0;j<4;j++)o(p,gold,s*(2.32+j*.434),1.015+.468*k,1.695,.091,.091,.09)
 for(let h of [1,2.86])b(p,gold,s*3,h,1.72,1.94,.053,.038)
 for(let j=0;j<9;j++){
 let x=s*(1.18+.275*j),y=6.96+.136*sin(j*1.38)
 o(p,trim,x,y,0,.39,.29,.29);o(p,gold,x,y+.144,.032,.174,.178,.16)}
 o(p,trim,s*1.04,7.044,0,.613,.548,.551)
 o(p,cream,s*.953,7.12,.247,.173,.152,.069)
 o(p,ink,s*.953,7.12,.282,.077,.078,.06)
 for(let j=0;j<3;j++)o(p,gold,s*(1.2+j*.151),7.262+j*.091,0,.141,.331,.151).rotation.z=-s*.66
 planter(p,s*4.62,3.33,1.24)
 }
}
function temple(x,z,k,name){
 let p=group(town,x,0,z);p.scale.setScalar(k);shadow(p,0,0,6,4);templeDetails(p,name)
 for(let i=0;i<4;i++)b(p,0xb39477,0,.09+i*.18,0,10-i*.28,.18,7-i*.48)
 b(p,red,0,2.1,-.5,8.6,3.2,4)
 b(p,0x321916,0,2,1.52,2.25,2.8,.1);for(let i of [-3,3]){
 b(p,wood,i,2,1.52,2.15,2.75,.1)
 for(let j=-3;j<=3;j++)b(p,j?0x99301b:gold,i+j*.29,2,1.6,.09,2.65,.07)
 for(let s of [-1,1])cy(p,gold,i+s*.24,1.85,1.68,.12,.14)
 }
 for(let i of [-4.2,-1.57,1.57,4.2]){
 cy(p,red,i,2.2,2.44,.39,3.25)
 for(let h of [.8,1.1,3.3,3.55])cy(p,h==.8?ink:gold,i,h,2.44,.55,.19)
 for(let j=0;j<19;j++)o(p,0xf5ad37,i+.21*cos(j*.54),1.2+j*.11,2.44+.21*sin(j*.54),.115,.17,.115)
 lamp(p,i*.78,3,2.96,.78)}
 b(p,tile,0,3.72,0,10,.48,5.9)
 function roof(w,y,d){
 for(let i=-24;i<=24;i++){
 let u=i/24,v=u**6,xx=u*w,yy=y+.74*v
 for(let s of [-1,1]){
 let q=b(p,i%2?0xc94a24:0xe6692a,xx,yy,s*d/2,w/23,.2,d*1.11);q.rotation.x=s*.42
 b(p,gold,xx,yy-d*.22,s*d,w/23,.16,.21)}
 b(p,red,xx,yy+d*.22+.1+v*.39,0,w/22,.34,.31)
 b(p,gold,xx,yy+d*.22+.29+v*.39,0,w/22,.08,.32)
 }
 for(let s of [-1,1])for(let j=0;j<10;j++)o(p,j%2?tile:gold,s*(w*.8-j*.23),y+d*.22+.62+.23*cos(j),0,.41,.48,.38)
 }
 roof(5.45,4.53,3.23);b(p,red,0,5.26,0,6.4,1,2.7);roof(3.8,5.99,1.84);o(p,gold,0,7,0,.62,.83,.62)
 sign(p,name,0,3.51,3.28,2.73,.86)
 for(let s of [-1,1]){b(p,ink,s*3.8,.39,3.64,.89,.78,.89);o(p,0x869291,s*3.8,1.17,3.64,.86,1.18,.88);o(p,0x758081,s*3.8,1.76,3.84,1.1,1,1);o(p,cream,s*3.8,1.61,4.24,.63,.36,.34);for(let r of [-1,1])o(p,ink,s*3.8+r*.18,1.88,4.27,.13,.15,.13)}
}
function shop(x,z,a,n,i){
 let p=group(town,x,0,z);p.rotation.y=a;shopDetails(p,i,n)
 b(p,[0xb8603e,0xe09656,0xedbb7e][i%3],0,2,0,4.35,4,4);b(p,wood,0,1,2,3.7,2,.1)
 for(let j of [-1,1]){b(p,0x203738+i%4,j,3,2.03,1.37,1.18,.11);for(let k=-2;k<=2;k++)b(p,cream,j+k*.29,3,2.12,.055,1.21,.08);cy(p,wood,j*1.93,1.1,2.66,.2,2.2);lamp(p,j*1.6,1.67,2.79,.55);b(p,i%2?tile:ink,0,4.36,1.1*j,4.65,.21,2.45).rotation.x=.35*j}
 for(let j=-5;j<=5;j++)b(p,j%2?cream:i%2?tile:red,j*.4,2.23,2.52,.4,.11,1.22).rotation.x=.25
 sign(p,n,0,2.55,2.68,2.3,.68,'#722e22')
}
function batch(p){
 p.updateMatrixWorld(true);let packs={}
 p.traverse(m=>{if(m.isMesh&&!m.material.map)(packs[m.geometry.id+'-'+m.material.id]??=[]).push(m)})
 for(let list of Object.values(packs)){
 let m=list[0],set=new T.InstancedMesh(m.geometry,m.material,list.length)
 list.forEach((obj,i)=>{set.setMatrixAt(i,obj.matrixWorld);obj.removeFromParent()});p.add(set)}
}
// Divide the fixed town into cullable cells. Compatible surface colours share GPU draw calls.
function batchTownCells(root){
 root.updateMatrixWorld(true);
 const inv=new T.Matrix4().copy(root.matrixWorld).invert(),local=new T.Matrix4();
 const live=new Set([materials[0xf0371f],materials[0xffed7d],...Array.from({length:4},(_,i)=>materials[0x203738+i])]);
 const cellSize=16,packs=new Map(),materialPool=new Map();
 const matrixSize=new T.Vector3(),center=new T.Vector3();
 const family=m=>{
  if(!m.isMeshStandardMaterial||m.transparent||m.vertexColors||live.has(m))return null;
  return [m.type,m.map?.id??0,m.roughness,m.metalness,m.flatShading,m.side,m.emissive.getHex(),m.emissiveIntensity,m.opacity,m.depthWrite,m.depthTest,m.alphaTest,m.normalMap?.id??0,m.aoMap?.id??0].join('/');
 };
 root.traverse(obj=>{
  if(!obj.isMesh||obj.isInstancedMesh||Array.isArray(obj.material)||!obj.visible)return;
  const geo=obj.geometry,mat=obj.material;
  if(!geo.boundingSphere)geo.computeBoundingSphere();
  local.multiplyMatrices(inv,obj.matrixWorld);
  matrixSize.setFromMatrixScale(local);
  const radius=geo.boundingSphere.radius*Math.max(matrixSize.x,matrixSize.y,matrixSize.z);
  if(radius>cellSize*.72||mat.isMeshBasicMaterial&&mat.map)return;
  center.copy(geo.boundingSphere.center).applyMatrix4(local);
  const cell=Math.floor(center.x/cellSize)+','+Math.floor(center.z/cellSize);
  const f=family(mat);
  const key=[cell,geo.id,f===null?'mat'+mat.id:'family'+f,obj.castShadow,obj.receiveShadow].join('|');
  if(!packs.has(key))packs.set(key,{geo,mat,f,items:[],cast:obj.castShadow,receive:obj.receiveShadow});
  packs.get(key).items.push({obj,matrix:local.clone(),color:mat.color?.clone()});
 });
 let source=0,batches=0;
 for(const {geo,mat,f,items,cast,receive} of packs.values()){
  if(items.length<2)continue;
  let shared=mat;
  const isMixedColor=f!==null&&items.some(v=>v.obj.material!==mat);
  if(isMixedColor){
   if(!materialPool.has(f)){
    const m=mat.clone();m.color.setRGB(1,1,1);materialPool.set(f,m);
   }
   shared=materialPool.get(f);
  }
  const mesh=new T.InstancedMesh(geo,shared,items.length);mesh.castShadow=cast;mesh.receiveShadow=receive;
  items.forEach(({obj,matrix,color},i)=>{
   mesh.setMatrixAt(i,matrix);if(isMixedColor)mesh.setColorAt(i,color);
   obj.removeFromParent();
  });
  mesh.instanceMatrix.needsUpdate=true;if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true;
  mesh.computeBoundingBox();mesh.computeBoundingSphere();
  root.add(mesh);source+=items.length;batches++;
 }
 function prune(p){for(const child of [...p.children])if(child.isGroup){prune(child);if(!child.children.length)child.removeFromParent()}}
 prune(root);root.updateMatrixWorld(true);
 root.traverse(obj=>{obj.matrixAutoUpdate=false;obj.matrixWorldAutoUpdate=false});
 root.userData.staticBatch={source,batches,cellSize};
 pavedCells.clear();
}
const roundGeo=new T.SphereGeometry(.5,14,10),softMats=new Map()
function oval(p,c,x,y,z,w,h,d){
 if(!softMats.has(c))softMats.set(c,new T.MeshStandardMaterial({color:c,roughness:.79}))
 const q=new T.Mesh(roundGeo,softMats.get(c));q.position.set(x,y,z);q.scale.set(w,h,d);p.add(q);return q
}
// Bake rigid parts in local space so detailed characters need few draw calls.
function bake(p){
 const pos=[],normal=[],color=[]
 for(const m of [...p.children]){
 if(!m.isMesh||m.material.map)continue
 m.updateMatrix()
 let geo=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();geo.applyMatrix4(m.matrix)
 let a=geo.attributes,c=m.material.color
 for(let j=0;j<a.position.count;j++){
 pos.push(a.position.getX(j),a.position.getY(j),a.position.getZ(j))
 normal.push(a.normal.getX(j),a.normal.getY(j),a.normal.getZ(j))
 color.push(c.r,c.g,c.b)}
 geo.dispose();m.removeFromParent()
 }
 let q=new T.BufferGeometry()
 for(let [key,data] of Object.entries({position:pos,normal,color}))q.setAttribute(key,new T.Float32BufferAttribute(data,3))
 p.add(new T.Mesh(q,dollMat))
}
const dollMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.82})
let sequence=0
function person(p,x,z,c,hair=0x392922){
 let id=sequence++,player=id===0,style=id%5,skin=[0xffc692,0xe8a570,0xfbc898,0xffcfaa][id%4]
 if(id>0&&id<15)hair=[0x301c20,0x553023,0x271d21,0x786154,0x38242a][style]
 let g=group(p,x,0,z),body=group(g),head=group(body,0,1.39,0),legs=[],arms=[]
 shadow(g,.04,.03,.58,.34)
 oval(body,c,0,.735,0,.78,.87,.56)
 cy(body,ink,0,.47,0,.65,.13)
 for(let s of [-1,1]){
 b(body,player?gold:cream,s*.086,.954,.236,.074,.29,.058).rotation.z=-s*.68
 let arm=group(body,s*.354,.96,0)
 oval(arm,c,0,-.177,0,.244,.445,.27);cy(arm,cream,0,-.32,0,.218,.066);oval(arm,skin,0,-.419,.027,.197,.214,.208)
 bake(arm);arms.push(arm)
 let leg=group(body,s*.157,.455,0)
 cy(leg,ink,0,-.155,0,.228,.32);cy(leg,cream,0,-.274,0,.231,.063)
 oval(leg,0x38272a,0,-.355,.066,.278,.193,.404);b(leg,0xbc7545,0,-.42,.063,.232,.052,.298)
 bake(leg);legs.push(leg)
 }
 for(let j=0;j<3;j++)oval(body,gold,0,.83-j*.114,.281,.05,.054,.028)
 if(player){
 oval(body,0xb45128,0,.77,-.29,.65,.63,.32)
 b(body,0xffbd62,0,.815,-.451,.455,.234,.048)
 for(let s of [-1,1])b(body,wood,s*.2,.73,-.46,.057,.412,.037)
 b(body,0xffe895,0,.795,-.49,.095,.095,.026).rotation.z=.785
 }else if(style===2||style===4){
 b(body,0xffe2a5,0,.65,.25,.45,.36,.052);b(body,c,0,.65,.28,.26,.09,.02)}
 oval(head,skin,0,0,0,1.102,1.02,.996)
 oval(head,hair,0,.157,-.116,1.164,.963,.973)
 for(let s of [-1,1]){
 oval(head,skin,s*.525,-.051,.016,.183,.23,.187)
 oval(head,hair,s*.443,.14,.147,.172,.37,.245)
 oval(head,0x37242b,s*.185,-.013,.47,.104,.171,.059)
 oval(head,0xfffbeb,s*.185-.013,.027,.497,.038,.045,.022)
 oval(head,0xed8868,s*.3,-.115,.402,.131,.06,.038)
 oval(head,hair,s*.19,.121,.443,.137,.031,.044).rotation.z=-s*.13
 if(style===1||style===4)oval(head,hair,s*.468,.064,-.32,.32,.47,.363)
 }
 for(let j=-2;j<=2;j++)oval(head,hair,j*.154,.278+.046*cos(j*2+id),.351-abs(j)*.044,.252,.232,.218).rotation.z=.32
 for(let j=-2;j<=2;j++)oval(head,0x9e4539,j*.032,-.163+.006*j*j,.474,.045,.029,.019)
 if(player||style===3){
 let hat=player?0xee9a26:tile
 oval(head,hat,0,.482,-.036,1.168,.51,1.12)
 cy(head,0xa93923,0,.386,-.024,1.113,.105)
 oval(head,hat,0,.32,.132,1.35,.097,1.45)
 oval(head,gold,0,.755,0,.132,.078,.132)
 b(head,cream,0,.463,.52,.155,.155,.04).rotation.z=.785
 }else if(style===1)oval(head,hair,0,.598,-.164,.52,.484,.51)
 if(hair===0xaba19a){oval(head,hair,0,-.293,.38,.378,.357,.218);for(let s of [-1,1])oval(head,hair,s*.08,-.127,.492,.174,.058,.044)}
 bake(body);bake(head)
 if(player)g.scale.setScalar(1.12)
 else if(id<=14)g.scale.setScalar(.8+.19*(id%4)/3)
 let gait=0,walkTime=null
 g.walk=(t,m)=>{
 const dt=walkTime===null?.016:Math.min(.1,Math.abs(t-walkTime));walkTime=t
 gait+=(Number(!!m)-gait)*(1-Math.exp(-12*dt))
 let swing=sin(t*10)*gait
 body.position.y=.044+.045*abs(swing)+.012*sin(t*3+id)*(1-gait)
 head.rotation.z=.019*sin(t*3+id);head.rotation.x=.035*gait+.021*sin(t*2)*(1-gait)
 head.rotation.y=.10*sin(t*1.3+id)*(1-gait)
 legs.forEach((l,j)=>{l.rotation.x=(j?1:-1)*.49*swing;arms[j].rotation.x=-l.rotation.x*.83;arms[j].rotation.z=(j?1:-1)*.16})
 }
 return g
}
let hero=person(S,0,6.5,0x117f95)
let ring=new T.Mesh(new T.RingGeometry(.68,.79,44),new T.MeshBasicMaterial({color:0xfff9ac}));ring.rotation.x=-pi/2;ring.position.y=.05;hero.add(ring)
let people=Array.from({length:14},(_,i)=>person(S,0,0,[0x486950,0xdf7331,0x89476b,0x506e96][i%4]))
let dog=group(S);o(dog,0xb7682b,0,.38,0,.39,.51,.88);o(dog,cream,0,.68,.36,.6,.59,.58)
for(let s of [-1,1]){o(dog,wood,s*.19,.93,.35,.18,.29,.19);o(dog,ink,s*.1,.69,.605,.065,.08,.065);for(let r of [-1,1])cy(dog,wood,s*.12,.19,r*.21,.1,.37)}
let mode='intro',bank=[],score=0,done=[],wrong=[],goal=-1,idx,num,pair,angle=.28,wide=false,streetView=false,keys={},jx=0,jy=0,ctx,mute=false,won=false
function shuffle(a){for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const street=group(S),X=[-19,0,19],places=['福佑宮','清水巖','龍山寺'],gods=['天上聖母','清水祖師','觀音佛祖'],names=['阿琴姨','林伯','阿蓮姐'],talk=['看一看柱上的盤龍，這裡是淡水人的媽祖廟。','抬頭看「功資拯濟」，這面匾與清法戰爭的地方故事有關。','我在市場買完菜，總會穿過這條長廊來看觀音佛祖。']
const facts=[
'福佑宮主祀媽祖，又稱天上聖母。早年淡水河口船隻往來，沿海居民向媽祖祈求航行平安。看看拜亭龍柱，石柱上的嘉慶元年落款，也留下了建築的時間線索。',
'清水巖主祀清水祖師。匾額「功資拯濟」與滬尾戰役中的祖師助戰傳說有關。淡水大拜拜在農曆五月初五晚間暗訪，初六日巡。',
'淡水龍山寺主祀觀音佛祖，入口藏在清水街老市場。寺院面窄而深，兩殿之間由過水廊相連，正殿最高。仔細找找橫梁兩端的飛魚裝飾。']
S.background=new T.Color(0xffdfae)
town.removeFromParent();street.add(town);for(let m of [...people,dog])street.add(m)
b(town,0x519fa6,0,-1,30,200,.5,130)
b(town,0x99654d,0,-.55,6,84,1,41)
for(let j=0;j<240;j++)b(town,0x96d7cb,34*sin(73*j),-.742,27+j%19,.6+j%4,.02,.08)
for(let x=-37;x<=37;x++)for(let z=-4;z<=26;z++){
 let road=z<8||z>18||abs(x)<4||abs(x)>16
 b(town,[0,7,19,26].includes(z)?0xb87851:road?[0xe6bf93,0xe5bb90,0xe8c49b,0xdcb189][abs((x*13+z*17+x*z)%4)]:0xa68e58,x+z%2*.34,-.08,z,.984,.16,.982)
}
for(let x=-38;x<=38;x+=3){if(abs(abs(x)-12)>4)tree(x,-11,.88);if(abs(x)>26)tree(x,5,1)}
for(let s of [-1,1]){
 for(let j=0;j<3;j++){
 let x=s*(5.65+j*4.45)
 shop(x,15.8,0,(s<0?['米行','茶莊','布行']:['餅舖','香舖','中藥行'])[j],j+(s+1))
 tree(x+.9,12,.73)
 stall(x,9.3,j)
 shop(s*27.7,9+j*4.55,-s*pi/2,['木作','魚行','雜貨'][j],j)
 }
 for(let z of [8,13,18]){cy(town,wood,s*23.9,1.8,z,.17,3.6);lamp(town,s*23.9,3,z,.89)}
 for(let x of [5,9,13,17,21,25]){cy(town,wood,s*x,.2,26,.27,1.4);b(town,wood,s*(x-2),.62,26,4,.1,.1)}
 for(let z of [10,16]){b(town,red,s*2.9,2.7,z,.14,5.4,.14);lamp(town,s*2.9,4.4,z)}
}
for(let j=0;j<14;j++)b(town,wood,0,-.16,26.5+j*.44,3.8,.25,.41)
const junks=[]
for(let i=0;i<3;i++){
 let p=group(street,(i-1)*16,0,30+i%2*4);junks.push(p)
 b(p,wood,0,0,0,7,.9,2);b(p,0xb06936,0,.5,0,7.6,.18,2.2)
 for(let s of [-1,1])b(p,wood,s*3.66,.38,0,1,.85,2).rotation.z=s*.53
 b(p,cream,-1.92,1.16,0,2.29,1.2,1.7);b(p,ink,-1.92,1.8,0,2.5,.17,1.99)
 cy(p,wood,.7,3,0,.15,6)
 for(let j=0;j<8;j++){b(p,i%2?0xc87444:0xf3c780,.63,1.4+j*.52,.12*sin(j*.35),3.45-.13*j,.52,.1);b(p,wood,.63,1.16+j*.52,.1+.12*sin(j*.35),3.5-.13*j,.045,.06)}
}
X.forEach((x,i)=>{
 temple(x,-4.7,i==2?.86:1,places[i])
 for(let s of [-1,1]){
 for(let j=0;j<3;j++)b(town,0xb79b81,x,.08+j*.105,-.34-j*.27,3.1,.15,.32)
 cy(town,wood,x+s*3,1.6,.1,.13,3.2);lamp(town,x+s*3,2.5,.1,1)
 }
})
;[-30,-25.8,-11.7,-7.3,7.3,11.7,25.8,30].forEach((x,i)=>abs(x)!=11.7&&shop(x,-3,0,['布莊','阿給','魚丸湯','製香鋪','茶行','糕餅','南北貨','藥行'][i],i))
function stall(x,z,i){
 let g=group(town,x,0,z)
 b(g,wood,0,.45,0,3.5,.9,1.25)
 for(let s of [-1,1])cy(g,wood,s*1.6,1.25,0,.11,2.5)
 for(let j=-4;j<=4;j++){
 b(g,j%2?cream:[red,tile,0xd37a2b][i%3],j*.41,2.34,0,.416,.14,2.1).rotation.x=.14
 for(let k=-1;k<=1;k++)o(g,[0x749944,gold,0xeb6035][(j+6)%3],j*.36,1,k*.33,.36,.4,.37)}
}

stall(24,1.3,1)
for(let x of [-15,-5,5,15]){
 for(let z of [0,8])cy(town,wood,x,2.3,z,.11,4.6)
 b(town,ink,x,4.6,4,.055,.055,8)
 for(let z=1;z<8;z+=2)lamp(town,x,4,z,.73)
}
// Harbour props, cloth banners and moving highlights
for(let side of [-1,1]){
 for(let j=0;j<4;j++){
 let x=side*(4+j*5)
 let g=group(town,x,0,25.93)
 b(g,wood,0,.46,0,1.91,.12,.52)
 for(let k of [-1,1]){b(g,ink,k*.69,.21,0,.115,.43,.42);cy(g,wood,k*.7,.64,.21,.089,.86)}
 b(g,wood,0,.93,.22,1.94,.254,.12)
 planter(g,1.43,0,1.12)
 }
 for(let j=0;j<3;j++){
 let g=group(town,side*23.95,0,2+j*8.9)
 cy(g,wood,0,1.35,0,.15,2.7)
 cy(g,ink,0,.2,0,.45,.4)
 b(g,wood,0,2.64,0,2.19,.19,.17)
 sign(g,['滬尾街','老市場','渡船頭'][j],0,2.08,.12,2.06,.753)
 }
 for(let j=0;j<4;j++){
 let p=group(town,side*(16+j*2.5),0,19.1)
 if(j===0)planter(p,0,0,1.1)
 if(j===3)for(let k=0;k<3;k++){
 let x=k<2?k*.89-.45:0,y=k<2?.38:1.16
 b(p,0xb6784c,x,y,0,.8,.73,.68)
 for(let h of [-1,1])b(p,wood,x,y+h*.27,.354,.81,.069,.053)
 b(p,cream,x,y,.36,.31,.212,.025)}
 }
}
for(let j=0;j<120;j++){
 let x=sin(j*45.16)*23,z=2.22+cos(j*3.77)*1.12
 b(town,j%3?red:gold,x,.024,z,.057,.018,.143).rotation.y=j
}
for(let s of [-1,1])for(let z of [8.3,18.64]){
 for(let j=0;j<=10;j++){
 let g=group(town,s*(3.1+j*1.3),3.55+.025*(j-5)**2,z)
 b(g,wood,0,0,0,1.34,.028,.03).rotation.z=s*(j-5)*.038
 let geoColor=[red,0xf6b940,tile,cream][j%4]
 for(let k=0;k<5;k++)b(g,geoColor,0,-.074-k*.108,0,.66-k*.121,.113,.033)
 }}
const glints=[]
for(let i=0;i<40;i++)glints.push(b(street,0xffe4a5,24*sin(78*i),-.718,27.3+i%8,.81,.015,.045))
// North of the harbour: two stairways, a ridge street and a second residential loop.
const altitude=z=>Math.max(0,Math.min(5.4,(.5-z)*.4))
const pavedCells=new Map();
function paved(x,z,w,d,y,c){
 const key=[x,z,y].join(',');const old=pavedCells.get(key);if(old)town.remove(old);
 const m=b(town,c,x,y-.115,z,w,.3,d);pavedCells.set(key,m);
}
b(town,0x85735a,0,1.95,-27.84,59,6.65,28.32)
for(let i=-27;i<=27;i++)for(let j=-39;j<=-12;j++){
 if(j>=-13&&abs(abs(i)-12)<=2)continue
 let lane=j>=-19||j<=-28||abs(i)<4||abs(i)>=17
 paved(i,j,.992,.987,5.4,lane?[0xdcb189,0xe5bb90,0xe6bf93][abs(i*7+j*13)%3]:0x77905c)
}
for(let s of [-1,1]){
 let x=s*12
 for(let j=0;j<28;j++){
 let z=.25-j*.5,y=altitude(z)
 b(town,j%3?0xbda88c:0xcdbda5,x,y/2-.07,z,4.6,y+.14,.509)
 b(town,0xe4cfaa,x,y+.011,z+.219,4.5,.029,.061)
 for(let r of [-1,1]){
 b(town,0x776854,x+r*2.21,y/2+.19,z,.34,y+.45,.52)
 if(j%4===1){cy(town,wood,x+r*2.1,y+.62,z,.13,1.21);cy(town,cream,x+r*2.1,y+1.26,z,.19,.11)}
 if(j%7===1)planter(group(town,x+2.54*r,y,z),0,0,.9)
 }}
 for(let r of [-1,1])b(town,wood,x+r*2.1,3.95,-6.47,.144,.14,14.88).rotation.x=.38
 for(let z of [-1,-7,-12]){
 let h=altitude(z)
 cy(town,wood,x+1.96,h+1.69,z,.13,3.4)
 b(town,wood,x+1.53,h+3.31,z,1,.104,.109)
 lamp(town,x+1.18,h+2.84,z,.52)}
 sign(town,s===-1?'重建街 ↑':'山城巷 ↑',x,2.82,.33,2.64,.71)
 for(let j=0;j<4;j++){
 let a=group(town,s*(4.2+j*3.85),5.4,-23.6)
 rowHouse(a,j,j===1&&s<0?'十六號':j===0&&s<0?'十四號':['茶莊','米舖','布莊','修鞋'][j])
 }
 for(let j=0;j<5;j++){let a=group(town,s*(j===4?28.5:24.55),5.4,-15.5-j*3.8);a.rotation.y=-s*pi/2;rowHouse(a,j,['雜貨','裁縫','茶行','小吃','藥房'][j])}
 for(let j=0;j<7;j++){
 if(j>=4)continue;
 tree(s*(22+j%2*2),-15-j*3,1)
 let p=town.children.at(-1);p.position.y=5.4
 }
}
function rowHouse(p,i,n){
 if(Math.abs(p.position.x)>=18&&p.position.z<=-28){alleySolids.push({p,w:3.79,d:5.67});}
 let wall=[0xb6684b,0xe0bc90,0x9c513e,0xcb8661][i%4],h=3.2+(i%2)*.72
 b(p,wall,0,h/2,0,3.79,h,5.67)
 for(let r of [-1,1]){
 let roof=b(p,i%2?0x596159:0x873d32,0,h+.44,1.51*r,3.9,.18,3.31);roof.rotation.x=r*.29
 for(let j=-8;j<=8;j++)b(p,i%2?0x677670:0xa3503d,j*.23,h+.57,1.51*r,.085,.074,3.31).rotation.x=r*.29
 b(p,cream,r*1.75,h/2,2.86,.19,h,.16)
 b(p,0x273f43,r*1.15,1.43,2.89,.81,1.13,.07)
 for(let j=-2;j<=2;j++)b(p,wood,r*1.15+j*.18,1.43,2.95,.065,1.15,.082)
 b(p,wood,r*1.15,1.4,2.98,.89,.092,.082)
 }
 b(p,0x602d24,0,1.08,2.9,1.15,2.16,.086)
 for(let j=-2;j<=2;j++)b(p,wood,j*.21,1,2.974,.168,1.95,.072)
 for(let j of [-1,1])o(p,gold,j*.12,1.09,3.05,.095,.095,.11)
 b(p,wood,0,h+.97,0,3.89,.21,.21)
 b(p,cream,0,.09,3,3.68,.18,.73)
 sign(p,n,0,2.49,3,1.48,.5,i%2?'#672b21':'#214f46')
 const potX=Math.abs(p.position.x)>=18&&p.position.z<=-28?-1.25:1.31;planter(p,potX,3.32,.83);if(Math.abs(p.position.x)>=18&&p.position.z<=-28)alleySolids.push({p,w:.6,d:.6,x:potX,z:3.32});lamp(p,-1.26,2.4,3.18,.57)
}
for(let j of [-5,0,5,19]){const house=group(town,j,5.4,j===19?-38.4:-36.2);rowHouse(house,j===0?1:2,j===0?'老街坊':'商行')}
for(let j=0;j<12;j++){tree(j*4.6-25,-40,1.24);town.children.at(-1).position.y=5.4}
const chapel=group(town,-13,5.4,-36.4),clinic=group(town,12,5.4,-36.4)
function arch(p,x,h,z,w,c){
 b(p,c,x,h/2,z,w,h,.116)
 let q=cy(p,c,x,h,z,w,.12);q.rotation.x=pi/2
}
for(let [p,isChurch] of [[chapel,true],[clinic,false]]){
 let h=isChurch?4.8:3.35
 b(p,isChurch?0xa94c38:0xe3be82,0,h/2,0,8,h,6)
 for(let s of [-1,1]){
 let roof=b(p,isChurch?0x394c52:0x853f2d,s*2.05,h+1,0,4.76,.21,6.54);roof.rotation.z=-s*.478
 for(let j=0;j<2;j++){
 let x=s*(1.39+j*1.6)
 arch(p,x,2.43,3.09,1.11,cream);arch(p,x,2.42,3.19,.87,0x27545d)
 b(p,wood,x,1.4,3.28,.069,2.8,.09);b(p,wood,x,1.89,3.28,.96,.08,.08)
 cy(p,cream,s*(.78+j*2.87),1.65,3.21,.24,3.31)
 }
 planter(p,s*3.3,3.68,1.15)
 }
 arch(p,0,1.95,3.09,1.31,wood)
 b(p,cream,0,3.32,3.16,8.34,.21,.42)
 for(let j=0;j<9;j++)b(p,isChurch?0xa94c38:0xe3be82,0,h+.2*j,3,7.66-j*.86,.24,.15)
 sign(p,isChurch?'淡水禮拜堂':'滬尾偕醫館',0,2.93,3.49,2.94,.68)
}
b(chapel,0xa54737,-3.24,3.97,2.39,2.32,7.94,2.42)
for(let h of [4.1,5.61,7.84])b(chapel,cream,-3.24,h,2.39,2.53,.18,2.62)
for(let j of [-1,0,1])arch(chapel,-3.24+j*.53,6.98,3.645,.29,0x35383b)
put(chapel,new T.ConeGeometry(1.94,2.41,4),0x365053,-3.24,9.21,2.39,1,1,1).rotation.y=pi/4
b(chapel,cream,-3.24,10.68,2.39,.094,1.44,.11);b(chapel,cream,-3.24,10.92,2.39,.83,.099,.11)
for(let j=0;j<12;j++)o(chapel,[0xe99d34,0x5b98ad,0xb54231][j%3],.68*sin(j*pi/6),4.78+.68*cos(j*pi/6),3.18,.39,.39,.118)
for(let j=-4;j<=4;j++){
 let g=group(town,j*4.5,5.4,-27.4)
 if(abs(j)>0){planter(g,0,0,1.35);b(g,wood,.82,.4,0,.88,.77,.83)}
}

// Extended historical districts: compressed, walkable teaching reconstruction.
const heritageActors=[],heritageFlags=[],heritageBoats=[]
const brick=0xa6543d, plaster=0xe9d9b6, slate=0x374d49
function gable(p,w,d,h,c){for(let s of [-1,1]){let r=b(p,c,s*w/4,h+.55,0,w*.58,.22,d+.65);r.rotation.z=-s*.31;for(let j=0;j<8;j++)b(p,c===slate?0x526862:0xb25b42,s*w/4,h+.68,-d/2+j*d/7,w*.58,.085,.07).rotation.z=-s*.31}b(p,c,0,h+1.28,0,.22,.21,d+.92)}
function windowGrid(p,x,y,z,w,h){b(p,wood,x,y,z,w+.15,h+.15,.12);b(p,ink,x,y,z+.08,w,h,.08);for(let i=-2;i<=2;i++)b(p,plaster,x+i*w/5,y,z+.14,.045,h,.035);b(p,plaster,x,y,z+.14,w,.06,.035)}
function columns(p,x,y,z,w,h,c){cy(p,c,x,y+h/2,z,w,h);cy(p,plaster,x,y+.13,z,w*1.4,.26);cy(p,plaster,x,y+h-.11,z,w*1.35,.22)}
function heritageHouse(x,z,name,type){let p=group(town,x,5.4,z),w=8.1,d=5.4,h=3.9
 if(type==='shih'){b(p,brick,0,1.6,0,w,3.2,d);gable(p,w,d,3.2,0x7b3d31);for(let s of [-1,1]){let wing=group(p,s*3.15,0,2.05);b(wing,brick,0,1.35,0,2.25,2.7,4.9);gable(wing,2.25,4.9,2.7,0x7b3d31);windowGrid(p,s*1.9,1.38,2.75,1.15,1.3)}b(p,wood,0,1.1,2.76,1.5,2.2,.12);sign(p,name,0,2.68,2.84,3,.6)}
 else if(type==='japan'){b(p,0xaf9974,0,.26,0,w+.25,.52,d+.35);b(p,0x9e785a,0,2,0,w,3.1,d);gable(p,w+.6,d+.6,3.55,slate);for(let j=-5;j<=5;j++){b(p,wood,j*.72,1.96,2.73,.08,2.9,.12);if(j%2)windowGrid(p,j*.72,2,2.85,.6,1.85)}b(p,wood,0,.53,3.25,w+.3,.24,1.2);for(let j=-3;j<=3;j++)columns(p,j*1.25,.55,3.63,.11,2.55,wood);b(p,slate,0,3.13,3.36,w+.65,.16,1.62);sign(p,name,0,3.42,3.2,4.2,.61)}
 else if(type==='white'){b(p,0xf6ead6,0,2.02,0,w,4.04,d);b(p,0xfff5df,0,2.04,3.1,w+.5,4.08,1.1);b(p,0xfff6e0,0,4.27,0,w+.6,.46,d+.9);for(let j=-2;j<=2;j++){arch(p,j*1.51,2.34,3.68,1.18,0x9e9a83);arch(p,j*1.51,2.28,3.77,.96,0x354a46);columns(p,j*1.51+.75,0,3.88,.22,3.45,0xf4e9d0)}sign(p,name,0,3.81,3.79,2.7,.58,'#775c44')}
 else if(type==='castle'){b(p,0xa7513a,0,2.7,0,w,5.4,d);b(p,0xc87957,0,5.36,0,w+.4,.3,d+.4);for(let j=-4;j<=4;j++)b(p,brick,j*.92,5.88,2.73,.53,.82,.5);for(let s of [-1,1]){for(let j=0;j<2;j++)arch(p,s*1.4,2.1+j*1.7,2.77,.65,ink);b(p,0xc07a56,s*3.7,2.5,2.76,.34,5,.17)}arch(p,0,1.85,2.85,1.42,wood);sign(p,name,0,4.55,2.86,2.7,.65)}
 else if(type==='oxford'){b(p,brick,0,1.78,0,w,3.55,d);gable(p,w,d,3.55,0x994c38);for(let s of [-1,1]){arch(p,s*2.15,1.8,2.78,1.4,plaster);arch(p,s*2.15,1.74,2.88,1.06,ink)}b(p,plaster,0,3.52,2.9,4.5,.7,.22);b(p,wood,0,1.3,2.82,1.7,2.6,.11);sign(p,name,0,3.38,3.06,2.5,.6)}
 else {b(p,brick,0,1.55,0,w,3.1,d);for(let j=-2;j<=2;j++){windowGrid(p,j*1.42,1.5,2.78,1.0,1.3);b(p,plaster,j*1.42,2.35,2.82,1.24,.14,.13)}gable(p,w+.3,d+.25,3.1,0x914b38);sign(p,name,0,2.82,2.91,3.4,.59)}
 for(let s of [-1,1])planter(p,s*3.8,3.8,.83)
 if(z===-13)p.rotation.y=pi
}
// A connected plateau loop beyond the original ridge.
b(town,0x7c735d,45,2.45,-25,37,5.6,31)
for(let x=27;x<=63;x++)for(let z=-40;z<=-10;z++){
 let lane=z>=-34&&z<=-29||z>=-19&&z<=-16||x>=29&&x<=33||x>=58&&x<=61
 paved(x,z,.994,.994,5.4,lane?[0xe6bf93,0xdcb189,0xe5bb90][abs(x*3+z)%3]:0x8f9a65)
}
// Bridge around the rear of the original row houses.
for(let x=18;x<=30;x++)for(let z=-35;z<=-32;z++)paved(x,z,.996,.996,5.4,0xdcb189)
heritageHouse(38,-38,'施家古厝','shih');heritageHouse(51,-38,'日本警官宿舍','japan')
heritageHouse(38,-24,'多田榮吉故居','japan');heritageHouse(51,-24,'小白宮','white')
heritageHouse(38,-13,'牛津學堂','oxford');heritageHouse(51,-13,'紅毛城','castle')
// The lower riverfront extends to a new real-world-inspired port district.
b(town,0x99654d,47,-.55,19,29,1,15)
for(let x=38;x<=60;x++)for(let z=19;z<=25;z++)paved(x,z,.99,.99,0,[0xe5bb90,0xdcb189,0xe6bf93][abs(x+z)%3])
for(let x=34;x<=56;x+=22){let p=group(town,x,0,15.4);b(p,brick,0,2.1,0,12,4.2,6);gable(p,12.3,6.4,4.2,0x893f32);for(let j=-3;j<=3;j++)windowGrid(p,j*1.55,2.45,3.07,1.02,1.4);b(p,wood,0,1.2,3.12,2.55,2.4,.1);sign(p,x===34?'得忌利士洋行':'海關港務倉庫',0,3.61,3.16,4.4,.66);for(let j=-2;j<=2;j++){b(p,0xb27a45,j*1.1,.45,4.18,.92,.9,.9);b(p,wood,j*1.1,.45,4.65,.95,.1,.08)}}
temple(45,15,.72,'鄞山寺');
for(let x=30;x<=60;x+=2){cy(town,wood,x,.45,25.7,.18,1.3);b(town,wood,x,.8,26,2.03,.1,.15)}
for(let j=0;j<2;j++){let p=group(street,38+j*15,-.45,30+j*4);heritageBoats.push(p);b(p,wood,0,.06,0,8.5,1.2,2.8);b(p,0xbd8556,0,.73,0,8.8,.18,3);b(p,cream,-1.9,1.45,0,3,1.3,2.5);b(p,tile,-1.9,2.16,0,3.3,.2,2.8);cy(p,wood,1.4,3.15,0,.19,5.6);for(let i=0;i<7;i++)b(p,0xe5b47a,2.5-i*.09,1.7+i*.55,0,3.5-i*.17,.57,.11)}
for(let x=29;x<=61;x+=4){let p=group(town,x,5.4,-29.4);if(x%3)planter(p,0,0,1.1);cy(p,wood,0,1.55,0,.12,3.1);lamp(p,0,2.9,0,.8)}
for(let z=-39;z<=-11;z+=6){tree(62,z,.9);town.children.at(-1).position.y=5.4}
for(let x=29;x<=61;x+=5){let p=group(town,x,0,24.8);cy(p,wood,0,1.7,0,.13,3.4);lamp(p,0,3.05,0,.76)}
function makeHeritageActor(x,z,y,dir,role){let m=person(street,x,z,[0x316a69,0x995c42,0x9e3740,0x8f8b4a][heritageActors.length%4]);m.position.y=y;m.userData={x,z,y,dir,role};heritageActors.push(m)}
for(let i=0;i<(compact?6:10);i++)makeHeritageActor(34+i*2.4,-31.3,5.4,i%2,'散步的街坊')
for(let i=0;i<(compact?3:5);i++)makeHeritageActor(35+i*4,22,0,0,'碼頭工人')
function animateHeritage(t,dt=.016){heritageActors.forEach((m,i)=>{let a=m.userData,phase=t*.29+i*1.7;let d=2.6*sin(phase);m.position.set(a.x+d,a.y,a.z+.22*cos(phase));turnActor(m,Math.atan2(2.6*cos(phase),-.22*sin(phase)),dt);m.walk(t+i,true);m.visible=mode!=='film'&&!watching&&P.distanceTo(m.position)<(wide?120:31)});heritageBoats.forEach((p,i)=>{p.position.y=-.45+.09*sin(t*1.6+i);p.rotation.z=.029*sin(t+i)})}

// Small objects reveal the street's daily life when the camera gets close.
function crate(p,x,z,k=1){let g=group(p,x,0,z);g.scale.setScalar(k);b(g,0xa36f42,0,.34,0,.84,.66,.69);for(let s of [-1,1]){b(g,0x65412b,s*.34,.35,.355,.09,.66,.047);b(g,0x65412b,0,.12+s*.19,.357,.84,.078,.047)}for(let j=-2;j<=2;j++)b(g,0x92623b,j*.16,.69,0,.14,.035,.69);return g}
function basket(p,x,z,k=1){let g=group(p,x,0,z);g.scale.setScalar(k);put(g,new T.CylinderGeometry(.4,.27,.48,12),0xa97848,0,.28,0,1,1,1);cy(g,0x63482e,0,.52,0,.79,.08);for(let n=0;n<3;n++)cy(g,0xb89056,0,.14+n*.13,0,.64+n*.045,.034);for(let j=0;j<6;j++)oval(g,[0x91a348,0xcb783a,0xdca44e][j%3],.22*sin(j*pi/3),.53,.22*cos(j*pi/3),.23,.22,.23);return g}
for(let s of [-1,1])for(let i=0;i<4;i++){let x=s*(5.1+i*4.1),p=group(town,x,0,11.7);crate(p,-.42,0,.78);basket(p,.45,.12,.86)}
for(let x of [32,36,53,57]){let p=group(town,x,0,18.8);crate(p,-.6,-.09,.88);crate(p,.22,-.11,.92);crate(p,-.6,-.09,.6).position.y=.57;basket(p,.95,.1,.8)}
// Window shutters, traditional ceramic jars, paving edges and shaded benches.
for(let x of [-22,-16,10,16,29,42,48,60]){let z=x>25?-29.15:24.4,y=x>25?5.4:0,p=group(town,x,y,z);b(p,0x76513a,0,.45,0,1.9,.1,.55);for(let s of [-1,1])b(p,0x775d46,s*.65,.23,0,.17,.45,.43);b(p,0x634832,0,.83,-.24,1.94,.15,.08)}
for(let x of [-20,-14,-4,4,13,21]){let p=group(town,x,0,7.6);cy(p,0x6c7057,0,.2,0,.44,.13);oval(p,0x8b8064,0,.49,0,.53,.65,.53);cy(p,0x776c50,0,.83,0,.37,.12);cy(p,0x463f35,0,.9,0,.33,.045)}

// V33: static town batching is deferred until all textures are finalized.
// One shared texture for weathered stone. Every paving tile keeps its original tint.
const stone=document.createElement('canvas');stone.width=stone.height=256
const brushStone=stone.getContext('2d')
brushStone.fillStyle='#fafafa';brushStone.fillRect(0,0,256,256)
for(let j=0;j<1400;j++){
 brushStone.fillStyle=j%3?'rgba(71,51,43,.055)':'rgba(255,255,255,.35)'
 brushStone.fillRect(128+128*sin(138.4*j),128+128*cos(85.92*j),1+j%4,1+j%3)
}
for(let i=0;i<3;i++){
 brushStone.strokeStyle='rgba(84,51,33,.065)';brushStone.lineWidth=2
 brushStone.strokeRect(i*2,i*2,256-i*4,256-i*4)
}
const stoneTex=new T.CanvasTexture(stone);stoneTex.colorSpace=T.SRGBColorSpace
stoneTex.anisotropy=Math.min(4,R.capabilities.getMaxAnisotropy())
for(let tint of [0xe6bf93,0xe5bb90,0xe8c49b,0xdcb189,0xb87851]){
 if(materials[tint])materials[tint].map=stoneTex
}
// 街上的活動
const vendors=[[-14.55,'現煮魚丸湯，一碗熱呼呼喔！'],[-5.65,'阿給，淋點甜辣醬喔！'],[5.65,'剛出爐的餅，來看看喔！'],[14.55,'新鮮水果，來挑喔！']].map(([x,line],i)=>{
 let g=person(street,x,7.74,[tile,red,wood,0x3888a2][i]);g.rotation.y=pi;g.line=line;return g
})
// Positions on a rounded circuit, with each section of the parade following independently.
function routePoint(d){
 d=(d%122+122)%122
 return [d<42?d-21:d<61?21:d<103?82-d:-21,d<42?4:d<61?d-38:d<103?23:126-d]
}
function paradePose(g,d,side=0){
 const [a,b]=routePoint(d-2.5),[c,e]=routePoint(d+2.5),[x,z]=routePoint(d)
 const yaw=Math.atan2(c-a,e-b)
 g.position.set((a+c+2*x)/4+side*cos(yaw),0,(b+e+2*z)/4-side*sin(yaw))
 g.rotation.y=yaw
}
const leaders=[]
for(let s of [-1,1]){
 const flag=person(street,0,0,0x306058)
 cy(flag,red,0,1.75,0,1.16,.15)
 cy(flag,wood,s*.46,1.83,.17,.074,3.58)
 o(flag,gold,s*.46,3.7,.17,.22,.35,.22)
 let cloth=group(flag,s*.46,3.49,.17)
 b(cloth,gold,s*.43,-.77,0,.89,1.53,.06)
 b(cloth,red,s*.43,-.77,0,.78,1.4,.078)
 for(let i=0;i<3;i++)b(cloth,gold,s*.43,-.32-i*.43,.044,.271,.271,.035).rotation.z=.785
 for(let j=0;j<5;j++)cy(cloth,gold,s*(.08+j*.17),-1.65,0,.052,.28)
 bake(cloth)
 const base=group(street), torso=group(base), face=group(torso,0,3.16,0)
 const paint=s<0?0xb93120:0x11725b,coat=s<0?0x164457:0x8c1f21,black=0x211925,ivory=0xffefc5
 shadow(base,0,0,1.06,.65)
 const limbs=[],feet=[],ribbons=[]
 for(let r of [-1,1]){
 let foot=group(base,.31*r,.76,0)
 cy(foot,black,0,-.25,0,.39,.58);oval(foot,ink,0,-.6,.1,.47,.31,.67);b(foot,ivory,0,-.69,.1,.39,.075,.56)
 bake(foot);feet.push(foot)
 let arm=group(torso,.73*r,2.32,0);limbs.push(arm)
 oval(arm,gold,0,-.04,0,.65,.48,.75)
 cy(arm,coat,0,-.55,0,.521,.94)
 for(let h of [-.88,-.72,-.28])cy(arm,gold,0,h,0,.55,.071)
 oval(arm,paint,0,-1.09,.05,.36,.47,.41);bake(arm)
 let strip=group(torso,r*.53,1.6,.495)
 b(strip,red,0,-.55,0,.186,1.11,.055)
 b(strip,gold,0,-1.06,.039,.19,.078,.06)
 bake(strip);ribbons.push(strip)
 // Raised brows, painted cheeks, moustache and crown wings
 oval(face,paint,r*.761,-.025,0,.35,.61,.31)
 oval(face,gold,r*.772,-.293,.09,.22,.28,.22)
 oval(face,ivory,r*.314,.037,.64,.46,.234,.128).rotation.z=r*.2
 oval(face,black,r*.286,.04,.702,.146,.19,.084)
 oval(face,ivory,r*.265,.085,.743,.045,.052,.03)
 oval(face,black,r*.318,.229,.627,.644,.156,.14).rotation.z=r*.37
 for(let j=0;j<3;j++)oval(face,ivory,r*(.396+.059*j),-.145-j*.071,.594-.05*j,.26,.038,.069).rotation.z=r*.53
 oval(face,black,r*.19,-.338,.633,.52,.164,.19).rotation.z=-r*.46
 b(face,gold,r*.904,.645,0,.63,.32,.21).rotation.z=r*.53
 for(let j=0;j<3;j++){
 let x=r*(.33+.268*j),y=1.27-.16*j
 cy(face,gold,x,y-.21,0,.05,.46);o(face,red,x,y,0,.35,.35,.36)
 oval(face,gold,x,y,.17,.12,.12,.07)}
 }
 put(torso,new T.CylinderGeometry(.577,.898,1.08,16),coat,0,1.126,0,1,1,1)
 cy(torso,gold,0,.66,0,1.77,.115);cy(torso,black,0,1.56,0,1.4,.25)
 oval(torso,coat,0,2.03,0,1.66,1.29,1.23)
 for(let j=0;j<3;j++)for(let k=-2;k<=2;k++)o(torso,gold,k*.212,1.83+.184*j,.576-.036*k*k,.184,.17,.09)
 cy(torso,red,0,2.536,0,1.35,.26)
 oval(torso,gold,0,1.58,.719,.437,.45,.17);oval(torso,red,0,1.58,.814,.221,.23,.069)
 oval(face,paint,0,0,0,1.65,1.65,1.42)
 oval(face,paint,0,-.113,.721,.285,.318,.276)
 b(face,ivory,0,.335,.654,.164,.164,.067).rotation.z=.785
 for(let j=-2;j<=2;j++)oval(face,black,j*.114,-.712,.527-.022*abs(j),.18,.97-abs(j)*.14,.217)
 cy(face,gold,0,.689,0,1.7,.43);cy(face,coat,0,.688,0,1.718,.261)
 for(let j=-3;j<=3;j++)o(face,gold,j*.215,.673,.853-.035*j*j,.147,.176,.1)
 oval(face,gold,0,.991,0,1.22,.537,1.13);o(face,red,0,1.394,0,.43,.431,.43)
 bake(face);bake(torso)
 base.traverse(m=>{if(m.isMesh&&!m.material.transparent)m.castShadow=true})
 leaders.push({base,flag,cloth,face,torso,limbs,feet,ribbons,s})
}
function marchGuards(t){
 for(let {base,flag,cloth,face,torso,limbs,feet,ribbons,s} of leaders){
 flag.visible=!watching;paradePose(flag,trail+11,s*.92);flag.walk(t,true);cloth.rotation.x=.19*sin(t*5+s)
 paradePose(base,trail+7.1,s*1.27)
 let beat=t*4.85+s*.82,swing=sin(beat)
 torso.position.y=.107*abs(swing);torso.rotation.z=.056*swing
 torso.rotation.y=.15*swing;face.rotation.y=.37*sin(beat*.49);face.rotation.x=.075*cos(beat*2)
 for(let i=0;i<2;i++){
 let r=i?1:-1
 limbs[i].rotation.x=.89*r*swing-.16
 limbs[i].rotation.z=r*(.19+.084*cos(beat))
 feet[i].rotation.x=-.54*r*swing
 ribbons[i].rotation.x=-.26+.21*sin(beat+r)
 ribbons[i].rotation.z=r*.16+.14*cos(beat)
 }}
}

const procession=group(street),marchers=[]
for(let s of [-1,1]){
 b(procession,wood,s*.67,1.12,0,.14,.14,5.2)
 for(let j of [-2,2,3.9,-4]){
 let m=person(procession,s*.98,j,j==3.9?gold:red);marchers.push(m)
 cy(m,red,0,1.7,0,1.15,.15)
 if(j===3.9){cy(m,wood,s*.43,1.87,0,.07,3.6);b(m,red,s*.84,3.1,0,.84,1.26,.09);b(m,gold,s*.84,3.1,.06,.42,.42,.05).rotation.z=.78}
 if(j===-4){cy(m,red,0,.85,.56,.79,.5);cy(m,cream,0,1.13,.56,.83,.07)}
 }}
b(procession,red,0,1.41,0,1.9,.48,2)
for(let s of [-1,1])for(let u of [-1,1]){cy(procession,gold,.81*s,2.15,.81*u,.15,1.36);lamp(procession,s,2.25,u,.42)}
b(procession,0x7e2018,0,2.13,0,1.3,1.21,1.3)
for(let i=0;i<5;i++)b(procession,i%2?gold:red,0,2.84+i*.16,0,2.6-i*.41,.17,2.6-i*.41)
o(procession,gold,0,3.75,0,.48,.56,.48)
// Extended original procession: a pearl-led dragon, paired lions, ceremonial child performers and two flower floats.
const paradeColors={vermilion:0xc52d25,ochre:0xffc447,jade:0x278b72,indigo:0x264d76,ivory:0xfff0ca,dark:0x302630}
const pc=paradeColors
const dragonHead=group(street),dragonJaw=group(dragonHead,0,-.24,.64)
const dh=group(dragonHead)
oval(dh,pc.jade,0,0,.02,1.38,1.06,1.55)
oval(dh,pc.vermilion,0,-.09,.73,1.29,.47,1.22)
oval(dh,pc.ochre,0,.20,.83,.82,.42,.7)
oval(dh,pc.dark,0,.08,1.26,.61,.23,.12)
for(let side of [-1,1]){
 const cheek=oval(dh,pc.ochre,side*.57,.04,.3,.53,.68,.77)
 oval(dh,pc.ivory,side*.48,.21,.69,.45,.42,.38)
 oval(dh,pc.dark,side*.49,.21,.87,.19,.21,.13)
 oval(dh,pc.ivory,side*.52,.26,.929,.077,.079,.045)
 oval(dh,pc.vermilion,side*.44,.44,.55,.55,.18,.27).rotation.z=side*.33
 let horn=put(dh,new T.ConeGeometry(.16,.72,12),pc.ochre,side*.45,.72,-.25,1,1,1);horn.rotation.z=-side*.35
 let ear=oval(dh,pc.vermilion,side*.78,.34,-.25,.39,.76,.28);ear.rotation.z=-side*.53
 for(let j=0;j<4;j++){
  let fin=put(dh,new T.ConeGeometry(.15,.52,8),j%2?pc.ochre:pc.vermilion,side*.62,.2-j*.12,-.31-j*.10,1,1,1)
  fin.rotation.z=-side*.94
 }
 for(let j=0;j<4;j++){let whisker=b(dh,pc.ochre,side*(.69+j*.19),-.07+.075*j,.98-.12*j,.34,.057,.055);whisker.rotation.z=side*.38}
}
for(let j=0;j<4;j++)put(dh,new T.ConeGeometry(.14,.54,8),pc.ochre,0,.53,-.48-j*.15,1,1,1).rotation.x=-.45
oval(dragonJaw,pc.vermilion,0,-.09,.17,1.13,.22,1.08);oval(dragonJaw,pc.dark,0,.025,.17,.93,.1,.87)
for(let side of [-1,1])for(let j=0;j<3;j++)put(dragonJaw,new T.ConeGeometry(.074,.18,6),pc.ivory,side*.4,.085,j*.23,1,1,1)
bake(dh);bake(dragonJaw)
const pearlCarrier=person(street,0,0,pc.indigo)
const pearlStaff=group(pearlCarrier);cy(pearlStaff,wood,0,1.81,.62,.083,3.3)
o(pearlStaff,pc.ochre,0,3.58,.62,.5,.5,.5);o(pearlStaff,pc.vermilion,0,3.58,.62,.33,.33,.33)
for(let j=0;j<6;j++)o(pearlStaff,pc.ivory,.29*sin(j*pi/3),3.58+.29*cos(j*pi/3),.62,.12,.12,.12)
bake(pearlStaff)
const dragonNodes=[],dragonSupport=[],dragonLinks=[],dragonN=9
for(let i=0;i<dragonN;i++){
 const g=group(street),size=1-i*.057
 oval(g,pc.jade,0,0,0,.9*size,.79*size,1.2)
 oval(g,pc.ochre,0,-.21*size,0,.76*size,.34*size,1.21)
 for(let j=0;j<3;j++)for(let side of [-1,1]){
  let scale=oval(g,pc.vermilion,side*(.35-.022*j)*size,.15*size,(j-1)*.3,.14,.26*size,.29);scale.rotation.y=side*.3
 }
 put(g,new T.ConeGeometry(.15,.47,8),pc.ochre,0,.51*size,.04,size,1,size)
 if(i===dragonN-1){
  let t=put(g,new T.ConeGeometry(.31,1.18,8),pc.vermilion,0,.07,-.89,1,1,1);t.rotation.x=-pi/2
  oval(g,pc.ochre,0,.14,-1.36,.26,.5,.35)
 }
 bake(g);dragonNodes.push(g)
 let bearer=(i%2===0||!compact)?person(street,0,0,i%2?pc.indigo:pc.vermilion):group(street)
 const pole=group(bearer);cy(pole,wood,0,1.4,0,.075,2.8);cy(pole,pc.ochre,0,2.72,0,.17,.12);bake(pole)
 dragonSupport.push({bearer,pole})
 const link=put(street,new T.CylinderGeometry(.43*size,.43*(size+.057),1,12),pc.jade,0,0,0,1,1,1)
 dragonLinks.push(link)
}
function makeLion(color,accent){
 const base=group(street),body=group(base),face=group(body,0,1.41,.77),jaw=group(face,0,-.34,.39),legs=[]
 shadow(base,0,0,.94,1.45)
 oval(body,color,0,1.05,-.47,1.43,1.24,2.16)
 oval(body,accent,0,.82,-.48,1.43,.63,2.18)
 for(let side of [-1,1]){
  for(let j=0;j<5;j++){let skirt=oval(body,j%2?accent:pc.ochre,side*.62,.86,-1.22+j*.36,.22,.64,.3);skirt.rotation.z=side*.21}
  for(let j of [-1,.47]){
   let leg=group(base,side*.46,.7,j)
   cy(leg,color,0,-.24,0,.35,.6);oval(leg,pc.ochre,0,-.48,.13,.45,.36,.63);bake(leg);legs.push(leg)
  }
  oval(face,color,side*.55,.39,-.13,.47,.7,.31)
  oval(face,accent,side*.58,.39,.01,.31,.49,.11)
  oval(face,pc.ochre,side*.47,.13,.47,.65,.66,.27)
  oval(face,pc.ivory,side*.47,.13,.59,.47,.47,.16)
  oval(face,pc.dark,side*.47,.12,.69,.24,.24,.1)
  oval(face,pc.ivory,side*.42,.18,.75,.081,.081,.066)
  oval(face,accent,side*.62,-.17,.37,.44,.25,.34)
  for(let j=0;j<3;j++)oval(face,pc.ivory,side*(.2+.18*j),-.36-.043*j,.42,.24,.33,.14)
 }
 oval(face,color,0,0,0,1.65,1.28,1.33)
 oval(face,pc.ochre,0,.56,.09,.6,.48,.59)
 o(face,pc.vermilion,0,.78,.13,.36,.41,.34)
 oval(face,accent,0,-.16,.65,1.16,.33,.5)
 oval(face,pc.dark,0,-.28,.81,.98,.14,.3)
 oval(face,pc.ochre,0,.035,.74,.38,.24,.27)
 oval(jaw,color,0,-.08,.19,1.06,.28,.56);oval(jaw,pc.ivory,0,.045,.27,.94,.095,.34)
 const tail=group(body,0,1.19,-1.44);oval(tail,accent,0,.02,-.25,.36,.39,.68);oval(tail,color,0,.115,-.56,.43,.53,.34)
 bake(body);bake(face);bake(jaw);bake(tail)
 return {base,body,face,jaw,tail,legs}
}
const lions=[makeLion(0xe5a724,pc.vermilion),makeLion(0xc83235,pc.jade)]
// Festive deity-child characters: small stylized human figures with crowns, ribbons and ceremonial staffs.
const spiritChildren=[0,1,2].map(i=>{
 let base=person(street,0,0,[pc.vermilion,pc.jade,pc.indigo][i]);base.scale.setScalar(.9)
 let suit=group(base),c=[pc.ochre,pc.vermilion,pc.ochre][i]
 cy(suit,c,0,1.94,0,1.06,.17);oval(suit,c,0,2.04,0,1.0,.36,.88)
 for(let j=0;j<5;j++){let x=(j-2)*.19;cy(suit,pc.ochre,x,2.18+.065*(2-abs(j-2)),0,.056,.26);o(suit,pc.vermilion,x,2.37+.065*(2-abs(j-2)),0,.19,.19,.19)}
 return {base,suit,i}
})
spiritChildren.forEach(({base,suit,i})=>{
 for(let side of [-1,1]){
  b(suit,pc.ochre,side*.52,1.57,-.07,.37,.16,.38).rotation.z=side*.5
  b(suit,i%2?pc.vermilion:pc.jade,side*.39,.72,-.24,.18,1.08,.09).rotation.z=side*.26
  o(suit,pc.ochre,side*.54,1.9,0,.17,.17,.17)
 }
 b(suit,pc.ochre,0,.95,.32,.36,.38,.075).rotation.z=.785
 cy(suit,wood,.52,1.01,.44,.065,1.9);o(suit,pc.ochre,.52,1.99,.44,.21,.34,.21);bake(suit)
})
function floralBall(p,x,y,z,color,k=1){
 const g=group(p,x,y,z);g.scale.setScalar(k)
 oval(g,0x487859,0,-.11,0,.62,.31,.63)
 for(let j=0;j<6;j++){let a=j*pi/3;oval(g,color,.22*sin(a),0,.22*cos(a),.31,.19,.31)}
 oval(g,pc.ochre,0,.1,0,.27,.19,.27);bake(g)
 return g
}
function makeFlowerFloat(i){
 const base=group(street),chassis=group(base),wheels=[],top=group(chassis),colors=[pc.vermilion,pc.jade,0xf287aa,pc.ochre]
 shadow(base,0,0,1.45,2.05)
 b(chassis,pc.dark,0,.46,0,1.83,.42,3.24)
 b(chassis,pc.vermilion,0,.78,0,2.02,.48,3.35)
 b(chassis,pc.ochre,0,1.046,0,2.14,.13,3.42)
 const cab=group(chassis,0,0,1.04)
 b(cab,i?pc.jade:pc.indigo,0,1.32,0,1.58,.84,1.17)
 b(cab,0xa4c6c5,0,1.58,.602,1.29,.38,.055)
 b(cab,pc.ochre,0,1.23,.64,1.19,.14,.041)
 for(let side of [-1,1]){
  b(cab,0x8bb6b4,side*.797,1.57,-.06,.05,.31,.59)
  o(cab,pc.ivory,side*.55,1.0,.66,.25,.25,.12)
  for(let z of [-1.15,1.1]){
   let w=group(base,side*.96,.43,z);let tire=cy(w,pc.dark,0,0,0,.79,.23);tire.rotation.z=pi/2
   let hub=cy(w,pc.ochre,side*.14,0,0,.43,.06);hub.rotation.z=pi/2
   for(let j=0;j<4;j++){let d=b(w,pc.ivory,side*.181,.12*sin(j*pi/2),.12*cos(j*pi/2),.036,.09,.09)}
   bake(w);wheels.push(w)
  }
 }
 for(let side of [-1,1])for(let j=0;j<5;j++){
  floralBall(top,side*.93,1.23,-1.4+j*.42,colors[(j+i)%colors.length],.69)
 }
 for(let j=0;j<3;j++)floralBall(top,(j-1)*.58,1.30,-1.5,colors[(j+2+i)%4],.8)
 for(let side of [-1,1]){
  cy(top,pc.ochre,side*.84,1.85,-.9,.07,1.60)
  lamp(top,side*.84,2.49,-.9,.55)
  cy(top,pc.ochre,side*.84,1.85,.21,.07,1.60)
  lamp(top,side*.84,2.49,.21,.55)
 }
 const ornament=group(top,0,1.58,-.62)
 if(i===0){
  for(let j=0;j<8;j++){const a=j*pi/4;let petal=oval(ornament,0xf18db1,.49*sin(a),.15,.49*cos(a),.58,.31,.83);petal.rotation.y=a;petal.rotation.x=-.25}
  oval(ornament,pc.ochre,0,.27,0,.7,.7,.7)
  cy(ornament,pc.jade,0,-.21,0,.3,.46)
 }else{
  oval(ornament,pc.jade,0,.16,0,.6,1.26,.55)
  for(let j=0;j<6;j++){let a=j*pi/3;const f=oval(ornament,pc.vermilion,.45*sin(a),.75,.45*cos(a),.64,.64,.51);f.rotation.y=a}
  o(ornament,pc.ochre,0,.77,0,.51,.51,.51)
 }
 b(top,pc.vermilion,0,2.1,-1.55,1.6,.55,.12)
 sign(top,i?'祈福花車':'滬尾平安',0,2.1,-1.62,1.57,.52,'#922824')
 const board=group(top);sign(board,i?'祈福':'平安',0,1.62,1.7,1.14,.43,'#922824')
 bake(cab);bake(chassis);bake(top);bake(ornament)
 return {base,chassis,ornament,wheels,phase:i}
}
const flowerFloats=[makeFlowerFloat(0),makeFlowerFloat(1)]
const dragonA=new T.Vector3(),dragonB=new T.Vector3(),dragonAxis=new T.Vector3(0,1,0)
function animateExtendedParade(t,d){
 paradePose(pearlCarrier,d+41);pearlCarrier.walk(t,true);pearlStaff.rotation.z=.17*sin(t*4)
 paradePose(dragonHead,d+37);dragonHead.position.y=3.05+.35*sin(t*4);dragonHead.rotation.x=.09*cos(t*4);dragonJaw.rotation.x=.13+.18*sin(t*5)
 dragonNodes.forEach((g,i)=>{
  const offset=37-(i+1)*2.17,side=.42*sin(t*3-i*.89),h=2.8+.38*sin(t*4-i*.62)
  paradePose(g,d+offset,side);g.position.y=h
  const {bearer,pole}=dragonSupport[i];paradePose(bearer,d+offset,side*.65);if(bearer.walk)bearer.walk(t+i,true);pole.scale.y=h/2.8
  dragonA.copy(i===0?dragonHead.position:dragonNodes[i-1].position)
  dragonB.copy(g.position);const link=dragonLinks[i];link.position.copy(dragonA).lerp(dragonB,.5)
  dragonA.sub(dragonB);link.scale.y=dragonA.length()+.09;link.quaternion.setFromUnitVectors(dragonAxis,dragonA.normalize())
 })
 lions.forEach(({base,body,face,jaw,tail,legs},i)=>{
  const f=t*5+i*1.7;paradePose(base,d+14.7,i?1.13:-1.13)
  body.position.y=.12*abs(sin(f));face.rotation.x=.20*sin(f);face.rotation.y=.13*cos(f*.63);jaw.rotation.x=.22*abs(sin(f*1.25));tail.rotation.y=.31*sin(f)
  legs.forEach((l,j)=>l.rotation.x=.50*sin(f+j*pi*.73))
 })
 spiritChildren.forEach(({base,suit,i})=>{
  paradePose(base,d-7.2-(i===2?2:0),i===2?0:i?1:-1);base.walk(t+i,true);base.position.y=.13*abs(sin(t*6+i));suit.rotation.z=.045*sin(t*5+i)
 })
 flowerFloats.forEach(({base,chassis,ornament,wheels,phase},i)=>{
  paradePose(base,d-14.2-6.8*i);chassis.position.y=.035*sin(t*5+phase);ornament.rotation.y=.2*sin(t*1.3+phase)
  wheels.forEach(w=>w.rotation.x=-t*5.5)
 })
}

// Original cosy Japanese-inspired 3D guide — stylised human, without uncanny realism.
const guideSkin=0xffd5ae,guideHair=0x5b3a31,guideCloth=0x83a799,guideLinen=0xffecd2,guidePants=0x807165
const humanGeo=new T.SphereGeometry(.5,24,18),humanMat=new Map()
function humanPart(p,c,x,y,z,w,h,d,rough=.85){let key=c+':'+rough;if(!humanMat.has(key))humanMat.set(key,new T.MeshStandardMaterial({color:c,roughness:rough}));let q=new T.Mesh(humanGeo,humanMat.get(key));q.position.set(x,y,z);q.scale.set(w,h,d);p.add(q);return q}
function loft(p,c,rings,segments=32){let ps=[],idx=[];for(let [y,rx,rz,off=0] of rings){for(let a=0;a<segments;a++){let k=a*2*pi/segments;ps.push(rx*sin(k),y,off+rz*cos(k))}}for(let j=0;j<rings.length-1;j++)for(let a=0;a<segments;a++){let v=j*segments+a,n=j*segments+(a+1)%segments;if(rings[j+1][0]>rings[j][0])idx.push(v,n,v+segments,n,n+segments,v+segments);else idx.push(v,v+segments,n,n,v+segments,n+segments)}let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(ps,3));geo.setIndex(idx);geo.computeVertexNormals();let q=new T.Mesh(geo,new T.MeshStandardMaterial({color:c,roughness:.86,side:T.DoubleSide}));p.add(q);return q}
function curvedDetail(p,pts,color,r=.012){let geo=new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v))),16,r,6,false);let q=new T.Mesh(geo,new T.MeshStandardMaterial({color,roughness:.87}));p.add(q);return q}
function makeHumanGuide(parent,x=0,z=0){
 const g=group(parent,x,0,z),body=group(g),head=group(body,0,2.04,0),limbs=[],arms=[],eyes=[]
 shadow(g,0,0,.48,.31)
 // Rounded, relaxed silhouette; linen blouse under a muted sage cardigan.
 loft(body,guidePants,[[.93,.215,.155],[1.03,.258,.17],[1.18,.255,.176],[1.24,.22,.151]])
 loft(body,guideCloth,[[1.16,.24,.15],[1.28,.262,.167],[1.45,.249,.168],[1.61,.284,.158],[1.75,.269,.135],[1.82,.171,.111],[1.84,.09,.075]])
 humanPart(body,guideSkin,0,1.825,0,.20,.28,.19)
 humanPart(body,guideLinen,0,1.645,.12,.28,.29,.122)
 for(let s of [-1,1]){
  let lap=humanPart(body,guideLinen,s*.105,1.735,.159,.158,.102,.04);lap.rotation.z=s*.31
  curvedDetail(body,[[s*.127,1.71,.162],[s*.15,1.56,.179],[s*.11,1.36,.175]],0x6f9586,.012)
  humanPart(body,0x729687,s*.158,1.345,.162,.131,.155,.035)
  b(body,0xadc2ae,s*.158,1.402,.184,.125,.024,.024)
 }
 // A tiny persimmon-red neck scarf, wooden buttons, and readable guide badge.
 humanPart(body,0xbe6650,0,1.744,.196,.118,.081,.056)
 for(let s of [-1,1]){let node=humanPart(body,0xbc594c,s*.038,1.667,.192,.069,.163,.035);node.rotation.z=s*.37}
 for(let j=0;j<3;j++)humanPart(body,0xe0caa1,0,1.30+j*.105,.174,.032,.032,.027)
 b(body,0xfff0ce,-.16,1.56,.18,.143,.09,.022);sign(body,'導覽',-.16,1.56,.195,.126,.063,'#57786c')
 // Crossbody canvas satchel, visible during walking, made of smooth volumes.
 curvedDetail(body,[[-.24,1.73,.08],[-.085,1.58,.166],[.065,1.42,.184],[.23,1.20,.08]],0x96765b,.019)
 humanPart(body,0xb78963,.27,1.18,.015,.245,.36,.25)
 humanPart(body,0xd4b28d,.272,1.255,.132,.211,.153,.064)
 humanPart(body,0xf9d8a7,.272,1.20,.166,.044,.053,.025)
 for(let s of [-1,1]){
  let a=group(body,s*.273,1.698,0),elbow=group(a,0,-.28,0),hand=group(elbow,0,-.267,0)
  humanPart(a,guideCloth,0,-.103,0,.205,.33,.205)
  humanPart(elbow,guideCloth,0,-.085,0,.17,.255,.174)
  humanPart(elbow,guideLinen,0,-.193,0,.171,.087,.17)
  humanPart(hand,guideSkin,0,-.033,.017,.139,.169,.106)
  humanPart(hand,guideSkin,-s*.056,-.003,.044,.063,.088,.059).rotation.z=s*.22
  bake(a);bake(elbow);bake(hand);arms.push({a,elbow,hand,s})
  let leg=group(body,s*.135,1.035,0),knee=group(leg,0,-.425,0)
  humanPart(leg,guidePants,0,-.177,0,.226,.49,.22)
  humanPart(knee,guidePants,0,-.178,0,.197,.453,.191)
  humanPart(knee,guideLinen,0,-.371,0,.178,.102,.18)
  humanPart(knee,0x83604a,0,-.433,.064,.222,.164,.332)
  humanPart(knee,0xe6d2b5,0,-.491,.071,.228,.067,.341)
  bake(leg);bake(knee);limbs.push({leg,knee,s})
 }
 // Soft toy-like face, broad cheeks and a tiny curved smile — no photorealistic skin details.
 const facialRings=[[-.333,.008,.009,.035],[-.31,.116,.111,.032],[-.265,.222,.194,.013],[-.187,.302,.256,.001],[-.081,.353,.292,-.003],[.038,.36,.299,-.005],[.147,.342,.283,-.012],[.243,.293,.243,-.02],[.32,.218,.179,-.025],[.369,.115,.096,-.025],[.385,.008,.008,-.025]]
 // Subdivide the face profile and colour the mesh itself for soft painted blush.
 const dense=[];for(let j=0;j<facialRings.length-1;j++)for(let k=0;k<5;k++){let a=facialRings[j],b=facialRings[j+1],f=k/5;dense.push(a.map((v,i)=>v+(b[i]-v)*f))}dense.push(facialRings.at(-1));
 const face=loft(group(head),0xffffff,dense,64),ap=face.geometry.attributes.position,faceColors=[],peach=new T.Color(guideSkin),roseTint=new T.Color(0xf19c89)
 for(let j=0;j<ap.count;j++){let x=ap.getX(j),y=ap.getY(j),z=ap.getZ(j);let n=z>.13?.5*Math.exp(-(((Math.abs(x)-.219)/.072)**2+((y+.113)/.045)**2)):0;let c=peach.clone().lerp(roseTint,n);faceColors.push(c.r,c.g,c.b)}
 face.geometry.setAttribute('color',new T.Float32BufferAttribute(faceColors,3));face.material.vertexColors=true
 // Front-surface calculation used for painted-on blush; no projecting cheek volume.
 function faceFront(x,y){let i=facialRings.findIndex(q=>q[0]>=y);i=Math.max(1,i);let a=facialRings[i-1],b=facialRings[i],t=(y-a[0])/(b[0]-a[0]),rx=a[1]+(b[1]-a[1])*t,rz=a[2]+(b[2]-a[2])*t;return a[3]+(b[3]-a[3])*t+rz*Math.sqrt(Math.max(.001,1-(x/rx)**2))}
 for(let s of [-1,1]){
  humanPart(head,guideSkin,s*.346,-.063,-.009,.115,.168,.125)
  humanPart(head,0xefb49b,s*.373,-.061,.019,.04,.074,.027)
  // A friendly minimal eye design: dark rounded ovals, a soft highlight, no conspicuous whites.
  let eye=group(head,s*.14,.024,faceFront(s*.14,.024)+.008);eye.rotation.y=s*.29
  humanPart(eye,0x563b31,0,0,0,.101,.132,.022)
  humanPart(eye,0x674a3f,0,-.032,.009,.069,.044,.012)
  humanPart(eye,0xfff6e5,-.018,.025,.018,.025,.03,.011)
  humanPart(eye,0xf8dcb7,.019,-.031,.015,.01,.013,.009)
  bake(eye);eyes.push(eye)
  curvedDetail(head,[[s*.188,.129,.247],[s*.142,.145,.269],[s*.101,.134,.279]],0x805746,.007)
 }
 humanPart(head,0xf3c39e,0,-.085,.29,.045,.036,.027)
 // A small upward smile, no teeth and no sculpted lips.
 curvedDetail(head,[[-.048,-.163,.255],[-.025,-.182,.267],[0,-.188,.267],[.025,-.182,.267],[.048,-.163,.255]],0x9c6559,.009)
 // Rounded cocoa bob: a single soft cap, a side sweep and tidy face-framing locks.
 humanPart(head,guideHair,0,.132,-.115,.793,.67,.644)
 humanPart(head,0x624237,0,.273,-.057,.773,.393,.605)
 for(let s of [-1,1]){
  let lock=humanPart(head,guideHair,s*.324,-.012,-.053,.235,.61,.457);lock.rotation.z=-s*.12
  let tip=humanPart(head,0x64463b,s*.304,-.21,-.079,.26,.25,.392);tip.rotation.z=s*.10
  curvedDetail(head,[[s*.292,.29,.018],[s*.384,.095,.037],[s*.373,-.102,.05]],0x795447,.008)
 }
 // Rounded sweeping bangs kept well above the eyes.
 let fringe=humanPart(head,0x66463a,-.099,.249,.185,.39,.234,.227);fringe.rotation.z=.34
 let fringe2=humanPart(head,0x5b3a31,.145,.238,.182,.31,.215,.225);fringe2.rotation.z=-.38
 let fringe3=humanPart(head,0x6b493a,-.252,.181,.152,.162,.238,.174);fringe3.rotation.z=.37
 humanPart(head,0x996b55,-.184,.31,.23,.19,.017,.027).rotation.z=.26
 // A tiny ivory hair clip on one side, like a practical local guide's accessory.
 let clip=humanPart(head,0xf0d5a5,.281,.148,.247,.113,.041,.045);clip.rotation.z=.38
 bake(head);bake(body)
 g.pose=(t,moving=false,speaking=false)=>{
  let swing=moving?sin(t*8.1):0;body.position.y=moving?.025*abs(swing):.009*sin(t*2.5)
  body.rotation.z=moving?.021*swing:0;head.rotation.set(.018*sin(t*2.6),speaking?.055*sin(t*1.7):.045*sin(t*1.6),.035*sin(t*2))
  const blink=abs((t+.35)%4.7-4.42);for(const eye of eyes)eye.scale.y=blink<.11?Math.max(.10,blink/.11):1
  limbs.forEach(({leg,knee,s})=>{leg.rotation.x=s*.43*swing;knee.rotation.x=.29*Math.max(0,-s*swing)})
  arms.forEach(({a,elbow,hand,s})=>{a.rotation.z=s*.13;a.rotation.x=-s*.27*swing;elbow.rotation.x=-.13-.14*Math.max(0,s*swing);hand.rotation.y=0
    if(speaking&&s===-1){a.rotation.z=-.39-.055*sin(t*1.8);a.rotation.x=-.27;elbow.rotation.x=-.76-.18*sin(t*1.8);hand.rotation.y=.16*sin(t*1.7)}
  })
 }
 return g
}
const guideHuman=makeHumanGuide(street,-18,3.6)
const sparks=Array.from({length:38},(_,i)=>b(street,[red,gold,0xff5e23][i%3],0,0,0,.135,.19,.058))
const puff=Array.from({length:7},()=>o(street,0xffe4c7,0,0,0,1,1,1))
const flash=new T.PointLight(0xff9533,0,7);street.add(flash)
// Procession ensemble follows the palanquin. One long-running loop keeps the beat as the player moves.
let ensemble=null,loadingSong=false
async function startSong(){
 if(!ctx||mute)return
 try{await ctx.resume()}catch{}
 if(ensemble||loadingSong)return
 loadingSong=true
 try{
 const res=await fetch('./beiguan.mp3')
 if(!res.ok)throw Error('Audio unavailable')
 const buffer=await ctx.decodeAudioData(await res.arrayBuffer())
 const source=ctx.createBufferSource(),volume=ctx.createGain()
 source.buffer=buffer;source.loop=true;volume.gain.value=0
 const pan=ctx.createStereoPanner?.()
 source.connect(volume)
 if(pan)volume.connect(pan).connect(ctx.destination)
 else volume.connect(ctx.destination)
 ensemble={volume,pan,source,level:0,side:0}
 source.start();mixSong()
 }catch{ensemble=null}finally{loadingSong=false}
}
function mixSong(){
 if(!ensemble)return
 let level=0,side=0
 if(!mute&&!document.hidden&&room<0){
 if(watching)level=.36;else if(mode==='walk'||mode==='sunset'){
 const q=procession.position,cinema=mode==='sunset'
 const dx=q.x-(cinema?0:P.x),dz=q.z-(cinema?5:P.z)
 const f=Math.max(0,Math.min(1,(16-Math.hypot(dx,dz))/12))
 level=.43*f*f*(3-2*f)
 side=Math.max(-.64,Math.min(.64,(dx*cos(cinema?0:angle)-dz*sin(cinema?0:angle))*.09))
 }else if(mode==='film'&&!paused&&movieTime>=10&&movieTime<15)level=.34
 }
 const t=ctx.currentTime
 if(Math.abs(level-ensemble.level)>.002||(!level&&ensemble.level)){
 ensemble.volume.gain.setTargetAtTime(level,t,(mute||document.hidden) ? .022 : (level ? .16 : .09))
 ensemble.level=level
 }
 if(ensemble.pan&&Math.abs(ensemble.side-side)>.02){
 ensemble.pan.pan.setTargetAtTime(side,t,.1);ensemble.side=side
 }
}
document.addEventListener('visibilitychange',mixSong)
document.addEventListener('pointerdown',()=>{if(ctx&&!mute&&(ctx.state!=='running'||!ensemble))startSong()})

let fxAge=4,fxX=0,fxZ=0,lastCall=-10,lastBeat=-1,lastBurst=-20,trail=0,subtitleEnd=0
function soundFX(type){
 if(!ctx||mute)return
 let t=ctx.currentTime
 if(type==='drum'){
 let v=ctx.createOscillator(),g=ctx.createGain()
 v.frequency.setValueAtTime(140,t);v.frequency.exponentialRampToValueAtTime(48,t+.18)
 g.gain.setValueAtTime(.14,t);g.gain.exponentialRampToValueAtTime(.0001,t+.34);v.connect(g).connect(ctx.destination);v.start();v.stop(t+.35)
 }else{
 for(let j=0;j<9;j++){
 let a=ctx.createBuffer(1,Math.floor(ctx.sampleRate*.13),ctx.sampleRate),v=ctx.createBufferSource(),q=a.getChannelData(0)
 for(let i=0;i<q.length;i++)q[i]=.17*(Math.random()-.5)*Math.exp(-i*7/q.length)
 v.buffer=a;v.connect(ctx.destination);v.start(t+.13*j+.05*Math.random())}
 }
}
function burst(x,z,t){fxX=x;fxZ=z;fxAge=0;lastBurst=t;soundFX('pop')}
function callout(line,t){
 $('call').textContent=line;$('call').hidden=false;subtitleEnd=t+3.4
 if(!mute&&window.speechSynthesis&&!speechSynthesis.speaking){
 let v=new SpeechSynthesisUtterance(line);v.lang='zh-TW';v.rate=1.05;v.volume=.73;speechSynthesis.speak(v)}
}
function onStreet(t,dt){
 glints.forEach((m,i)=>{m.scale.x=.11+.9*(.5+.5*sin(t*2.5+i));m.position.x=24*sin(78*i)+.36*sin(t+i)})
 junks.forEach((g,i)=>{g.position.y=-.57+.085*sin(1.5*t+i);g.rotation.z=.03*sin(t+i)})
 vendors.forEach((m,i)=>{m.walk(t+i,false);m.rotation.y=pi+.3*sin(t+i)})

 if(mode!=='film')trail=(trail+dt*2.7)%122
 if(mode==="film")trail=movieTime>=10&&movieTime<15?18+6*(movieTime-10)/5:72;let u=trail
 let x=u<42?u-21:u<61?21:u<103?82-u:-21,z=u<42?4:u<61?u-38:u<103?23:126-u
 paradePose(procession,u);procession.position.y=.054*sin(9*t);marchGuards(t);animateExtendedParade(t,u)

 marchers.forEach((m,i)=>m.walk(t+i,true))
 if((mode==='walk'||showDay)&&room<0){
 let dist=P.distanceTo(procession.position)
 if(!ensemble&&dist<10&&t-lastBeat>.58){soundFX('drum');lastBeat=t}
 let near=!watching&&!showDay&&vendors.find(m=>m.position.distanceTo(P)<4.7)
 if(near&&t-lastCall>7){callout(near.line,t);lastCall=t}
 if(dist<9&&t-lastBurst>9)burst(x+1,z+1.5,t)
 }
 if(t>subtitleEnd||mode!=='walk'||room>=0)$('call').hidden=true
 fxAge+=dt;flash.position.set(fxX,1,fxZ);flash.intensity=fxAge<1.2?17*abs(sin(fxAge*23)):0
 sparks.forEach((m,i)=>{let f=fxAge-(i%9)*.13;m.visible=f>=0&&f<2.7
 if(m.visible){let a=Math.min(f,.74);m.position.set(fxX+sin(i*87)*a*2.56,Math.max(.07,8*a-11*a*a),fxZ+cos(i*96)*a*2.46);m.rotation.set(f*7,i,a*4);if(f>.74)m.rotation.x=pi/2}})
 puff.forEach((m,i)=>{let a=fxAge-i*.18;m.visible=a>0&&a<1.5;if(m.visible){m.position.set(fxX+sin(i*2)*.53+a*.37,1.9*a,fxZ+cos(i));m.scale.setScalar(.78*sin(pi*a/1.5))}})
}

const insideCam=new T.PerspectiveCamera(50,1,.1,70),rooms=[],hosts=[],depth=[7,7,10],rose=0xff9279,bronze=0xc28236
function hall(i){
 const g=group(S),w=[7,6,4.9][i],base=[0x88251c,0x523224,0x275750][i],trim=[gold,0xe89637,0xf7d59a][i],robe=[red,0x362625,0xffedc6][i],d=depth[i]
 rooms.push(g)
 b(g,base,0,4,-5,22,9,.4);b(g,wood,0,8,6,22,.25,24)
 for(let x=-8;x<=8;x++)for(let z=-5;z<19;z++)b(g,[0xc18f6e,0xb98c70,0xb8856b,0xb68060][abs(x+z*3)%4],x,-.08,z,.988,.15,.988)
 for(let z=-4;z<=16;z+=2){
 b(g,wood,0,7.54,z,w*2,.48,.28)
 b(g,trim,0,7.27,z,w*2,.07,.28)
 }
 for(let s of [-1,1]){
 b(g,base,s*w,4,6,.28,8,23)
 for(let z=-4;z<17;z+=.45)b(g,wood,s*(w-.18),3,z,.17,6,.13)
 for(let z=-3;z<=d+1;z+=3){
 let x=s*(w-1.42)
 cy(g,i===0?0xa5a197:red,x,3.5,z,.61,7)
 for(let h of [.22,.58,6.1,6.42,6.87])cy(g,h==.22?ink:trim,x,h,z,.87,.19)
 if(i===0)for(let j=0;j<55;j++)o(g,bronze,x+.34*cos(j*.24),.84+j*.091,z+.34*sin(j*.24),.17,.19,.17)
 b(g,base,0,6.94,z,w*2,.57,.48)
 b(g,trim,0,6.64,z,w*2,.09,.51)
 lamp(g,x*.78,5.65,z,1.14)
 if(i===2){o(g,trim,x*.77,6.26,z,.93,.39,.38);b(g,trim,x*.64,6.29,z,.16,.54,.16).rotation.z=.7}
 }
 for(let a=0;a<7;a++)for(let j=0;j<9;j++){
 let x=s*(2.45+a*.32),y=1.53+j*.39
 cy(g,0xff6422,x,y,-4.48,.225,.24);o(g,gold,x,y+.12,-4.48,.17,.18,.17)}
 for(let k=0;k<3;k++){let x=s*(1.6+k*.37);cy(g,red,x,1.73,-1.13,.16,.8);o(g,0xffed7d,x,2.26,-1.13,.14,.33,.14)}
 cy(g,tile,s*2.47,1.71,-1,.56,.82)
 for(let j=0;j<7;j++){let x=s*2.47+sin(j*4)*.43;cy(g,tile,x,2.33,-1,.04,.93);o(g,j%2?rose:cream,x,2.81+.25*cos(j),-1,.47,.46,.4)}
 }
 // 佛龕、光背、神尊與供桌
 b(g,wood,0,3,-4.3,4.6,6,.55)
 for(let s of [-1,1])for(let j=0;j<3;j++)cy(g,trim,s*(1.85+j*.19),3.1,-3.9,.14,5.5)
 for(let j=0;j<42;j++)o(g,trim,1.38*sin(j*pi/21),3.31+1.38*cos(j*pi/21),-3.65,.19,.19,.16)
 o(g,bronze,0,3.28,-3.75,2.66,2.66,.24)
 b(g,red,0,.89,-3,4.7,1.76,2)
 for(let j=0;j<3;j++)b(g,trim,0,1.48+j*.17,-3,4.9-j*.25,.09,2.1)
 let skin=i==1?0x573524:0xffbf83
 o(g,robe,0,2.39,-2.89,1.66,1.98,1.23)
 o(g,robe,0,1.99,-2.66,2.21,.67,1.38)
 o(g,i==2?cream:ink,0,3.55,-2.99,1.13,1.37,1.04)
 o(g,skin,0,3.45,-2.78,.98,1.12,.91)
 for(let s of [-1,1]){
 b(g,ink,s*.17,3.47,-2.355,.15,.031,.033).rotation.z=-s*.13
 o(g,robe,s*.65,2.43,-2.55,.72,1.13,.76);o(g,skin,s*.26,2.57,-2.12,.36,.23,.29)
 b(g,trim,s*.2,2.81,-2.29,.11,.75,.11).rotation.z=-s*.51
 if(!i)for(let j=0;j<7;j++)o(g,gold,s*.54,3.93-j*.13,-2.48,.11,.13,.11)
 }
 b(g,0xa5422a,0,3.27,-2.36,.17,.04,.04)
 if(!i){cy(g,gold,0,4,-2.84,1.18,.31);b(g,ink,0,4.25,-2.82,1.49,.13,1.14);for(let j=-4;j<=4;j++)o(g,trim,j*.16,4.08,-2.22,.084,.32,.1)}
 if(i==2){o(g,cream,0,4.18,-2.93,.58,.68,.59);for(let j=0;j<13;j++)o(g,rose,1.06*sin(j*.48),1.9,-2.7+.77*cos(j*.48),.46,.51,.47)}
 sign(g,['天上聖母','功資拯濟','觀世音菩薩'][i],0,5.47,-3.32,4.15,1.1,['#881d14','#151c20','#174c4d'][i])
 b(g,wood,0,.69,-1,5.9,1.33,1.3)
 for(let h of [.17,1.24,1.36])b(g,trim,0,h,-1,6,.064,1.44)
 for(let x=-2;x<=2;x++)b(g,trim,x,.74,-.32,.42,.42,.11).rotation.z=pi/4
 for(let s of [-1,1])for(let j=-1;j<=1;j++)o(g,0xff8829,s*1.05+j*.29,1.55,-.78,.32,.34,.32)
 cy(g,bronze,0,1.62,-.8,1,.49);cy(g,gold,0,1.87,-.8,1.14,.1)
 for(let j=-1;j<=1;j++)cy(g,red,j*.12,2.17,-.8,.029,.68)
  // Architecture study: each hall gets its own spatial rhythm, relief carving, and shrine details.
 const darkWood=0x4d231c,verm=0x9f2921,paleStone=0x9d9e8c,bronzeGold=0xba852e
 const relief=(p,x,y,z,w,h,c)=>{b(p,darkWood,x,y,z,w,h,.085);b(p,c,x,y,z+.052,w*.94,h*.9,.045);for(let k=0;k<10;k++){let a=k*pi/5;let q=o(p,bronzeGold,x+w*.31*sin(a),y+h*.3*cos(a),z+.11,w*.12,h*.11,.09);q.rotation.z=-a}o(p,c,x,y,z+.16,w*.44,h*.46,.09)}
 // Stone entry threshold and distinct front hall / worship pavilion before the main shrine.
 const entryZ=d-1.4, pillarZ=i===2?[7.9,5.8,3.2,-.25]:[entryZ,3.9,-.3]
 for(let z of pillarZ){
  for(let s of [-1,1]){
   const x=s*(i===2?3.35:3.72),stone=(i===0&&z<1)||i===2
   put(g,new T.CylinderGeometry(.34,.38,1,8),stone?paleStone:verm,x,3.19,z,1,6.12,1)
   put(g,new T.CylinderGeometry(.55,.61,1,8),0x8f9588,x,.21,z,1,.42,1)
   for(let j=0;j<4;j++){b(g,j%2?trim:darkWood,x,6.02+j*.18,z,1.23+j*.12,.16,.83+j*.19);b(g,trim,x,6.06+j*.18,z+.43+j*.08,1.17+j*.12,.055,.06)}
   if(stone){for(let n=0;n<29;n++){let a=n*.39;let m=oval(g,0x737c72,x+.39*cos(a),.93+n*.17,z+.39*sin(a),.23,.23,.2);m.rotation.z=a}oval(g,0xc2ba99,x+.25,5.76,z+.42,.46,.36,.28)}
  }
  b(g,darkWood,0,6.67,z,w*1.73,.47,.61);b(g,trim,0,6.47,z+.34,w*1.73,.067,.075)
  for(let j=-4;j<=4;j++)relief(g,j*.72,6.55,z+.35,.65,.34,i===2?tile:verm)
 }
 for(let z=-3.6;z<=d+1;z+=.84){b(g,darkWood,0,7.7,z,w*1.88,.32,.2);for(let s of [-1,1])b(g,trim,s*(w*.76),7.38,z,.25,.11,.6)}
 for(let s of [-1,1]){
  for(let z=-3;z<d;z+=2.45){let x=s*(w-.24);let p=group(g,x,2.72,z);p.rotation.y=-s*pi/2;relief(p,0,0,0,1.85,2.45,i===2?0x28645c:verm);for(let k=-2;k<=2;k++)b(p,trim,k*.29,0,.17,.045,1.98,.05)}
  // carved altar wings and tiered offerings rather than a single flat wall
  for(let j=0;j<2;j++){let x=s*(2.95+j*.93);b(g,darkWood,x,1.44,-3.3,.88,2.85,1.3);b(g,trim,x,2.91,-2.65,1.0,.13,.13);for(let k=0;k<4;k++)relief(g,x,.85+k*.51,-2.61,.68,.43,verm);o(g,bronzeGold,x,3.21,-2.78,.57,.46,.52)}
  for(let j=0;j<4;j++){let x=s*(2.6+j*.52),z=-.9;cy(g,bronzeGold,x,1.52,z,.46,.28);o(g,[0xe29937,0xd94d2e,0x8aaf4b][j%3],x,1.77,z,.36,.35,.38)}
  // kneeling stools and side lanterns, outside the navigation lane
  for(let j=0;j<2;j++){let x=s*(1.95+j*.63),z=i===2?.45:1.0;b(g,darkWood,x,.16,z,.61,.29,.56);b(g,verm,x,.34,z,.69,.13,.61);b(g,trim,x,.4,z,.55,.025,.43)}
 }
 for(let z of [d-.45,4.15]){b(g,paleStone,0,.06,z,w*1.75,.13,.44);for(let s of [-1,1])b(g,0xd1c3a5,s*2.97,.14,z,1.32,.25,.52)}
 // Individual hall profiles, based on documented construction details.
 if(i===0){
  for(let s of [-1,1]){let x=s*2.7;put(g,new T.CylinderGeometry(.32,.36,1,8),paleStone,x,2.82,d+.35,1,5.65,1);b(g,0x4c4d45,x,5.74,d+.35,.92,.31,.89);b(g,0xb5914c,x,5.94,d+.35,1.03,.09,.98)}
  sign(g,'拜亭・戲臺',0,5.88,4.05,2.5,.52,'#74291f')
  for(let s of [-1,1]){for(let j=0;j<5;j++)o(g,trim,s*(.75+j*.22),4.82+.13*cos(j),-2.75,.28,.31,.16);b(g,verm,s*2.06,4.1,-3.42,.21,2.5,.29)}
 }else if(i===1){
  for(let s of [-1,1]){for(let j=0;j<4;j++)relief(g,s*(.72+j*.49),4.77,-3.18,.46,.55,0x9e4928);b(g,darkWood,s*2.15,4.1,-3.31,.28,2.33,.36)}
  for(let j=-3;j<=3;j++){b(g,trim,j*.52,5.97,-3.25,.44,.11,.36);o(g,0x9e4928,j*.52,6.16,-3.19,.38,.28,.39)}
 }else{
  for(let z of [7.9,5.15,2.8]){for(let s of [-1,1]){oval(g,bronzeGold,s*2.54,6.27,z,.84,.37,.33);oval(g,bronzeGold,s*2.14,6.34,z,.45,.26,.19).rotation.z=s*.48;for(let n=0;n<3;n++)b(g,trim,s*(2.05+n*.36),6.55+n*.11,z,.64,.13,.28)}}
  for(let n=0;n<24;n++)oval(g,0xdbab57,1.44*sin(n*pi/12),3.36+1.61*cos(n*pi/12),-3.32,.16,.32,.13).rotation.z=-n*pi/12
  sign(g,'觀音正殿',0,5.9,4.6,2.5,.53,'#24534b')
 }
 // Free standing bronze incense censer, gold handles and warm flickering lights.
 let urn=group(g,0,0,-.03);cy(urn,0x7b5739,0,.3,0,.57,.21);oval(urn,bronzeGold,0,.62,0,.95,.63,.82);cy(urn,0x5e412c,0,.9,0,1,.13);for(let s of [-1,1]){let q=new T.Mesh(new T.TorusGeometry(.19,.047,6,13),materials[bronzeGold]??new T.MeshStandardMaterial({color:bronzeGold}));q.position.set(s*.52,.79,0);urn.add(q)}
 for(let n=0;n<5;n++)cy(urn,red,(n-2)*.095,1.17,.05,.025,.6)

 batch(g)
 let m=person(g,1.65,1.75,[0x2b8173,0x395683,red][i],i===1?0xaba19a:ink);hosts.push(m)
 g.add(new T.PointLight(0xffb14e,17,12));g.children.at(-1).position.set(0,4,0)
 g.visible=false
}
places.forEach((_,i)=>hall(i))
// Reusable surface textures retain the existing colour palette and cost few draw calls.
function surfaceTexture(kind){const canvas=document.createElement('canvas');canvas.width=canvas.height=256;const c=canvas.getContext('2d');c.fillStyle='#eee9df';c.fillRect(0,0,256,256);let rand=761;const r=()=>{rand=(rand*1664525+1013904223)>>>0;return rand/4294967296}
 if(kind==='brick'){
  c.fillStyle='#afa59b';c.fillRect(0,0,256,256)
  for(let y=0;y<8;y++)for(let x=-1;x<5;x++){let v=185+Math.floor(r()*45),xx=x*64+(y%2)*32;c.fillStyle=`rgb(${v},${v-4},${v-8})`;c.fillRect(xx+2,y*32+2,60,28);c.fillStyle='rgba(255,255,255,.20)';c.fillRect(xx+2,y*32+2,60,2);c.fillStyle='rgba(79,55,36,.12)';c.fillRect(xx+2,y*32+28,60,2)}
 }else if(kind==='wood'){
  for(let j=0;j<180;j++){let x=r()*256;c.fillStyle=j%4?'rgba(75,49,28,.105)':'rgba(255,255,255,.19)';c.fillRect(x,0,.5+r()*2.8,256)}
  for(let j=0;j<65;j++){let x=r()*256,y=r()*256;c.fillStyle='rgba(80,52,36,.08)';c.fillRect(x,y,1+r()*2,30+r()*80)}
 }else if(kind==='tile'){
  for(let j=0;j<8;j++){c.fillStyle=j%2?'#b7aca0':'#f1e4d7';c.fillRect(j*32,0,32,256);c.fillStyle='rgba(61,44,31,.22)';c.fillRect(j*32,0,2,256)}
 }
 for(let j=0;j<4200;j++){let v=r(),x=r()*256,y=r()*256;c.fillStyle=v>.45?'rgba(87,68,50,.07)':'rgba(255,255,255,.13)';c.fillRect(x,y,1+r()*4,1+r()*3)}
 let tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=Math.min(4,R.capabilities.getMaxAnisotropy());tex.wrapS=tex.wrapT=T.RepeatWrapping;return tex
}
const surfaces={brick:surfaceTexture('brick'),wood:surfaceTexture('wood'),tile:surfaceTexture('tile'),stone:surfaceTexture('stone')}
function applySurface(tints,tex,rough=.86,metal=0){for(let tint of tints){let m=materials[tint];if(m){m.map=tex;m.roughness=rough;m.metalness=metal;m.needsUpdate=true}}}
applySurface([0xa6543d,0xa94c38,0xb6684b,0x9c513e,0xb8603e],surfaces.brick)
applySurface([wood,0x4d231c,0x602d24,0x663b29],surfaces.wood,.73)
applySurface([0x7b3d31,0x914b38,0x994c38,0x893f32,0x596159],surfaces.tile,.77)
applySurface([0xc18f6e,0xb98c70,0xb8856b,0xb68060,0x9d9e8c,0x8f9588,0xd1c3a5,0xe9d9b6],surfaces.stone,.85)
for(let tint of [gold,0xba852e,0xe89637,0xc28236])if(materials[tint]){materials[tint].roughness=.48;materials[tint].metalness=.32}

materials[0xf0371f].emissive.setHex(0x891602)
materials[0xffed7d].emissive.setHex(0xffcb31)
const QUESTIONS_PER_TEMPLE = 2
let room=-1,reading=false,ended=false,detail=false,lookYaw=0,lookPitch=0
async function load(){
 let csv=window.localCSV
 if(!window.standalone&&location.protocol.startsWith('http'))try{let timeout=new Promise((_,fail)=>setTimeout(fail,3000));let data=await Promise.race([fetch('data/questions.csv').then(r=>r.ok?r.text():''),timeout]);if(data.startsWith('group,question,'))csv=data}catch{}
 bank=csv.trim().split(/\r?\n/).slice(1).map(l=>l.split(','))
 if(bank.some(a=>a.length!=8)||names.some((_,i)=>pool(i).length<QUESTIONS_PER_TEMPLE))throw Error()
 $('start').disabled=false;$('start').textContent='觀看故事　→'
}
function pool(i){return bank.filter(a=>+a[0]===i)}
load().catch(()=>$('start').textContent='請檢查題庫格式')
function tone(ok){
 if(!ctx||mute)return;ctx.resume()
 for(let f of ok?[540,821,1300]:[135,88]){
 let v=ctx.createOscillator(),a=ctx.createGain(),t=ctx.currentTime
 v.type=ok?'sine':'triangle';v.frequency.value=f;v.frequency.exponentialRampToValueAtTime(ok?f*.98:f*.4,t+.36)
 a.gain.setValueAtTime(.115,t);a.gain.exponentialRampToValueAtTime(.0001,t+.64)
 v.connect(a).connect(ctx.destination);v.start();v.stop(t+.7)}
}
function panel(html){cancelTrip();dismissGuide();clearTimeout(tipTimer);mode='panel';goal=-1;keys={};release();$('modal').hidden=false;$('card').innerHTML=html;$('card').scrollTop=0}
function roam(){cancelTrip();dismissGuide();mode='walk';$('modal').hidden=true;$('hud').hidden=false;goal=-1;update()}
$('sound').onclick=()=>{mute=!mute;mixSong();if(!mute)startSong();if(mute)window.speechSynthesis?.cancel();$('sound').textContent=mute?'音效關':'音效開';tone(true)}
$('zoom').onclick=()=>{wide=!wide;update()}
const restart='<button onclick="location.reload()">重新挑戰</button>'
const review=()=>wrong.length?'<details><summary>錯題回顧（'+wrong.length+'）</summary>'+wrong.map(a=>'<p>'+a[1]+'<br><b>'+a[2]+'</b>　'+a[7]+'</p>').join('')+'</details>':''
// Three temple activities. Practice is unscored and can be repeated without losing quiz points.
function challenge(i){
 const title=['替漁船引路','跟著轎班打鼓','拼回蓮花窗'][i]
 const sub=['點選相鄰海面，繞過礁石，把船帶到右上角的燈火。','看鼓面依序亮起，再按相同順序敲鼓。','點一下方塊轉動 90 度，讓四片花瓣都朝向中央。'][i]
 panel('<small>'+places[i]+'　／　入廟任務</small><h2>'+title+'</h2>'+sub+'<div id="playmat"></div><div role="status" id="msg"></div><div id="tools"></div>')
 let mat=$('playmat'),msg=$('msg'),tools=$('tools'),finished=false
 function pass(){
 if(finished)return;finished=true;tone(true)
 mat.querySelectorAll('button').forEach(b=>b.disabled=true)
 msg.textContent=['船入港了！沿海居民常祈求媽祖保佑航行平安。','配合成功！鑼鼓能協助陣頭掌握動作節奏。','蓮花合起來了！再看看觀音佛祖座下的蓮花。'][i]
 tools.replaceChildren()
 button('tools','返回問答 →',ask).className='primary'
 }
 button('tools','再試一次',()=>challenge(i))
 button('tools','返回問答',ask)
 if(i===0){
 mat.className='bay'
 let current=12,rocks=[1,5,7,8,14],cells=[]
 let boat='<svg viewBox="0 0 64 64" style="float:none;margin:0;width:42px"><path fill="#9b3922" d="M5 41H59L49 55H15Z"/><path fill="#fff4d2" d="M29 4L9 37H29ZM34 11V37H54Z"/></svg>'
 function draw(){
 cells.forEach((el,j)=>{
 let on=abs(j%4-current%4)+abs((j>>2)-(current>>2))===1
 el.classList.toggle('near',on&&!rocks.includes(j));el.disabled=!on
 el.innerHTML=j===current?boat:j===3?'港口':rocks.includes(j)?'▲':on?'○':'·'
 el.setAttribute('aria-label',j===current?'船':j===3?'港口':rocks.includes(j)?'礁石':'海面 '+(j+1))})}
 for(let j=0;j<16;j++){
 let el=button('playmat','',()=>{
 if(rocks.includes(j)){msg.textContent='前面有礁石，試試有圓圈的海面。';tone(false);return}
 current=j;draw();msg.textContent='順風前進！';if(j===3)pass()})
 if(rocks.includes(j))el.className='rock'
 if(j===3)el.className='port'
 cells.push(el)}
 draw()
 }else if(i===1){
 mat.className='drums'
 const seq=[0,1,2,1,0],pads=[];let n=0,busy=false
 function hit(j){
 soundFX('drum');pads[j].classList.add('lit');setTimeout(()=>pads[j].classList.remove('lit'),300)}
 function demo(){
 if(busy||finished)return;busy=true;n=0
 msg.textContent='先看阿晴示範…'
 seq.forEach((j,k)=>setTimeout(()=>{if(mat.isConnected)hit(j)},540*k+200))
 setTimeout(()=>{if(!mat.isConnected)return;busy=false;msg.textContent='換你了！  ① → ② → ③ → ② → ①'},3000)}
 for(let j=0;j<3;j++)pads.push(button('playmat',String(j+1),()=>{
 if(busy||finished)return
 hit(j)
 if(j!==seq[n]){n=0;msg.textContent='從頭試一次　① → ② → ③ → ② → ①';return}
 n++;msg.textContent='已敲對 '+n+' / 5　'+seq.slice(n).map(v=>v+1).join(' → ')
 if(n===5)pass()}))
 button('tools','看示範',demo);demo()
 }else{
 mat.className='lotus'
 let turns=[1,2,1,3]
 turns.forEach((v,j)=>{
 const el=button('playmat','',()=>{turns[j]=(turns[j]+1)%4;draw();if(turns.every(x=>x===0))pass()})
 el.setAttribute('aria-label','旋轉花瓣 '+(j+1))
 el.innerHTML='<svg style="float:none;width:100%;margin:0" viewBox="0 0 100 100"><path d="M100 100 Q13 97 16 16 Q97 13 100 100" fill="#f8898d" stroke="#ffdb8b" stroke-width="3"/><path d="M100 100Q35 78 30 30Q78 35 100 100" fill="#ffe4c6"/><path fill="#efb340" d="M100 72 A28 28 0 0 0 72 100H100Z"/></svg>'
 function draw(){el.firstChild.style.transform='rotate('+([0,90,270,180][j]+turns[j]*90)+'deg)';msg.textContent='金色花心對齊了 '+turns.filter(x=>!x).length+' / 4 片'}
 draw()})
 }
}
// Encounter: approaching an uncleared temple host immediately starts two distinct random questions.
function meet(i){
 if(mode!=='walk'||done.includes(i))return
 idx=i
 pair=shuffle(pool(i)).slice(0,QUESTIONS_PER_TEMPLE)
 num=0
 ask()
}
function ask(){
 let a=pair[num];panel('<small>'+names[idx]+'　／　'+'第 '+(num+1)+' / '+QUESTIONS_PER_TEMPLE+' 題'+'</small><div>'+talk[idx]+'</div><h2>'+a[1]+'</h2><div id="answers"></div><button id="hint">請阿晴給我提示　H</button><span id="help" hidden></span>'+(num===0?'<div><button id="practice">廟宇小任務（選玩）</button></div>':''))
 if(num===0)$('practice').onclick=()=>challenge(idx)
 $('hint').onclick=()=>{if($('hint').hidden)return;clearTimeout(tipTimer);$('hint').hidden=true;mount('解題提示',a[6])}
 tipTimer=setTimeout(()=>{if(mode==='panel'&&$('hint'))$('hint').click()},12000)
 shuffle(a.slice(2,6)).forEach((v,i)=>{let e=document.createElement('button');e.className='ans';e.textContent='ABCD'[i]+'　'+v;$('answers').append(e);e.onclick=()=>answer(v===a[2])})
}
function answer(ok){
 let a=pair[num++];if(ok)score+=100;else wrong.push(a);tone(ok);update()
 panel('<small>'+names[idx]+'　・　香火值 '+score+'</small><h2 class="'+(ok?'good':'bad')+'">'+(ok?'✦ 答對了！　＋100':'✕ 這次答錯了')+'</h2><b>'+a[1]+'</b><p>解答　'+a[2]+'</p>'+a[7]+'<br><br><button class="primary" id="next">'+(num<QUESTIONS_PER_TEMPLE?'下一題':'領取印章')+' →</button>')
 $('next').onclick=num<QUESTIONS_PER_TEMPLE?ask:build
}
function release(){jx=jy=0;$('knob').style.transform='none'}
onkeydown=e=>{let k=e.key.toLowerCase();keys[k]=1;if(k==='h'&&!e.repeat){if(mode==='walk')guide();else if(mode==='panel'&&$('hint'))$('hint').click()}}
onkeyup=e=>delete keys[e.key.toLowerCase()]
onblur=()=>{keys={};release()}
let stick=$('stick')
stick.onpointerdown=e=>{stick.setPointerCapture(e.pointerId);stick.onpointermove(e)}
stick.onpointermove=e=>{if(!stick.hasPointerCapture(e.pointerId))return;let a=stick.getBoundingClientRect(),x=e.clientX-a.left-52,y=e.clientY-a.top-52,r=Math.max(30,Math.hypot(x,y));jx=x/r;jy=y/r;$('knob').style.transform='translate('+jx*30+'px,'+jy*30+'px)'}
stick.onlostpointercapture=release
let drag,dragY,view=R.domElement
view.onpointerdown=e=>{drag=e.clientX;dragY=e.clientY;view.setPointerCapture(e.pointerId)}
view.onpointermove=e=>{if(view.hasPointerCapture(e.pointerId)){angle-=(e.clientX-drag)*.007;drag=e.clientX}}
let hd=true,qualityFactor=1,qualityElapsed=0,qualityTime=0,qualityFrames=0,stableWindows=0,pixelScale=0;
const res=button($('viewControls')?'viewControls':'hud','畫質 · 自動',()=>{hd=!hd;qualityFactor=1;qualityElapsed=qualityTime=qualityFrames=stableWindows=0;res.textContent=hd?'畫質 · 自動':'畫質 · 省電';resize()})
res.id='resolution'
function qualityCeiling(){
 return Math.min(hd?(compact?1.5:2):1,Math.max(1,devicePixelRatio),Math.sqrt((hd?(compact?1800000:3000000):900000)/(innerWidth*innerHeight)));
}
function resize(){
 pixelScale=Math.max(.5,qualityCeiling()*qualityFactor);
 R.setPixelRatio(pixelScale);R.setSize(innerWidth,innerHeight);
}
function adaptResolution(rawDelta){
 // Ignore the initial load or a background-tab pause. Lower resolution before motion starts stalling.
 if(!hd||rawDelta<=0||rawDelta>.25)return;
 qualityElapsed+=rawDelta;qualityTime+=rawDelta;qualityFrames++;
 if(qualityElapsed<2.4)return;
 const mean=qualityTime/Math.max(1,qualityFrames),before=qualityFactor;
 if(mean>.0235){qualityFactor=Math.max(.55,qualityFactor*(mean>.034?.79:.88));stableWindows=0}
 else if(mean<.0178){if(++stableWindows>=3){qualityFactor=Math.min(1,qualityFactor+.10);stableWindows=0}}
 else stableWindows=0;
 qualityElapsed=qualityTime=qualityFrames=0;
 if(Math.abs(before-qualityFactor)>.035)resize();
}
onresize=()=>{qualityElapsed=qualityTime=qualityFrames=stableWindows=0;resize()};resize()
const P=hero.position,limit=()=>QUESTIONS_PER_TEMPLE*200
function button(parent,label,fn){
 let e=document.createElement('button');e.textContent=label;e.onclick=fn;$(parent).append(e);return e
}
const photoData={"steps":{"src":"assets/photos/steps.jpg","alt":"重建街石階","author":"吳玉婷","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0","source":"https://commons.wikimedia.org/wiki/File:View_from_upper_stairs_in_Chongjian_Street,_Tamsui.jpg","date":"2014-10-03","kind":"實景照片","title":"View from upper stairs in Chongjian Street, Tamsui.jpg"},"house16":{"src":"assets/photos/house16.jpg","alt":"重建街16號街屋","author":"小三可","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:%E6%B7%A1%E6%B0%B4%E9%87%8D%E5%BB%BA%E8%A1%9716%E8%99%9F%E8%A1%97%E5%B1%8B.jpg","date":"2022-01-01","kind":"實景照片","title":"淡水重建街16號街屋.jpg"},"lane":{"src":"assets/photos/lane.jpg","alt":"重建街老街屋群（九崁街坊）","author":"Rocio","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0","source":"https://commons.wikimedia.org/wiki/File:Old_brick_houses_in_Chongjian_Street,_Tamsui.jpg","date":"2014-05-18","kind":"實景照片","title":"Old brick houses in Chongjian Street, Tamsui.jpg"},"church":{"src":"assets/photos/church.jpg","alt":"淡水禮拜堂","author":"Diahf42","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0","source":"https://commons.wikimedia.org/wiki/File:Tamsui_church.JPG","date":"2012-03-03","kind":"實景照片","title":"Tamsui church.JPG"},"clinic":{"src":"assets/photos/clinic.jpg","alt":"滬尾偕醫館","author":"T Gordon Cheng","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Mackay_Mission_Hospital_2020-11-13.jpg","date":"2020-11-13","kind":"實景照片","title":"Mackay Mission Hospital 2020-11-13.jpg"},"ferry":{"src":"assets/photos/ferry.jpg","alt":"淡水渡船碼頭與河港遠景","author":"Taiwankengo","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:2020_Tamsui_Ferry_Pier.jpg","date":"2020-10-04","kind":"實景照片","title":"2020 Tamsui Ferry Pier.jpg"},"qingshui":{"src":"assets/photos/qingshui.jpg","alt":"淡水清水巖外觀","author":"T Gordon Cheng","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Tamsui_Qingshui_Temple_2020-11-13.jpg","date":"2020-11-13","kind":"實景照片","title":"Tamsui Qingshui Temple 2020-11-13.jpg"},"longshan":{"src":"assets/photos/longshan.jpg","alt":"淡水龍山寺入口與殿內","author":"Taiwankengo","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0","source":"https://commons.wikimedia.org/wiki/File:%E6%B7%A1%E6%B0%B4%E9%BE%8D%E5%B1%B1%E5%AF%BAFUJI9701.JPG","date":"拍攝日期未標註","kind":"實景照片","title":"淡水龍山寺FUJI9701.JPG"},"shih":{"src":"assets/photos/shih.jpg","alt":"淡水崎仔頂施家古厝","author":"Tigervanness","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:%E6%B7%A1%E6%B0%B4%E5%B4%8E%E4%BB%94%E9%A0%82%E6%96%BD%E5%AE%B6%E5%8F%A4%E5%8E%9D.jpg","date":"2025-09-06","kind":"實景照片","title":"淡水崎仔頂施家古厝.jpg"},"police":{"src":"assets/photos/police.jpg","alt":"淡水日本警官宿舍室內","author":"Taiwankengo","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:2020_Tamsui_Japanese_Police_Officer_Dormitory.jpg","date":"2020-01-29","kind":"實景照片","title":"2020 Tamsui Japanese Police Officer Dormitory.jpg"},"tada":{"src":"assets/photos/tada.jpg","alt":"多田榮吉故居外觀","author":"Taiwankengo","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:2019_Tamsui_TaDa_Eikichi_House_Anterior.jpg","date":"2019-09-25","kind":"實景照片","title":"2019 Tamsui TaDa Eikichi House Anterior.jpg"},"white":{"src":"assets/photos/white.jpg","alt":"淡水海關官邸（小白宮）","author":"李秉樺","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:%E6%B7%A1%E6%B0%B4%E9%97%9C%E7%A8%85%E5%8B%99%E5%8F%B8%E5%AE%98%E9%82%B8.jpg","date":"2016-10-17","kind":"實景照片","title":"淡水關稅務司官邸.jpg"},"oxford":{"src":"assets/photos/oxford.jpg","alt":"牛津學堂","author":"Kamakura","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/","source":"https://commons.wikimedia.org/wiki/File:Oxford_College,_Aletheia_University_20050702.jpg","date":"2005-07-02","kind":"實景照片","title":"Oxford College, Aletheia University 20050702.jpg"},"fort":{"src":"assets/photos/fort.jpg","alt":"淡水紅毛城","author":"Borwen","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:%E6%B7%A1%E6%B0%B4_%E7%B4%85%E6%AF%9B%E5%9F%8E.jpg","date":"2016-12-06","kind":"實景照片","title":"淡水 紅毛城.jpg"},"douglas":{"src":"assets/photos/douglas.jpg","alt":"得忌利士洋行","author":"lienyuan lee","license":"CC BY 3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0","source":"https://commons.wikimedia.org/wiki/File:%E6%B7%A1%E6%B0%B4%E5%BE%97%E5%BF%8C%E5%88%A9%E5%A3%AB%E6%B4%8B%E8%A1%8C_Tamsui_Douglas_Lapraik_%5E_Co._-_panoramio.jpg","date":"2013-04-17","kind":"實景照片","title":"淡水得忌利士洋行 Tamsui Douglas Lapraik ^ Co. - panoramio.jpg"},"yinshan":{"src":"assets/photos/yinshan.jpg","alt":"淡水鄞山寺正面","author":"TsunaLu(Adsa562)","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:%E6%B7%A1%E6%B0%B4%E9%84%9E%E5%B1%B1%E5%AF%BA%E6%AD%A3%E9%9D%A2-20190607-01.jpg","date":"2019-06-07","kind":"實景照片","title":"淡水鄞山寺正面-20190607-01.jpg"},"customs":{"src":"assets/photos/customs.jpg","alt":"淡水海關碼頭","author":"Ianbu","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:%E6%B7%A1%E6%B0%B4%E6%B5%B7%E9%97%9C%E7%A2%BC%E9%A0%AD.JPG","date":"2015-07-05","kind":"實景照片","title":"淡水海關碼頭.JPG"},"fuyou":{"src":"assets/photos/fuyou.jpg","alt":"淡水福佑宮外觀","author":"Nagono","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0","source":"https://commons.wikimedia.org/wiki/File:Tamsui_Fuyou_Temple_20120430.jpg","date":"2012-04-30","kind":"實景照片","title":"Tamsui Fuyou Temple 20120430.jpg"},"fuyou-interior":{"src":"assets/photos/fuyou-interior.jpg","alt":"福佑宮殿內","author":"Adam Jones from Kelowna, BC, Canada","license":"CC BY-SA 2.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0","source":"https://commons.wikimedia.org/wiki/File:Interior_of_Fuyou_Temple_-_Tamsui_-_Taipei_-_Taiwan_(47827574492).jpg","date":"2019-05-18","kind":"實景照片","title":"Interior of Fuyou Temple - Tamsui - Taipei - Taiwan (47827574492).jpg"},"qingshui-old":{"src":"assets/photos/qingshui-old.jpg","alt":"約1970年的淡水清水巖","author":"蔡坤煌（提供者：蔡葉偉）","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0","source":"https://commons.wikimedia.org/wiki/File:Tamsui_Qingshui_Temple_ca._1970.jpg","date":"約1970年","kind":"歷史影像","title":"Tamsui Qingshui Temple ca. 1970.jpg"},"church-old":{"src":"assets/photos/church-old.jpg","alt":"約1970年的淡水禮拜堂與周邊","author":"蔡坤煌（提供者：蔡葉偉）","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0","source":"https://commons.wikimedia.org/wiki/File:Danshuei_Church_and_surroundings_ca._1970.jpg","date":"約1970年","kind":"歷史影像","title":"Danshuei Church and surroundings ca. 1970.jpg"},"oxford-old":{"src":"assets/photos/oxford-old.jpg","alt":"馬偕與學生在牛津學堂前（歷史照片，後期數位上色）","author":"臺灣古寫真上色（手工數位上色；原攝影者未註明）","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:George_Leslie_Mackay_and_his_disciples_at_the_Oxford_College.jpg","date":"1882年牛津學堂創建後至1901年前；後期上色","kind":"歷史影像","title":"George Leslie Mackay and his disciples at the Oxford College.jpg"},"port-old":{"src":"assets/photos/port-old.jpg","alt":"約1970年淡水港（非特定渡船頭位置）","author":"蔡坤煌（提供者：蔡葉偉）","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0","source":"https://commons.wikimedia.org/wiki/File:At_the_Tamsui_Port_ca._1970.jpg","date":"約1970年","kind":"歷史影像","title":"At the Tamsui Port ca. 1970.jpg"},"fort-old":{"src":"assets/photos/fort-old.jpg","alt":"約1970年通往紅毛城的道路","author":"蔡坤煌（提供者：蔡葉偉）","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0","source":"https://commons.wikimedia.org/wiki/File:Road_to_the_Fortress_San_Domingo,_Tamsui_(as_British_Consulate_from_1861_to_March_1972)_ca._1970.jpg","date":"約1970年","kind":"歷史影像","title":"Road to the Fortress San Domingo, Tamsui (as British Consulate from 1861 to March 1972) ca. 1970.jpg"},"qingshui-interior":{"src":"assets/photos/qingshui-interior.jpg","alt":"清水巖殿內","author":"阿道","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Interior_of_Tamsui_Qingshui_Temple-01.2024-08-22.jpg","date":"2024-08-22","kind":"實景照片","title":"Interior of Tamsui Qingshui Temple-01.2024-08-22.jpg"}}
const placePhotos={"重建街石階":["steps"],"重建街16號":["house16"],"九崁街坊":["lane"],"淡水禮拜堂":["church-old","church"],"滬尾偕醫館":["clinic"],"渡船頭":["ferry","port-old"],"清水巖廟口":["qingshui-old","qingshui","qingshui-interior"],"龍山寺市集":["longshan"],"施家古厝":["shih"],"日本警官宿舍":["police"],"多田榮吉故居":["tada"],"小白宮":["white"],"牛津學堂":["oxford-old","oxford"],"紅毛城":["fort","fort-old"],"得忌利士洋行":["douglas"],"鄞山寺":["yinshan"],"淡水海關碼頭":["customs"],"福佑宮媽祖廟":["fuyou","fuyou-interior"]}
const templePhotos=[['fuyou','fuyou-interior'],['qingshui','qingshui-interior','qingshui-old'],['longshan']]
const archive='https://www.tshs.ntpc.gov.tw/xmdoc/cont?sid=0L278517970333728749&xsmsid=0L278361548074264140'
const views=[
 ['重建街石階',-12,-7,4,'猜猜這條街以前叫什麼？','它以前叫九崁街。想像帆船靠在福佑宮前的碼頭，你要從河邊把貨送上山，第一步就得爬這段石階。回頭看看，港口和山城是怎麼連起來的？'],
 ['重建街16號',-9,-17,14,'門口曾經有一場婚禮！','1984 年 5 月 26 日，攝影師在這戶人家留下婚禮影像。這裡也曾是中醫師陳其宗行醫的地方。房子蓋在坡地上，屋內有三層高低落差。看看現在的街屋入口；也可從下方老照片展覽連結回顧昔日婚禮。'],
 ['九崁街坊',2,-16,6,'看看以前的街屋留下了什麼？','從前小朋友在屋前玩耍，貓狗也出現在鏡頭裡。後來街道面臨拓寬，居民為保留老屋奔走。老街留住了哪些生活記憶？'],
 ['淡水禮拜堂',-13,-30,18,'找一找左邊的高鐘塔。','1872 年，馬偕租來的房子同時用作教堂、診所和學校。後來他兒子偕叡廉設計了現在的紅磚禮拜堂。切換約1970年的歷史影像與較新的實景照，哪個細節讓你一眼就認出它？'],
 ['滬尾偕醫館',12,-30,17,'如果這棟房子能說話……','1879 年，一筆來自馬偕船長遺孀的捐款，讓馬偕醫師得以興建醫院。1884 年戰火波及淡水，受傷的軍民在這裡接受救治。你能從照片找出入口嗎？'],
 ['渡船頭',0,24,1,'以前，過河要等一艘船。','如今渡船仍連結淡水與八里。切換今日渡船碼頭遠景與約1970年的淡水港影像，觀察河岸景色如何改變。'],
 ['清水巖廟口',0,3,11,'看看以前的祖師廟。','比較約1970年清水巖與較新的外觀、殿內照片，觀察門口與屋頂的變化。想像端午晚上的暗訪隊伍要從這裡出發，街坊會站在哪裡看？'],
 ['龍山寺市集',19,3,13,'市場裡藏著一座寺廟。','淡水龍山寺緊鄰清水街，街屋和市場把它包圍起來，寺院因此顯得面窄又深。找找入口的石柱，等一下進去再比對看看。']
]
const newStops=[
 ['施家古厝',38,-33,'清代合院有什麼特別？','崎仔頂市場附近的施家古厝保存了閩南合院格局，也記錄淡水商人經營農產加工與船運的歷史。找找紅磚、木門和護龍。','https://www.tshs.ntpc.gov.tw/xmdoc/cont?sid=0P225523766198842071&xsmsid=0g245655848901208901'],
 ['日本警官宿舍',51,-33,'走廊裡曾有人跳舞！','日治時期的高階警官宿舍，後來因住戶需求擴建緣側。這種木造住宅和台灣傳統街屋有哪些不同？','https://www.tshs.ntpc.gov.tw/xmdoc/cont?sid=0L168394742856056491&xsmsid=0G330618369773997188'],
 ['多田榮吉故居',38,-19,'山坡上有座木屋。','多田榮吉故居位於埔頂半山腰，保留紅檜木構與日式黑瓦，也見證早期住宅引進自來水的歷史。','https://www.tshs.ntpc.gov.tw/xmdoc/cont?sid=0L271536588074264140&xsmsid=0L271515544528923536'],
 ['小白宮',51,-19,'數一數白色拱廊！','淡水海關官邸的歷史與開港通商密切相關。如今小白宮以白色拱廊聞名。站在高處，想想海關為什麼靠近港口。','https://www.tshs.ntpc.gov.tw/xmdoc/cont?sid=0K268558746668286531&xsmsid=0K268371586810113165'],
 ['牛津學堂',38,-17,'這是中西合璧的學堂。','馬偕創辦的學校融合傳統院落與西式建築元素，是台灣近代教育的重要見證。','https://www.tamsui.ntpc.gov.tw/home.jsp?id=fcda05248872e5b5'],
 ['紅毛城',51,-17,'城堡守望著淡水河。','今日紅毛城主堡由荷蘭人於1644年興建，後來英國曾租用作領事館。這裡記錄淡水與世界的交流。','https://www.tshs.ntpc.gov.tw/xmdoc/cont?sid=0L271521471889545285&xsmsid=0L271515544528923536'],
 ['得忌利士洋行',34,20,'貨物從哪裡來？','商船與洋行讓淡水成為貿易港。得忌利士洋行以航運與貿易聞名，留存的倉庫見證繁忙的港口生活。','https://www.tshs.ntpc.gov.tw/xmdoc/cont?sid=0L271535189378174143&xsmsid=0L271515544528923536'],
 ['鄞山寺',45,20,'定光古佛守護移民。','鄞山寺由閩西汀州移民建立，供奉定光古佛，兩旁廂房也曾作同鄉住宿之用。','https://www.tshs.ntpc.gov.tw/xmdoc/cont?sid=0L285489625491907814&xsmsid=0G245657616718137468'],
 ['淡水海關碼頭',56,22,'船靠岸後要做什麼？','海關碼頭的石砌岸壁和港務倉庫保存了淡水通商歷史。想像工人搬運貨物、船員停泊補給的景象。','https://www.tshs.ntpc.gov.tw/xmdoc/cont?sid=0l271533004032833587&xsmsid=0l271515544528923536']
];for(let [name,x,z,headline,words,url] of newStops)views.push([name,x,z,null,headline,words,url]);
views.push(['福佑宮媽祖廟',-19,1,null,'從港口走來的媽祖信仰','福佑宮位在淡水老街，主祀媽祖，是地方信仰與河港商業生活的重要見證。看看照片中的屋脊、廟門與燈籠，再親自走入遊戲中的廟殿觀察。','https://tcmb.culture.tw/zh-tw/detail?id=19850819000041&indexCode=BOCH_CountryCulture_11'])
let discovered=new Set(),pathWalk=[],stopAt=-1,stuckTime=0
const historyBtn=button($('rightControls')?'rightControls':'hud','古蹟探索 0/'+views.length,showAtlas);historyBtn.id='historyBtn'
function canWalk(x,z){
 // Match the actual rotated building footprints, trunks and planters at the widened alley.
 for(const a of alleySolids){const p=a.p,dx=x-p.position.x,dz=z-p.position.z,c=cos(p.rotation.y),q=sin(p.rotation.y);const lx=dx*c-dz*q-(a.x||0),lz=dx*q+dz*c-(a.z||0);if(Math.abs(lx)<a.w/2+.32&&Math.abs(lz)<a.d/2+.32)return false;}
 // Keep the player outside the actual projecting wings of Shih House.
 if(z<-33.15&&z>-35.5&&Math.abs(x-38)<4.55)return false;
 if(z>=19&&z<=25.35&&x>=23&&x<=60)return true
 if(z<=-28.45&&z>=-35&&x>=18.32&&x<=25)return true
 if(z<=-32&&z>=-35&&x>=19&&x<=32)return true
 if(x>=29&&x<=61&&z>=-34&&z<=-16)return (z>=-34&&z<=-29)||(z>=-19&&z<=-16)||(x<=33)||(x>=58)

 if(z<.5){
 if(z> -13)return abs(abs(x)-12)<=1.66
 if(z< -32||abs(x)>21.5)return false
 return z>=-18.8||z<=-28.45||abs(x)<=1.78||abs(x)>=18.32
 }
 if(z>25.35||abs(x)>23.25)return false
 if(z<2.4&&abs(x-24)<2.12)return false
 return z<=7.1||z>=19||abs(x)<=2.5||abs(x)>=17.5
}
function findTrail(x,z){
 let start=[Math.round(P.x),Math.round(P.z)]
 if(!canWalk(...start)){
 let close=[]
 for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){let q=[start[0]+a,start[1]+b];if(canWalk(...q))close.push(q)}
 start=close.sort((a,b)=>Math.hypot(a[0]-P.x,a[1]-P.z)-Math.hypot(b[0]-P.x,b[1]-P.z))[0]
 }
 if(!start)return []
 let queue=[start],prior=new Map([[String(start),null]])
 for(let i=0;i<queue.length;i++){
 let q=queue[i]
 if(q[0]===x&&q[1]===z){
 let list=[];while(q){list.push(q);q=prior.get(String(q))}return list.reverse()}
 for(let [dx,dz] of [[0,-1],[1,0],[-1,0],[0,1]]){
 let next=[q[0]+dx,q[1]+dz]
 if(!prior.has(String(next))&&canWalk(...next)){queue.push(next);prior.set(String(next),q)}
 }}
 return []
}
// A straight street segment is one waypoint, not a stop at every grid square.
function compressTrail(route){
 if(route.length<3)return route;
 const out=[route[0]];
 for(let i=1;i<route.length-1;i++){
  const a=route[i-1],b=route[i],c=route[i+1];
  if(b[0]-a[0]!==c[0]-b[0]||b[1]-a[1]!==c[1]-b[1])out.push(b);
 }
 out.push(route[route.length-1]);return out;
}
function cancelTrip(){stopAt=-1;pathWalk=[];stuckTime=0}
function travel(i,temple=false){
 roam();wide=false;streetView=false;angle=.08
 if(temple){goal=i;pathWalk=compressTrail(findTrail(X[i],1))}
 else{stopAt=i;pathWalk=compressTrail(findTrail(views[i][1],views[i][2]))}
 update()
}
const waymarks=views.map((v,i)=>{
 let node=button('hud',v[0],()=>travel(i));node.className='memoryPin';node.hidden=true;return node})
const hudProject=new T.Vector3();
function plotStops(cam){
 for(let i=0;i<waymarks.length;i++){
 let node=waymarks[i],v=views[i]
 if(mode!=='walk'||room>=0||watching||stopAt>=0||goal>=0){node.hidden=true;continue}
 const q=hudProject.set(v[1],altitude(v[2])+1.22,v[2]).project(cam)
 node.hidden=abs(q.x)>.8||abs(q.y)>.69||(!wide&&Math.hypot(v[1]-P.x,v[2]-P.z)>14)||(wide&&i>=8&&i%2===1)
 if(!node.hidden){
 const label=(discovered.has(i)?'✓ ':'◆ ')+(wide&&innerWidth<700?String(i+1):v[0]);if(node.textContent!==label)node.textContent=label;
 node.style.left=((q.x+1)*50).toFixed(2)+'%';node.style.top=((1-q.y)*50).toFixed(2)+'%'}
 }}

function showAtlas(){
 if(room>=0||watching||mode!=='walk')return
 panel('<small>滬尾散步　／　已探訪 '+discovered.size+' 站</small><h2>淡水時光探索手冊</h2>按地名讓阿晴帶路。全部景點皆可在遊戲內看實景照片，部分另有歷史影像可切換。<div id="historyList"></div><button onclick="roam()">繼續散步</button>')
 views.forEach((v,i)=>{
 let row=document.createElement('div');row.id='line'+i;$('historyList').append(row)
 button(row.id,(discovered.has(i)?'✓ ':'↗ ')+v[0],()=>travel(i))
 button(row.id,'看照片',()=>story(i,false))
 })
}
function photoGallery(){
 return '<div id="memory"><div id="photoFrame"><a id="photoFull" target="_blank" rel="noopener noreferrer" title="開啟完整照片"><img id="snap" alt="" decoding="async"></a></div><div id="photoSwitch"></div><div id="photoCaption" aria-live="polite"></div><div id="photoCredit"></div></div>'
}
function loadGallery(keys){
 const pics=keys.map(k=>photoData[k]).filter(Boolean)
 if(!pics.length)return
 let current=0
 const show=(n)=>{
  current=(n+pics.length)%pics.length;const p=pics[current]
  $('snap').alt=p.alt;$('snap').src=p.src;$('photoFull').href=p.src
  $('photoCaption').textContent=p.kind+' ・ '+p.alt+' ・ '+p.date
  $('photoCredit').replaceChildren()
  const author=document.createElement('span');author.textContent='攝影／'+p.author+' ・ 已縮圖與壓縮 ・ '
  $('photoCredit').append(author)
  for(const [label,url] of [[p.license,p.licenseUrl],['原始照片',p.source]]){
   const a=document.createElement('a');a.textContent=label;a.href=url;a.target='_blank';a.rel='noopener noreferrer';$('photoCredit').append(a)
  }
  if(pics.length>1)$('photoCounter').textContent=(current+1)+' / '+pics.length
 }
 $('snap').onerror=()=>{$('snap').alt='本機照片載入失敗；可點選下方原始照片。'}
 if(pics.length>1){
  button('photoSwitch','上一張',()=>show(current-1))
  let num=document.createElement('span');num.id='photoCounter';$('photoSwitch').append(num)
  button('photoSwitch','下一張',()=>show(current+1))
 }
 show(0)
}
function story(i,visit=true){
 if(visit)discovered.add(i)
 historyBtn.textContent='古蹟探索 '+discovered.size+'/'+views.length
 const [name,x,z,k,headline,words,url]=views[i]
 const museum=k?'<a href="'+archive+'" target="_blank" rel="noopener noreferrer">淡水古蹟博物館老照片展覽</a>':url?'<a href="'+url+'" target="_blank" rel="noopener noreferrer">官方古蹟資料</a>':''
 panel('<small>淡水記憶　／　'+(i+1)+' · '+views.length+'</small><h2>'+name+'</h2>'+photoGallery()+'<p>'+words+'</p><p class="museumLink">'+museum+'</p><div id="out"></div>')
 mount('時光說書',headline);loadGallery(placePhotos[name])
 if(!visit)button('out','帶我去',()=>travel(i)).className='primary'
 button('out','探索手冊',()=>{roam();showAtlas()})
 button('out','繼續走',roam)
}
// Characters are non-solid: their visual meshes never block or push another character.
function turnActor(actor,targetYaw,dt){
 const diff=Math.atan2(sin(targetYaw-actor.rotation.y),cos(targetYaw-actor.rotation.y));
 actor.rotation.y+=diff*(1-Math.exp(-9*dt));
}
function followGuide(actor,tx,tz,dt){
 const p=actor.position,dx=tx-p.x,dz=tz-p.z,d=Math.hypot(dx,dz);
 if(d<.06)return false;
 const step=Math.min(d,8.5*dt,d*(1-Math.exp(-7*dt)));
 p.x+=dx*step/d;p.z+=dz*step/d;
 turnActor(actor,Math.atan2(dx,dz),dt);
 return step>.0001;
}
function streetMove(nx,nz,z){
 const steps=Math.max(1,Math.ceil(Math.hypot(nx-P.x,nz-P.z)/.12)),dx=(nx-P.x)/steps,dz=(nz-P.z)/steps;
 for(let i=0;i<steps;i++){
 if(canWalk(P.x+dx,P.z))P.x+=dx;
 if(canWalk(P.x,P.z+dz))P.z+=dz;
 }
 P.y=altitude(P.z)
 let j=X.findIndex(u=>abs(u-P.x)<1.28)
 if(P.z>=.5&&j>=0&&nz<.62&&z<0){switchPlace(j);return}
 if(goal<0&&stopAt<0){
 let i=views.findIndex((q,n)=>!discovered.has(n)&&Math.hypot(q[1]-P.x,q[2]-P.z)<1.82)
 if(i>=0)story(i)
 }
}

function switchPlace(i){
 let prev=room;room=i;if(i<0)guideHuman.position.set(X[prev]-1,0,3);window.speechSynthesis?.cancel();street.visible=i<0;rooms.forEach((g,j)=>g.visible=i==j)
 P.set(i<0?X[prev]:0,0,i<0?3:depth[i])
 hero.rotation.y=i<0?0:pi;keys={};release();detail=false;wide=false;streetView=false;angle=.23;lookYaw=lookPitch=0
 sky.intensity=i<0?1.85:1.22;sun.intensity=i<0?2.1:1.43
 view.classList.remove('fade');void view.offsetWidth;view.classList.add('fade');roam()
}
function update(){
 $('points').textContent=(room<0?'老街':places[room])+'　'+score+' 分 · '+done.length+'/3'
 $('route').replaceChildren();$('tags').replaceChildren()
 $('zoom').textContent=room<0?(wide?'街景':streetView?'俯視':'全景'):(detail?'返回':'近看')
 if(room<0){
 places.forEach((n,i)=>{
 let label=(done.includes(i)?'✓ ':'')+n
 let go=()=>travel(i,true)
 button('route',label,go)
 let e=button('tags',label,go);e.className='tag';e.hidden=true})
 $('status').textContent=stopAt>=0?'前往 '+views[stopAt][0]+' ⋯':goal>=0?'沿街前往 '+places[goal]+' ⋯':'點「古蹟探索」走訪新街區'
 }else{
 let ok=done.includes(room)
 if(!ok){let walk=()=>{detail=false;goal=room;update()};button('route','找'+names[room],walk);let e=button('tags',names[room],walk);e.className='tag';e.hidden=true}
 button('route','殿內導覽',()=>{const i=room,links=['https://taiwangods.moi.gov.tw/html/Cultural/3_0011.aspx?i=145','https://www.tshs.ntpc.gov.tw/xmdoc/cont?sid=0K268566724426354218&xsmsid=0K268371586810113165','https://taiwangods.moi.gov.tw/html/Cultural/3_0011.aspx?i=160'];panel('<small>'+places[i]+' · 建築觀察</small><h2>'+gods[i]+'</h2>'+photoGallery()+facts[i]+'<p>'+['觀察入口八角石柱、拜亭與正殿龍柱。','留意正殿功資拯濟匾額，以及木雕、石雕與神龕。','比較狹長的進深、石龍柱與木構飛魚托木。'][i]+'</p><a href="'+links[i]+'" target="_blank" rel="noopener noreferrer">官方文化資料與圖像</a><p>3D場景為參考史料的藝術重建，非逐寸測繪。</p><button onclick="roam()">繼續參觀</button>');mount('殿內導覽','拖動畫面可左右環視，也能向上觀察雕刻和屋架。');loadGallery(templePhotos[i])})
 button('route','回老街',()=>switchPlace(-1))
 $('status').textContent=detail?'近看神龕 · 點返回繼續移動':ok?'已集印，往後走可離開':'走近'+names[room]+'自動抽出兩題 · 往後走回老街'
 }
}
$('start').onclick=()=>{try{ctx=new (window.AudioContext||window.webkitAudioContext)();startSong()}catch{}$('intro').hidden=true;P.set(-20,0,4);playStory()}
$('zoom').onclick=()=>{cancelTrip();goal=-1;if(room<0){if(wide){wide=false;streetView=true}else if(streetView){streetView=false}else wide=true}else detail=!detail;lookYaw=lookPitch=0;update()}
$('book').onclick=()=>panel('<small>阿晴的集印冊</small><h2>老街三廟尋印</h2>福佑宮右方可沿石階登上重建街，點「古蹟探索」可帶路至18站。此圖為教學縮景，非實際地圖。按「日夜」觀看縮時，選擇時段後按「套用」可固定光線。「自動」會讓日夜循環。從兩側巷道繞過市集，走到碼頭再由中央小巷折返。點右上方畫質鍵切換自動流暢畫質與省電；右上「全景／街景／俯視」可切換三種視角。「視角」可選自動、第一人稱或俯視；自動模式在狹窄巷道切換，第一人稱以前後鍵行走、左右鍵平滑轉向，可同時按鍵邊走邊轉彎，也可拖曳環視。靠近三位街坊即自動抽出兩題；第一題可選玩引船、打鼓或拼蓮花，練習不加扣分。靠近攤販聽叫賣，按「看遶境」切換觀看舞龍、雙獅、神將、神轎、神童與花車，各隊伍都有自己的行進動作。按「回到角色」繼續走動。跟著神轎聽北管風格的嗩吶與鑼鼓。走近隊伍會聽得更清楚。<p>用方向鍵、WASD 或搖桿移動。沿街走到廟前，往門內走。也能直接點廟名。進殿後，按近看觀察神龕，按殿內導覽讀故事。<p>每廟 '+QUESTIONS_PER_TEMPLE+' 題，每題 100 分。集滿三章且達 '+limit()+' 分就通關。走路時按 H 可叫阿晴帶路。答題時按 H 會出現線索，等 12 秒也會自動提示。</p>'+places.map((n,i)=>(done.includes(i)?'✓ ':'○ ')+n+' · '+gods[i]).join('<br>')+review()+'<p><button onclick="roam()">繼續</button> '+(room<0?'<button onclick="playStory()">重看動畫</button> ':'')+restart+'</p>')
function build(){
 done.push(idx);update()
 if(done.length<3){roam();return}
 let win=score>=limit()
 panel('<small>收齊三枚印章　／　'+score+' 分</small><h2>'+(win?'三廟尋印成功':'再走一趟老街')+'</h2>'+(win?'阿晴：「從河港的媽祖到市場裡的觀音，你把三座廟的故事都帶回來了！」':'阿晴：「還差 '+(limit()-score)+' 分。看看錯題，下一次換你當我的導覽員！」')+review()+'<p><button onclick="roam()">留在殿內</button> '+restart+'</p>')
}
view.onpointerdown=e=>{drag=e.clientX;dragY=e.clientY;view.setPointerCapture(e.pointerId)}
view.onpointermove=e=>{if(view.hasPointerCapture(e.pointerId)){if(room<0&&eyeMode){eyeYaw-=(e.clientX-drag)*.006;eyePitch=Math.max(-.65,Math.min(.65,eyePitch-(e.clientY-dragY)*.005))}else if(room<0){let max=streetView?1.35:.48;angle=Math.max(-max,Math.min(max,angle-(e.clientX-drag)*.006))}else{lookYaw=Math.max(-1.45,Math.min(1.45,lookYaw-(e.clientX-drag)*.008));lookPitch=Math.max(-.65,Math.min(.78,lookPitch+(e.clientY-dragY)*.006))}drag=e.clientX;dragY=e.clientY}}
function move(t,dt){
 if(detail)return
 let k=(a,b)=>keys[a]||keys[b]||0,x=k('d','arrowright')-k('a','arrowleft')+jx,z=k('s','arrowdown')-k('w','arrowup')+jy
 if(goal>=0||stopAt>=0){
 if(x||z){cancelTrip();goal=-1;update()}
 else if(room>=0){x=1.65-P.x;z=1.75-P.z}
 else{
 while(pathWalk.length&&Math.hypot(pathWalk[0][0]-P.x,pathWalk[0][1]-P.z)<.055)pathWalk.shift()
 if(pathWalk.length){x=pathWalk[0][0]-P.x;z=pathWalk[0][1]-P.z}
 else if(stopAt>=0){let i=stopAt;if(Math.hypot(views[i][1]-P.x,views[i][2]-P.z)<1.8)story(i);else{cancelTrip();update()}return}
 else if(goal>=0&&Math.abs(P.x-X[goal])<1.28&&P.z<1.3)z=-1;else{cancelTrip();goal=-1;update();return}
 }}
 const manualEye=room<0&&eyeMode&&goal<0&&stopAt<0;
 if(manualEye){const turn=Math.max(-1,Math.min(1,x)),forward=Math.max(-1,Math.min(1,-z));eyeTurnSpeed+=(turn*1.9-eyeTurnSpeed)*(1-Math.exp(-9*dt));eyeYaw-=eyeTurnSpeed*dt;const speed=forward*.62;x=-sin(eyeYaw)*speed;z=-cos(eyeYaw)*speed;if(Math.abs(forward)>.08)eyePitch*=Math.exp(-2*dt);}else eyeTurnSpeed=0;
 let r=Math.hypot(x,z),moved=0
 if(r>.02){
 const automatic=goal>=0||stopAt>=0;
 let step=automatic?Math.min(r,dt*(room<0?6.5:3.5))/r:dt*(room<0?6.5:3.5)/Math.max(1,r)
 let nx=P.x+step*x,nz=P.z+step*z
 if(room<0){
 const oldX=P.x,oldZ=P.z;
 streetMove(nx,nz,z);
 if(room<0){moved=Math.hypot(P.x-oldX,P.z-oldZ);if(moved>.002)turnActor(hero,Math.atan2(P.x-oldX,P.z-oldZ),dt);if(goal>=0||stopAt>=0){stuckTime=moved<dt*.15?stuckTime+dt:0;if(stuckTime>.65){cancelTrip();goal=-1;update();return}}}
 if(room<0&&eyeMode&&!manualEye){const dx=P.x-oldX,dz=P.z-oldZ; if(Math.hypot(dx,dz)>0.0001){const target=Math.atan2(-dx,-dz);eyeYaw+=Math.atan2(sin(target-eyeYaw),cos(target-eyeYaw))*(1-Math.exp(-4*dt));eyePitch*=Math.exp(-2*dt);}}
 }else{
 const oldX=P.x,oldZ=P.z;P.x=Math.max(-2.63,Math.min(2.63,nx));P.z=Math.max(.84,nz);moved=Math.hypot(P.x-oldX,P.z-oldZ);if(moved>.002)turnActor(hero,Math.atan2(P.x-oldX,P.z-oldZ),dt)
 if(P.z>depth[room]+.8){switchPlace(-1);return}
 }
 }
 hero.walk(t,moved>.002);
 if(mode==='walk'&&room>=0&&!done.includes(room)&&P.distanceTo(hosts[room].position)<1.45)meet(room)
}
const album=group(hero,0,.88,.52)
b(album,0x942a1b,0,0,0,.71,.61,.11);b(album,cream,0,0,.006,.66,.56,.12)
b(album,0x145553,0,0,.08,.71,.61,.04);b(album,gold,0,0,.107,.33,.33,.02).rotation.z=.785
o(album,red,0,0,.13,.21,.21,.035);album.visible=false
const shots=[
 ['端午清晨　・　滬尾港','第一艘船靠岸時，阿澤在船邊撿到一本空白的集印冊。'],
 ['老街開市　・　阿澤','「這本集印冊是誰的？我去問問街上的人。」'],
 ['鑼鼓入街　・　阿晴','「今天是大拜拜！街上的鑼鼓一響，大家都來看熱鬧。」'],
 ['福佑宮前　・　阿晴','「我是導覽員阿晴。你找到我的集印冊了！三個印章還沒蓋，我們一起去找吧！」'],
 ['三廟尋印　・　阿澤','「我幫你找！先去福佑宮，再到清水巖和龍山寺問問。」']
]
let movieTime=0,cut=-1,resume=null,paused=false
function playStory(){cancelTrip();
 resume=[P.x,P.z,trail,angle,wide,P.y];mode='film';goal=-1;cut=-1;movieTime=0;paused=false;keys={};release()
 $('pause').textContent='暫停';$('film').hidden=false;$('hud').hidden=$('modal').hidden=true;window.speechSynthesis?.cancel()
}
function endStory(){
 if(mode!=='film')return;album.visible=false;guideHuman.pose(0,false)
 $('film').hidden=true;P.set(resume[0],resume[5],resume[1]);trail=resume[2];angle=resume[3];wide=resume[4];hero.rotation.y=0
 guideHuman.position.x=-17.15;guideHuman.rotation.y=0;lastBeat=lastBurst=lastCall=-20;fxAge=5;flash.intensity=0;sky.intensity=1.85;sun.color.setHex(0xffe2b8);roam()
}
$('skip').onclick=endStory
$('pause').onclick=()=>{paused=!paused;$('pause').textContent=paused?'繼續':'暫停'}
function filmShot(t,r){
 let n=Math.floor(movieTime/5),f=movieTime/5-n,e=f*f*(3-2*f)
 if(n!=cut){cut=n;$('scene').textContent=shots[n][0];$('line').textContent=shots[n][1];if(n===2)burst(-1.6,5.7,t)}
 $('bar').style.width=movieTime*4+'%'
 let w=0,target,ang=.2,tilt=.55;hero.visible=n===0||n===1||n>2;hero.rotation.y=0
 sky.intensity=1.38+.47*Math.min(movieTime/8,1);sun.color.setHex(n===0?0xffb675:0xffe2b8)
 if(n===0){target=[-2+2*e,1.55,29-e];w=25-10*e;ang=.37-.22*e;P.set(0,0,27.6-2*e);hero.rotation.y=pi}
 if(n===1){target=[-9.5+1.2*e,1.22,5.45];w=10-4*e;ang=.32;tilt=.32;P.set(-10.3+2.4*e,0,5.45);hero.rotation.y=.88}
 if(n===2){if(!paused&&f>.43&&f<.69&&t-lastBurst>1.8)burst(2,5.8,t);trail=18+6*f;target=[4-1.6*f,1.74,4];ang=1.08-.83*e;w=14+3*e;tilt=.55;if(!ensemble&&!paused&&t-lastBeat>.5){soundFX('drum');lastBeat=t}}
 if(n>=3){guideHuman.position.z=3.6;P.set(-20,0,3.6);hero.rotation.y=1.08;guideHuman.position.x=-18;guideHuman.rotation.y=-.83;guideHuman.position.y=0
 target=n==3?[-18.6-.35*e,1.47,3.6]:[-19,1.3+e,3.6-3.5*e];ang=n===3?.2-.3*e:-.1+.32*e;w=n===3?7.8-2.1*e:5.7+12*e;tilt=n===3?.25:.25+.46*e}
 hero.walk(movieTime,n<2)
 album.visible=n>0;album.rotation.x=-.2+.14*sin(t*2)
 guideHuman.pose(t,false,n>=3)
 
 let h=Math.max(w/1.72,w/Math.max(.91,r)),v=new T.Vector3(...target)
 C.left=-h*r/2;C.right=-C.left;C.top=h/2;C.bottom=-h/2;C.updateProjectionMatrix()
 let D=n===1?2.5:n===3?4:n===4?4+11*e:40;C.position.copy(v).add(new T.Vector3(D*sin(ang),D*tilt,D*cos(ang)));C.lookAt(v)
}

// 3D human guide uses the same model in the street and in a close conversation view.
const guideScene=new T.Scene(),portraitCam=new T.PerspectiveCamera(29,1,.1,15)
let portrait=null;try{portrait=new T.WebGLRenderer({alpha:true,antialias:!compact});portrait.setPixelRatio(1);portrait.setSize(compact?440:760,compact?440:760,false);portrait.domElement.id='guidePortrait';portrait.outputColorSpace=T.SRGBColorSpace}catch(error){console.warn('導覽特寫無法使用，保留文字導覽。',error);portrait=null}
portraitCam.position.set(0,1.9,3.05);portraitCam.lookAt(0,1.68,0)
const fill=new T.DirectionalLight(0xfff4e7,1.85);fill.position.set(-2,3,5)
const rim=new T.DirectionalLight(0xffdfb8,.85);rim.position.set(3,3,-3)
guideScene.add(new T.HemisphereLight(0xfff9f0,0xd7c2b1,1.6),fill,rim)
const buddy=makeHumanGuide(guideScene)
let tipTimer,showTime=0
const tab=button('hud','阿晴導覽　H',guide)
tab.id='guideBtn'
function dismissGuide(){
 if($('actor')?.isConnected){window.speechSynthesis?.cancel();$('actor').remove()}$('modal').classList.remove('withGuide')
}
function mount(label,message){
 dismissGuide()
 let stage=document.createElement('div');stage.id='actor'
 stage.innerHTML='<div id="voice" role="status"><small></small></div>'
 stage.querySelector('small').textContent='阿晴　·　'+label
 stage.querySelector('#voice').append(document.createTextNode(message))
 if(portrait)stage.append(portrait.domElement);else{let fallback=document.createElement('img');fallback.id='guidePortrait';fallback.src='guide-preview.png';fallback.alt='阿晴的3D角色預覽';stage.append(fallback)}
 $('modal').prepend(stage);$('modal').classList.add('withGuide');$('modal').scrollTop=0
 showTime=performance.now()
 if(!mute&&window.speechSynthesis&&window.SpeechSynthesisUtterance){try{window.speechSynthesis.cancel();let voice=new SpeechSynthesisUtterance(message);voice.lang='zh-TW';voice.rate=.95;voice.pitch=1.04;window.speechSynthesis.speak(voice)}catch{}}
}
function guide(){
 if(mode!=='walk'||watching)return
 let next=room<0?places.findIndex((_,i)=>!done.includes(i)):room
 let cleared=done.includes(room)
 let title=next<0?'三枚印章都到手了！':room<0?'下一站，'+places[next]:places[room]+' · 看看這裡'
 let info=room<0?(next<0?'沿中央巷子走到河邊，看看帆船，再跟著轎班繞一圈吧！':['跟著我走到福佑宮，進門後找阿琴姨。先抬頭看看，柱子上盤著什麼？','去清水巖找林伯吧！留意神龕上方的四個金字，匾額裡藏著一段淡水的故事。','跟我穿過老市場，到龍山寺找阿蓮姐。走進寺裡，看看這條長廊有多深。'][next]):facts[room]
 panel('<div id="guideBox"><div><small>老街導覽員　／　阿晴</small><h2>'+title+'</h2>'+info+'</div></div><div id="actions"></div>')
 mount('老街導覽員',room<0?(next>=0?'走吧！我帶你去'+places[next]+'。':'三枚印章都找到了！'):'一起找找殿裡的線索吧！')
 if(next>=0&&!cleared)button('actions',room<0?'跟我去'+places[next]+' →':'帶我找'+names[room],()=>{roam();$('route').children[room<0?next:0].click()}).className='primary'
 if(cleared)button('actions','回到老街',()=>switchPlace(-1)).className='primary'
 button('actions','自己逛逛',roam)
}
function renderBuddy(t,dt=.016){
 if(mode==='walk'&&room<0){
  const ahead=goal>=0||stopAt>=0;
   // Prefer an open spot, but never stop or shove the player to avoid an overlap.
   const candidates=[[P.x-2.15,P.z+(ahead?-.95:.95)],[P.x,P.z+2.35],[P.x,P.z-2.35],[P.x+2.15,P.z],[P.x-1.25,P.z],[P.x,P.z]];
   const [tx,tz]=candidates.find(([x,z])=>canWalk(x,z))||[P.x,P.z];
   const moving=followGuide(guideHuman,tx,tz,dt);
   guideHuman.position.y=altitude(guideHuman.position.z);
   guideHuman.pose(t,moving,false)
 }
 if(mode==='panel'&&portrait?.domElement.isConnected){
  let u=(performance.now()-showTime)/1000
  buddy.rotation.y=.09*sin(u*1.9)-.14*Math.exp(-4*u);buddy.pose(u,false,true)
  portrait.render(guideScene,portraitCam)
 }
}

// 廟埕日夜縮時及老街光照
const clockBtn=button('hud','時光',openClock);clockBtn.id='clockBtn'
const timeline=document.createElement('section')
timeline.id='timeline';timeline.hidden=true;document.body.append(timeline)
timeline.innerHTML='<div id="filmTitle">淡水町　／　廟埕一日</div><button id="backDay">返回老街</button><div id="hours"><div id="now"></div><div id="times"></div></div>'
let hour=6.1,autoDay=true,showDay=false,previewHour=6,previousHour,previousAuto,tween=null,watch=0
function openClock(){
 if(mode!=='walk'||room>=0)return
 cancelTrip();previousHour=hour;previousAuto=autoDay;autoDay=true;showDay=true;previewHour=5.6;watch=0;tween=null
 mode='sunset';timeline.hidden=false;$('hud').hidden=true;keys={};goal=-1;release();window.speechSynthesis?.cancel()
}
function returnDay(cancel){
 showDay=false;timeline.hidden=true;tween=null
 if(cancel){hour=previousHour;autoDay=previousAuto}
 roam()
}
$('backDay').onclick=()=>returnDay(true)
for(const [i,n] of ['清晨','正午','黃昏','月夜','自動'].entries()){
 let e=button('times',n,()=>{
 if(i===4){autoDay=true;hour=previewHour;tween=null}
 else{autoDay=false;tween={from:previewHour,to:[6.2,12,17.8,21][i],age:0}}
 })
}
button('times','套用',()=>{hour=tween?tween.to:previewHour;returnDay(false)}).className='primary'
const scenic=new T.PerspectiveCamera(51,1,.08,160)
const eyeCam=new T.PerspectiveCamera(68,1,.06,160);let eyeMode=false,eyePolicy=0,eyeYaw=0,eyePitch=0,eyeTurnSpeed=0;
let eyeCandidate=false,eyeCandidateSince=0;
// Render-only ghost layer. Logical positions, paths and gameplay are never modified.
const sedanVisual=group(procession);
for(const child of [...procession.children])if(child!==sedanVisual&&!marchers.includes(child))sedanVisual.add(child);
const ghostRecord=(actor,r,crowd=false)=>({actor,r,crowd,p:new T.Vector3(),alpha:1,bindings:null,faded:false});
const ghostCrowd=[
 ...vendors.map(a=>ghostRecord(a,.62,true)),
 ghostRecord(guideHuman,.65,true),
 ...people.map(a=>ghostRecord(a,.6,true)),
 ...heritageActors.map(a=>ghostRecord(a,.6,true))
];
const ghostRecords=[...ghostCrowd,ghostRecord(dog,.42),
 ...leaders.flatMap(v=>[ghostRecord(v.flag,.65),ghostRecord(v.base,1.05)]),
 ghostRecord(pearlCarrier,.65),...marchers.map(a=>ghostRecord(a,.65)),
 ...dragonSupport.map(v=>ghostRecord(v.bearer,.58)),...lions.map(v=>ghostRecord(v.base,1.25)),
 ...spiritChildren.map(v=>ghostRecord(v.base,.65)),...flowerFloats.map(v=>ghostRecord(v.base,1.8)),
 ghostRecord(sedanVisual,1.45),ghostRecord(dragonHead,.85)
];
function ghostRamp(distance,inner,outer){
 const f=Math.max(0,Math.min(1,(distance-inner)/(outer-inner)));
 return f*f*(3-2*f);
}
function ghostDistance(a,b){
 return Math.abs(a.y-b.y)>1.35?Infinity:Math.hypot(a.x-b.x,a.z-b.z);
}
function ghostBindings(e){
 if(e.bindings)return e.bindings;
 const materials=new Map(),meshes=[];
 const clone=mat=>{
  if(!materials.has(mat)){
   const ghost=mat.clone();ghost.transparent=true;ghost.depthWrite=false;
   materials.set(mat,{ghost,opacity:mat.opacity??1});
  }
  return materials.get(mat).ghost;
 };
 e.actor.traverse(m=>{
  if(!m.isMesh||!m.material)return;
  const original=m.material;
  meshes.push({mesh:m,original,ghost:Array.isArray(original)?original.map(clone):clone(original)});
 });
 return e.bindings={materials,meshes};
}
function restoreGhost(e){
 if(e.faded){
  for(const b of e.bindings.meshes)b.mesh.material=b.original;
  e.faded=false;
 }
}
function applyGhost(e,hidden){
 if(e.alpha<=.015){
  restoreGhost(e);e.actor.visible=false;hidden.push(e.actor);return;
 }
 if(e.alpha>=.995){restoreGhost(e);return;}
 const b=ghostBindings(e);
 if(!e.faded){for(const m of b.meshes)m.mesh.material=m.ghost;e.faded=true}
 for(const {ghost,opacity} of b.materials.values())ghost.opacity=opacity*e.alpha;
}
function renderWithGhosts(cam,dt){
 const active=room<0&&(mode==='walk'||mode==='panel')&&!watching;
 const hidden=[];
 try{
  if(active){
   for(const e of ghostRecords)if(e.actor.visible)e.actor.getWorldPosition(e.p);
   for(let i=0;i<ghostRecords.length;i++){
    const e=ghostRecords[i];
    if(!e.actor.visible){e.alpha=1;restoreGhost(e);continue;}
    // The fade is fully complete before the two bodies intersect.
    const radius=e.r+.72;
    let target=ghostRamp(ghostDistance(P,e.p),radius,radius+1.05);
    // In ordinary street crowds the earlier fixed-priority actor stays visible.
    // This is visual only; no shove, stop, reroute or mutual avoidance.
    if(e.crowd)for(let j=0;j<i;j++){
     const a=ghostCrowd[j];if(!a.actor.visible)continue;
     const gap=e.r+a.r;
     target=Math.min(target,ghostRamp(ghostDistance(a.p,e.p),gap*.84,gap+.48));
    }
    // Fade out immediately as distance closes; ease recovery to prevent flicker.
    e.alpha=target<e.alpha?target:e.alpha+(target-e.alpha)*(1-Math.exp(-8*Math.max(0,dt)));
   }
   // Apply only after all distances are calculated, so hiding cannot change the next actor's decision.
   for(const e of ghostRecords)if(e.actor.visible)applyGhost(e,hidden);
  }else for(const e of ghostRecords){e.alpha=1;restoreGhost(e)}
  R.render(S,cam);
 }finally{for(const actor of hidden)actor.visible=true}
}
function narrowStreet(){let blocked=0;const radius=eyeMode?2.8:2.2;for(let i=0;i<8;i++){let a=i*pi/4;if(!canWalk(P.x+radius*sin(a),P.z+radius*cos(a)))blocked++}return blocked>=(eyeMode?2:3)}
const eyeBtn=button($('viewControls')?'viewControls':'hud','視角：自動',()=>{eyePolicy=(eyePolicy+1)%3;eyeBtn.textContent=['視角：自動','視角：第一人稱','視角：俯視'][eyePolicy];if(eyePolicy===1){wide=false;streetView=false}});eyeBtn.id='eyeBtn';
const skyDome=new T.Mesh(new T.SphereGeometry(110,40,20),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,uniforms:{topTint:{value:new T.Color()},lowTint:{value:new T.Color()},disc:{value:new T.Vector3()},night:{value:0}},
 vertexShader:'varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 dir;uniform vec3 topTint,lowTint,disc;uniform float night;
 void main(){vec3 v=normalize(dir);float k=smoothstep(-.04,.54,v.y);vec3 c=mix(lowTint,topTint,k);
 float d=distance(v,disc);vec3 glow=mix(vec3(1.,.42,.09),vec3(.43,.71,1.),night);
 c+=glow*(.45*exp(-d*9.)+.45*exp(-d*33.));c=mix(c,vec3(1.,.94,.73),1.-smoothstep(.041,.043,d));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`
}))
street.add(skyDome);skyDome.renderOrder=-3
const starGeo=new T.BufferGeometry(),starVec=[]
for(let j=0;j<650;j++)starVec.push(49*sin(j*13.23),3+38*(.5+.5*sin(j*73.37)),-54+cos(j*14.57)*8)
starGeo.setAttribute('position',new T.Float32BufferAttribute(starVec,3))
const stars=new T.Points(starGeo,new T.PointsMaterial({color:0xfff7dc,size:.128,transparent:true,depthWrite:false}));street.add(stars)
for(let i=0;i<14;i++)o(street,0x628f83,-46+i*7,-4,-52-3*sin(i),19,19+6*sin(i*4),16)
const keysDay=[
 [0,0x101b45,0x626392,0x8caafc,0x86adff,.67,.59,1],
 [5,0x39386d,0xf59785,0xc5a6dc,0xff9474,.92,.64,.78],
 [6.3,0x70a7cf,0xffcd86,0xffdbc7,0xffb76d,1.36,1.85,.12],
 [8,0x66bada,0xffeed3,0xfff3e2,0xffd698,1.78,2.15,0],
 [14,0x519bda,0xcdeaff,0xfff9f4,0xffeed1,1.83,2.05,0],
 [17,0x9882b6,0xffc168,0xf5bbab,0xff9f4b,1.45,2.04,.18],
 [18,0x6c4d9a,0xff8058,0xd3a2be,0xff7735,1.14,1.88,.62],
 [19.5,0x11183d,0x68588a,0x94a9fb,0x9ab6ff,.68,.63,1],
 [24,0x101b45,0x626392,0x8caafc,0x86adff,.67,.59,1]]
const clockColor=new T.Color(),blend=(obj,a,b,k)=>obj.setHex(a).lerp(clockColor.setHex(b),k)
const haloTex=document.createElement('canvas');haloTex.width=haloTex.height=96
const brush=haloTex.getContext('2d'),radial=brush.createRadialGradient(48,48,0,48,48,48)
radial.addColorStop(0,'#ffffffff');radial.addColorStop(.23,'#ffffff89');radial.addColorStop(1,'#ffffff00');brush.fillStyle=radial;brush.fillRect(0,0,96,96)
const glowTex=new T.CanvasTexture(haloTex),glowSets=[]
for(let i=0;i<4;i++){
 let mat=new T.SpriteMaterial({map:glowTex,color:0xff7829,transparent:true,blending:T.AdditiveBlending,depthWrite:false})
 let pool=new T.MeshBasicMaterial({map:glowTex,color:0xff9928,transparent:true,blending:T.AdditiveBlending,depthWrite:false})
 glowSets.push({mat,pool})
}
const groundDisk=new T.PlaneGeometry(1,1),lanternGlows=[]
lampSites.forEach((p,i)=>{
 const {mat,pool}=glowSets[i%4],flare=new T.Sprite(mat);flare.position.copy(p);flare.position.z+=.26;flare.scale.setScalar(2.55);street.add(flare)
 const light=new T.Mesh(groundDisk,pool);light.position.set(p.x,altitude(p.z)+.055,p.z+.53);light.rotation.x=-pi/2;light.scale.setScalar(5.5);street.add(light);lanternGlows.push({flare,light,mat,pool})
})
R.shadowMap.enabled=false;R.shadowMap.type=T.PCFShadowMap
sun.castShadow=!compact;sun.shadow.mapSize.set(innerWidth>720?1536:768,innerWidth>720?1536:768)
Object.assign(sun.shadow.camera,{left:-40,right:40,top:41,bottom:-41,near:.1,far:190})
sun.shadow.normalBias=.066;sun.shadow.bias=-.00055
street.traverse(m=>{if(m.isMesh&&!m.material.transparent&&(!m.material.map||m.material.map===stoneTex||Object.values(surfaces).includes(m.material.map))&&m!==skyDome){m.receiveShadow=true;m.castShadow=m.material.color.getHex()!==0x519fa6}})
hero.traverse(m=>{if(m.isMesh&&!m.material.transparent)m.castShadow=true})
// River light moves with the sun. Low-cost shader, one flat surface.
const riverMat=new T.ShaderMaterial({uniforms:{time:{value:0},dark:{value:0},sunTint:{value:new T.Color(0xffca8c)}},vertexShader:`varying vec2 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`varying vec2 w;uniform float time,dark;uniform vec3 sunTint;void main(){vec2 q=w;float a=sin(q.y*3.8+sin(q.x*.49+time*.6)*1.6+time*1.55);float b=sin(q.y*7.1+q.x*.36-time*.96);float c=sin(q.x*.17+q.y*1.6+time*.36);float ripple=(a*.52+b*.25+c*.23)*.5+.5;vec3 base=mix(vec3(.065,.28,.30),vec3(.18,.43,.40),ripple);base=mix(base,vec3(.025,.075,.13),dark*.75);float shine=pow(max(0.,a*.66+b*.34),7.)*(.16+.22*(1.-dark));float trail=exp(-abs(q.x-1.)*.045)*.35;gl_FragColor=vec4(base+sunTint*shine*(.7+trail),1.);#include <colorspace_fragment>}`.replace(';#include',';\n#include').replace('fragment>}','fragment>\n}')});
const river=new T.Mesh(new T.PlaneGeometry(200,130),riverMat);river.rotation.x=-pi/2;river.position.set(0,-.739,30);street.add(river)
const birds=[];for(let j=0;j<(compact?4:8);j++){let g=group(street,0,0,0),wings=[];oval(g,0xe6e3d5,0,0,0,.20,.13,.46);for(let s of [-1,1]){let wing=group(g,s*.08,0,0);let tip=b(wing,0xf7f1e2,s*.28,0,-.025,.6,.035,.21);tip.rotation.y=s*.16;wings.push(wing)}birds.push({g,wings})}
function birdMotion(t){birds.forEach(({g,wings},i)=>{let q=t*.08+i*.77;g.position.set(25*sin(q)+i*2,6.6+.52*sin(q*2+i),31+10*cos(q));g.rotation.y=Math.atan2(25*cos(q),-10*sin(q));for(let s=0;s<2;s++)wings[s].rotation.z=(s?1:-1)*(.38*sin(t*5+i))})}
// Soft incense haze with a sprite texture and gentle upward drift. No smoke geometry on the walking path.
const incenseMat=new T.SpriteMaterial({map:glowTex,color:0xc9bca4,opacity:.15,transparent:true,depthWrite:false});const incenseRooms=[],hallLights=[]
rooms.forEach((r,i)=>{let lights=[];const warm=new T.PointLight(0xffca87,13,12);warm.position.set(0,3.4,-2.2);r.add(warm);lights.push(warm);if(!compact){let subtle=new T.PointLight(0xffd1a1,10,14);subtle.position.set(0,5.7,5.5);r.add(subtle);lights.push(subtle)}hallLights.push(lights);const sm=[];for(let j=0;j<(compact?5:9);j++){let q=new T.Sprite(incenseMat.clone());r.add(q);sm.push(q)}incenseRooms.push(sm)})
function animateHall(t,i){hallLights[i].forEach((l,j)=>{l.intensity=(j?10:13)*(1+.045*sin(4*t+j)+.026*sin(7.1*t))});incenseRooms[i].forEach((s,j)=>{let life=(t*.19+j/incenseRooms[i].length)%1;s.position.set(.09*sin(t*.7+j)+.36*life*sin(j*1.9),1.53+2.65*life,-.03+.16*sin(t*.7+j));s.scale.setScalar(.19+life*.78);s.material.opacity=.14*sin(life*pi)*(1-life*.4)})}

const playerLight=new T.PointLight(0xffce8b,0,4.5);street.add(playerLight);const warm=new T.PointLight(0xffa146,0,6);street.add(warm)
function timeFX(dt,t,ratio,cam){
 riverMat.uniforms.time.value=t;birdMotion(t);clockBtn.hidden=room>=0||watching;paradeBtn.hidden=room>=0;historyBtn.hidden=room>=0||watching
 if(room>=0){
 S.background.setHex(0x33261f);animateHall(t,room);sun.position.set(-14,24,10);sun.color.setHex(0xffd4a1);sky.color.setHex(0xffebcd);sky.groundColor.setHex(0xb59a86);sky.intensity=1.04;sun.intensity=1.16;sun.castShadow=false;materials[0xf0371f].emissive.setHex(0x891602);return cam
 }
 sun.castShadow=!compact
 if(showDay){
 watch+=dt
 if(tween){tween.age+=dt;let f=Math.min(1,tween.age/2.2);previewHour=tween.from+(tween.to-tween.from)*f*f*(3-2*f);if(f===1)tween=null}
 else if(autoDay)previewHour=(previewHour+dt*.68)%24
 }else if(mode==='walk'&&autoDay)hour=(hour+dt*.1)%24
 let h=showDay?previewHour:mode==='film'?5.9+movieTime*.065:hour
 let j=keysDay.findIndex(q=>q[0]>h),a=keysDay[j-1],b=keysDay[j],k=(h-a[0])/(b[0]-a[0]),mix=i=>a[i]+(b[i]-a[i])*k,dark=mix(7)
 const uniforms=skyDome.material.uniforms
 blend(uniforms.topTint.value,a[1],b[1],k);blend(uniforms.lowTint.value,a[2],b[2],k)
 blend(sky.color,a[3],b[3],k);blend(sun.color,a[4],b[4],k)
 S.background.copy(uniforms.lowTint.value);riverMat.uniforms.dark.value=dark;riverMat.uniforms.sunTint.value.copy(sun.color);sky.intensity=mix(5);sun.intensity=mix(6);sky.groundColor.setHex(0xffd7c8).lerp(clockColor.setHex(0x9d779d),dark)
 let phase=(h-6)*pi/12
 sun.position.set(-50*cos(phase),16+42*Math.max(0,sin(phase)),21)
 let moon=h>18.8||h<5.35
 uniforms.disc.value.set((moon?-1:1)*(-.41*cos(phase)),moon?.355+.055*abs(sin(phase)):.28+.49*sin(phase),-1).normalize()
 let edge=Math.min(Math.abs(h-18.8),Math.abs(h-5.35));if(edge<.75)uniforms.disc.value.y-=(1-edge/.75)*.56;if(ratio<1){uniforms.disc.value.x*=ratio;uniforms.disc.value.y+=.15;uniforms.disc.value.normalize()}uniforms.night.value=dark
 stars.visible=skyDome.visible=showDay;stars.material.opacity=dark**4*(.84+.16*sin(t*2))
 glowSets.forEach(({mat,pool},i)=>{let n=Math.max(0,Math.min(1,dark*1.7-.19*i));mat.opacity=n*(.57+.063*sin(3*t+i));pool.opacity=n*.56})
 for(const {flare,light,mat,pool} of lanternGlows){flare.visible=mat.opacity>.012;light.visible=pool.opacity>.012}
 materials[0xf0371f].emissive.setRGB(.23+.79*dark,.104*dark,.01)
 for(let i=0;i<4;i++)if(materials[0x203738+i])materials[0x203738+i].emissive.setHex(0xffac47).multiplyScalar(Math.max(0,dark*1.36-.155*i))
 playerLight.intensity=showDay?0:dark*5;playerLight.position.copy(P);playerLight.position.y=3;playerLight.position.z+=1;warm.intensity=dark*11;warm.position.copy(procession.position);warm.position.y=2.8
 let clock=String(Math.floor(h)).padStart(2,'0')+'：'+String(Math.floor(h%1*60)).padStart(2,'0')
 if(clockBtn.textContent!=='日夜　'+clock)clockBtn.textContent='日夜　'+clock
 if(!showDay)return cam
 const clockText=(autoDay?'縮時播放':'手動選景')+'　'+clock;if($('now').textContent!==clockText)$('now').textContent=clockText
 let motion=.5+.5*sin(watch*.18-1),mobile=ratio<1
 scenic.aspect=ratio;scenic.fov=mobile?74:55;scenic.updateProjectionMatrix()
 scenic.position.set((ratio<1?.38:1)*(-2+motion*4),3.35+.82*motion,7.55)
 scenic.lookAt(0,4.81,-4);skyDome.position.copy(scenic.position)
 return scenic
}

let watching=false,paradeIndex=0
const paradeStops=[{name:'祥龍獻瑞',get:()=>dragonHead,span:14},{name:'雙獅舞動',get:()=>lions[0].base,span:8.8},{name:'紅青神將',get:()=>leaders[0].base,span:8.8},{name:'神轎與轎班',get:()=>procession,span:10},{name:'神童慶典',get:()=>spiritChildren[0].base,span:8.2},{name:'祈福花車',get:()=>flowerFloats[0].base,span:11}]
const paradeBtn=button($('rightControls')?'rightControls':'hud','看遶境',()=>{
 if(mode!=='walk'||room>=0)return
 cancelTrip();watching=!watching;goal=-1;keys={};release();wide=false;streetView=false;update()
 paradeBtn.textContent=watching?'回到角色':'看遶境';if(watching)paradeIndex=0;paradeNext.hidden=!watching;paradeNext.textContent=paradeStops[paradeIndex].name+'　｜　下一段'
 for(let id of ['route','stick','status','tags','guideBtn','clockBtn','resolution','zoom','book'])$(id).hidden=watching
})
paradeBtn.id='paradeBtn'
const paradeNext=button('hud',paradeStops[0].name+'　｜　下一段',()=>{
 if(!watching)return;paradeIndex=(paradeIndex+1)%paradeStops.length
 paradeNext.textContent=paradeStops[paradeIndex].name+'　｜　下一段'
})
paradeNext.id='paradeNext';paradeNext.hidden=true
function lookAtParade(){
 const point=paradeStops[paradeIndex],g=point.get(),v=g.position.clone(),yaw=g.rotation.y+.75
 v.y=paradeIndex===0?2.15:paradeIndex===2?2.16:1.61
 if(paradeIndex===0){const tail=dragonNodes[dragonNodes.length-1].position;v.lerp(tail,.34);v.y=2.05}
 if(paradeIndex===1)v.lerp(lions[1].base.position,.5)
 if(paradeIndex===2)v.lerp(leaders[1].base.position,.5)
 if(paradeIndex===4)v.lerp(spiritChildren[2].base.position,.43)
 if(paradeIndex===5)v.lerp(flowerFloats[1].base.position,.24)
 C.position.copy(v).add(new T.Vector3(13*sin(yaw),10.2,13*cos(yaw)));C.lookAt(v)
 let ratio=innerWidth/innerHeight,h=Math.max(point.span,(point.span*.86)/ratio)
 C.top=h/2;C.bottom=-h/2;C.left=-h*ratio/2;C.right=-C.left;C.updateProjectionMatrix()
}

batchTownCells(town);
let last=0,movementClock=0;
function frame(ms){
 requestAnimationFrame(frame)
 const now=ms/1000;
 if(document.hidden){last=now;return;}
 const elapsed=last?Math.max(0,now-last):1/60;last=now;
 const realStep=Math.min(.5,elapsed),dt=Math.min(.05,elapsed);
 movementClock+=dt;const t=movementClock;
 adaptResolution(elapsed)
 if(mode==='film'){
 if(!paused)movieTime+=Math.min(.1,elapsed)
 frame.was=t
 if(movieTime>=25)endStory()
 }else frame.was=t
 if(mode=='walk'&&!watching)move(t,dt)
 if(room<0){onStreet(mode==='film'?movieTime:t,paused&&mode==='film'?0:dt);animateHeritage(t,dt)}
 let ratio=innerWidth/innerHeight,home=mode=='intro',mobile=ratio<1,cam=C
 if(room<0){
 let h=home?(mobile?19/ratio:Math.max(15,32/ratio)):wide?Math.max(93,112/ratio):streetView?Math.max(10.2,10.8/ratio):Math.max(13.4,9.9/ratio)
 let target=home?new T.Vector3(-24,1,mobile?6:-.5):wide?new T.Vector3(13,3,-8):new T.Vector3(P.x,P.y+(streetView?2.15:1.6),P.z-(streetView?1.6:1.14))
 let a=wide?0:angle
 C.left=-h*ratio/2;C.right=-C.left;C.top=h/2;C.bottom=-h/2;C.updateProjectionMatrix()
 C.position.copy(target).add(new T.Vector3(40*sin(a),wide?56:home?26:streetView?15:44+21*Math.min(1,Math.max(0,-P.z/4)),40*cos(a)));C.lookAt(target)

 // Patrols are purely animated paths, with no crowd collision or avoidance solver.
 people.forEach((m,i)=>{
  m.visible=!watching&&(mode!=='film'||movieTime<5||movieTime>=10&&movieTime<15);
  const v=(mode==='film'?movieTime:t)*.27+i*3.31;
  if(i===3||i===5||i===10||i===12){
   const w=t*.25+i;
   m.position.set((i%2?-7:8)+5*sin(w),5.4,i<7?-15.1:-29.4);
   turnActor(m,cos(w)>0?pi/2:-pi/2,dt);
  }else{
   m.position.set(-20+(i%7)*6.4+sin(v)*2.4,0,(i<7?3.7:22)+1.41*cos(v));
   turnActor(m,Math.atan2(2.4*cos(v),-1.41*sin(v)),dt);
  }
  m.walk(t+i,true);
 });
 dog.visible=people[0].visible;
 dog.position.copy(people[0].position);dog.position.z+=.8;dog.position.y=abs(sin(t*9))*.06;dog.rotation.y=people[0].rotation.y
 // Never teleport the player to resolve traffic overlap.
 }else{
 cam=insideCam;cam.aspect=ratio;cam.fov=mobile?72:55;cam.updateProjectionMatrix()
 cam.position.set(detail?0:P.x,detail?3.1:2.1,detail?(mobile?4.5:3.7):P.z+.38)
 let look=detail?lookYaw*.5:lookYaw;cam.lookAt(cam.position.x+sin(look)*6,(detail?3.5:2.88)+lookPitch*5,cam.position.z-cos(look)*6)
 hosts[room].walk(t,false)
 }
 // Auto camera changes only when movement input is released, with a stable dwell time.
 const wantedEye=room<0&&!home&&!watching&&!showDay&&!wide&&mode!=='film'&&(eyePolicy===1||(eyePolicy===0&&narrowStreet()));
 const movingInput=Object.values(keys).some(Boolean)||Math.hypot(jx,jy)>.08||goal>=0||stopAt>=0;
 if(wantedEye!==eyeCandidate){eyeCandidate=wantedEye;eyeCandidateSince=t;}
 const nextEye=eyePolicy!==0||home||watching||showDay||wide||room>=0||mode==='film'?wantedEye:(!movingInput&&t-eyeCandidateSince>.45?wantedEye:eyeMode);
 if(nextEye&&!eyeMode){eyeYaw=hero.rotation.y+pi;eyePitch=0;eyeTurnSpeed=0}eyeMode=nextEye;eyeBtn.hidden=room>=0||watching||showDay;
 if(eyeMode){eyeCam.aspect=ratio;eyeCam.fov=mobile?78:68;eyeCam.updateProjectionMatrix();eyeCam.position.set(P.x,P.y+1.65,P.z);eyeCam.lookAt(P.x-sin(eyeYaw)*6,P.y+1.65+Math.tan(eyePitch)*6,P.z-cos(eyeYaw)*6);cam=eyeCam}
 hero.visible=!home&&room<0&&!watching&&!eyeMode;guideHuman.visible=!home&&!watching&&(mode!=='film'||movieTime>=15);cam.updateMatrixWorld();plotStops(cam)
 Array.from($('tags').children).forEach((e,i)=>{
 let q=(room<0?new T.Vector3(X[i],1.75,-.25):new T.Vector3(1.65,2.23,1.75)).project(cam)
 e.hidden=detail||abs(q.x)>.86||abs(q.y)>.7||q.z>1||wide&&mobile
 e.style.left=(1+q.x)*50+'%';e.style.top=(1-q.y)*50+'%'
 })
 if(mode==='film')filmShot(movieTime,ratio);mixSong();cam=timeFX(realStep,t,ratio,cam);if(watching)lookAtParade();renderBuddy(t,dt);renderWithGhosts(cam,dt)
}
requestAnimationFrame(frame)
