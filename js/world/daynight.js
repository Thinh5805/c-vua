// Chu kỳ ngày đêm: bầu trời chuyển màu, mặt trời/mặt trăng, sao, mây, đom đóm, lửa trại
const C=h=>new T.Color(h),smooth=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
const SKY={dayT:C(0x4f9bdc),dayH:C(0xcfe8f5),duskT:C(0x3b4a8c),duskH:C(0xff9a5c),nightT:C(0x050a1a),nightH:C(0x16213d)};
const hemi=scene.children.find(o=>o.isHemisphereLight),moon=new T.DirectionalLight(0x8fa8ff,0);scene.add(moon);
sun.shadow.bias=-.0006;

// Vòm trời chuyển sắc từ chân trời lên đỉnh
const skyU={top:{value:C(0)},hor:{value:C(0)}};
const skyDome=new T.Mesh(new T.SphereGeometry(70,24,16),new T.ShaderMaterial({uniforms:skyU,side:T.BackSide,depthWrite:false,fog:false,
 vertexShader:'varying float vY;void main(){vY=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform vec3 top;uniform vec3 hor;varying float vY;void main(){gl_FragColor=vec4(mix(hor,top,pow(max(vY,0.),.55)),1.);}'}));
skyDome.renderOrder=-10;scene.add(skyDome);

// Sao
const starPos=[];for(let i=0;i<700;i++){const a=rnd(Math.PI*2),e=Math.acos(rnd(1,.04)),r=62;starPos.push(Math.sin(e)*Math.cos(a)*r,Math.cos(e)*r,Math.sin(e)*Math.sin(a)*r)}
const starG=new T.BufferGeometry();starG.setAttribute('position',new T.Float32BufferAttribute(starPos,3));
const stars=new T.Points(starG,new T.PointsMaterial({color:0xffffff,size:1.8,sizeAttenuation:false,transparent:true,fog:false,depthWrite:false}));scene.add(stars);

// Mặt trời, mặt trăng
const disc=(c,r)=>{const o=new T.Mesh(new T.SphereGeometry(r,16,12),new T.MeshBasicMaterial({color:c,fog:false}));scene.add(o);return o};
const sunDisc=disc(0xfff3c4,3.2),moonDisc=disc(0xe8ecff,2.6);

// Mây trôi
const clouds=[],cloudM=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.88,fog:false,depthWrite:false});
for(let i=0;i<12;i++){const g=new T.Group(),a=rnd(Math.PI*2),r=rnd(58,22);g.position.set(Math.cos(a)*r,rnd(34,24),Math.sin(a)*r);
 for(let k=0;k<4;k++){const o=new T.Mesh(ball(1),cloudM);o.position.set(k*1.6-2.4,rnd(.5,-.3),rnd(.8,-.8));o.scale.set(rnd(2.6,1.6),rnd(1.2,.8),rnd(1.6,1));g.add(o)}
 g.scale.setScalar(rnd(2.2,1.2));scene.add(g);clouds.push(g)}

// Đom đóm về đêm
const flyBase=[],flyPos=new Float32Array(48*3);
for(let i=0;i<48;i++){const a=rnd(Math.PI*2),r=rnd(10,5.2);flyBase.push([Math.cos(a)*r,rnd(1.6,.3),Math.sin(a)*r,rnd(6)])}
const flyG=new T.BufferGeometry();flyG.setAttribute('position',new T.BufferAttribute(flyPos,3));
const flies=new T.Points(flyG,new T.PointsMaterial({color:0xe6ff70,size:5,sizeAttenuation:false,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));scene.add(flies);

let autoDay=false,tod=.45,dayF=1,fireK=.4,lastNow=0;
function setTime(t){
 tod=(t%1+1)%1;const a=(tod-.25)*Math.PI*2,el=Math.sin(a);
 dayF=smooth(-.2,.1,el);const duskK=Math.max(0,1-Math.abs(el)/.35)*.85;
 const top=SKY.nightT.clone().lerp(SKY.dayT,dayF).lerp(SKY.duskT,duskK),hor=SKY.nightH.clone().lerp(SKY.dayH,dayF).lerp(SKY.duskH,duskK);
 skyU.top.value.copy(top);skyU.hor.value.copy(hor);scene.fog.color.copy(hor);
 const dir=new T.Vector3(Math.cos(a),el,.45).normalize();
 sun.position.copy(dir).multiplyScalar(14);sun.intensity=.95*dayF;
 sun.color.set(0xfff1d6).lerp(C(0xff8a3c),Math.max(0,Math.min(1,1-el*3)));
 moon.position.set(-dir.x*14,-dir.y*14,dir.z*14);moon.intensity=.6*(1-dayF)*Math.max(0,Math.min(1,-el*4+.4));
 hemi.intensity=.34+.4*dayF;hemi.color.set(0x4a5a9a).lerp(C(0xdff1ff),dayF).lerp(C(0xffc89a),duskK*.5);hemi.groundColor.set(0x1a2a20).lerp(C(0x3d5a2a),dayF);
 sunDisc.position.copy(dir).multiplyScalar(60);sunDisc.visible=el>-.08;
 moonDisc.position.copy(dir).multiplyScalar(-60);moonDisc.visible=el<.08;
 stars.material.opacity=Math.max(0,1-dayF*1.6);stars.visible=stars.material.opacity>.02;
 flies.material.opacity=.9*(1-dayF);flies.visible=dayF<.9;
 cloudM.color.set(0x2a3350).lerp(C(0xffffff).lerp(C(0xffb98a),duskK),dayF);
 fireK=.35+1.4*(1-dayF);
}
// Gọi mỗi khung hình
function updateSky(now){
 const dt=Math.min(now-lastNow,100);lastNow=now;
 if(autoDay){const n=tod+dt/15000;if(n>=.45){setTime(.45);autoDay=false}else setTime(n)} // đêm → ngày rồi dừng ở ban ngày;
 clouds.forEach(c=>{c.position.x+=dt*.0006;if(c.position.x>62)c.position.x=-62});
 if(flies.visible){flyBase.forEach((b,i)=>{const t=now/1000+b[3];flyPos.set([b[0]+Math.sin(t*.7)*.6,b[1]+Math.sin(t*1.3)*.25,b[2]+Math.cos(t*.6)*.6],i*3)});flyG.attributes.position.needsUpdate=true}
}
setTime(tod);
