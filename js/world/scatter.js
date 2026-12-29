function scatter(n,geo,m,min,max,y,sy,cast){const im=new T.InstancedMesh(geo,m,n),o=new T.Object3D();
 for(let i=0;i<n;i++){let x,z;do{x=rnd(max,-max);z=rnd(max,-max)}while(Math.max(Math.abs(x),Math.abs(z))<min);const k=rnd(1.4,.6);o.position.set(x,y*k,z);o.scale.set(k,k*sy,k);o.rotation.y=rnd(6);o.updateMatrix();im.setMatrixAt(i,o.matrix)}
 im.castShadow=cast;im.receiveShadow=true;scene.add(im)}
scatter(1100,cone(.05,.25,4),fm(0x8fc04a),4.5,11,0,1,false);
scatter(70,rockG,stoneM,4.8,10,-.05,.7,true);
scatter(90,new T.IcosahedronGeometry(.28,0),leafM[1],4.9,11,.05,.9,true);
// Hoa dại
[0xf2c14e,0xffffff,0xff8fb3].forEach(c=>scatter(140,ball(.06),fm(c),4.6,11,.05,1,false));
