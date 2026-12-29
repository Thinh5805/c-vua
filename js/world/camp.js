pineM.slice(0,2).forEach(m=>scatter(240,cone(.85,2.4,7),m,10,30,1.1,1,false));
scatter(200,leafG,leafM[1],10,30,.9,1.2,false);
const tent=prop(-5.7,-1.6),canvasM=fm(0xe9dcb8);
add(tent,cyl(.9,.9,1.5,3),canvasM,0,.45).rotation.x=-Math.PI/2;add(tent,cone(.42,.8,3),fm(0x4b3a2a),0,.38,.73).scale.z=.15;
const fire=prop(-5.4,1.2),flames=[[.26,.75,0xff8a1e],[.15,.5,0xffe45c]].map(([r,h,c])=>add(fire,cone(r,h,6),new T.MeshBasicMaterial({color:c}),0,h/2+.05));
for(let i=0;i<9;i++)add(fire,rockG,stoneM,Math.cos(i*.7)*.45,.06,Math.sin(i*.7)*.45).scale.setScalar(.6);
const fireL=new T.PointLight(0xff9a3c,1.4,5);fireL.position.set(-5.4,.8,1.2);scene.add(fireL);
const bench=prop(5.4,-1);add(bench,box(.45,.12,1.4),woodM,0,.35);for(const k of[-.5,.5])add(bench,box(.4,.35,.12),woodM,0,.17,k);add(bench,cyl(.16,.16,1.1,8),fm(0xa5673f),0,.57).rotation.x=Math.PI/2;
