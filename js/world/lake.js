const water=new T.MeshStandardMaterial({color:0x3f86b5,roughness:.15,metalness:.3,flatShading:true});
add(scene,cyl(1.5,1.5,.04,9),water,5.2,-.11,5.2);for(let i=0;i<9;i++)add(scene,rockG,stoneM,5.2+Math.cos(i*.7)*1.55,-.05,5.2+Math.sin(i*.7)*1.55).scale.setScalar(rnd(1.2,.6));
