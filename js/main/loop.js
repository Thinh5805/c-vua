renderer.setAnimationLoop(now=>{
 if(!$('menu').hidden)yaw+=.002;
 const d=13.5*zoom/Math.min(1,cam.aspect*.95);
 cam.position.set(Math.sin(yaw)*Math.cos(pitch)*d,Math.sin(pitch)*d,Math.cos(yaw)*Math.cos(pitch)*d);cam.lookAt(0,0,0);scene.fog.near=d+2;scene.fog.far=d+24;
 // Cây phía trước tự thấp xuống để không che bàn cờ
 for(const g of tall){const front=g.position.x*Math.sin(yaw)+g.position.z*Math.cos(yaw)>3.5,c=g.scale.x;g.scale.setScalar(c+(g.userData.size*(front?.35:1)-c)*.12)}
 flames.forEach((f,i)=>f.scale.y=1+Math.sin(now/90+i*2)*.18);fireL.intensity=(1.3+Math.sin(now/70)*.25)*fireK;updateSky(now);
 if(anim){const k=Math.min(1,(now-anim.t)/350);anim.m.position.set(anim.from[0]+(anim.to[0]-anim.from[0])*k,Math.sin(k*Math.PI)*.5,anim.from[1]+(anim.to[1]-anim.from[1])*k);if(k===1)anim=null}
 renderer.render(scene,cam)});
