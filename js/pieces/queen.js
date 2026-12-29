// Hậu = hổ (sọc đen, má trắng, vương miện)
PIECES.q=function(f,A){
 critter(f,A,{fur:FUR.tiger,belly:FUR.cream,muzzle:FUR.cream});
 for(let i=0;i<5;i++){const y=.2+i*.085,yy=(y-.37)/.27,rf=Math.sqrt(Math.max(.05,1-yy*yy)),rx=.2*rf,rz=.17*rf,g=new T.TorusGeometry(rx,.013,6,20,4.2);g.rotateZ(3*Math.PI/2-2.1);const o=add(f,g,FUR.stripe,0,y,0);o.rotation.x=Math.PI/2;o.scale.y=rz/rx}
 for(const x of[-.06,0,.06]){add(f,box(.02,.06,.02),FUR.stripe,x,.94,.1).rotation.x=-.4}
 for(const s of[-1,1]){ell(f,FUR.cream,s*.1,.72,.12,.07,.05,.06);ell(f,FUR.tiger,s*.14,.93,-.01,.065,.065,.035);ell(f,FUR.cream,s*.14,.93,.015,.04,.04,.015);add(f,box(.05,.014,.02),FUR.stripe,s*.17,.77,.12)}
 limb(f,FUR.tiger,[0,.15,-.16],[0,.2,-.36],.05,.045);limb(f,FUR.tiger,[0,.2,-.36],[0,.45,-.46],.045,.04);limb(f,FUR.tiger,[0,.45,-.46],[0,.65,-.4],.04,.038);ell(f,FUR.stripe,0,.67,-.4,.04,.04,.04);
 crown(f,A,.99,.1,5);
 f.scale.setScalar(1.12);
};