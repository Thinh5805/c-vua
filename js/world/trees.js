const pineG=[cone(.75,.8,7),cone(.6,.75,7),cone(.43,.7,7)],trunkG=cyl(.1,.16,.8,6),leafG=new T.IcosahedronGeometry(.75,1),rockG=new T.DodecahedronGeometry(.3,0);
const pineM=[0x2f6b50,0x3d7d55,0x285a48].map(fm),leafM=[0x8cc63f,0x6fae34,0xa8d24a].map(fm),woodM=fm(0x7a4b2a),stoneM=fm(0x8d9aa5),tall=[];
function prop(x,z,size=1){const g=new T.Group();g.position.set(x,-.13,z);g.userData.size=size;g.scale.setScalar(size);scene.add(g);tall.push(g);return g}
for(let i=0;i<64;i++){const side=i%4,u=rnd(8,-8),v=rnd(8.6,5),[x,z]=[[u,-v],[v,u],[u,v],[-v,u]][side];
 if((x<-4&&x>-7.5&&z>-3&&z<3)||(x>3&&z>3.5&&x<7&&z<7))continue;
 const g=prop(x,z,rnd(1.15,.7));add(g,trunkG,woodM,0,.4);
 if(i%3){const m=pineM[i%pineM.length];pineG.forEach((q,k)=>add(g,q,m,0,1+k*.42))}else{const m=leafM[i%9/3|0];add(g,leafG,m,0,1.35).rotation.y=rnd(3);add(g,leafG,m,.5,1,.2).scale.setScalar(.55)}}
