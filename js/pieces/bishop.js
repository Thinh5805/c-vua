// Tượng = khỉ (mặt sáng, đuôi cuộn, nón nhọn và quyền trượng)
PIECES.b=function(f,A){
 critter(f,A,{fur:FUR.monkey,belly:FUR.monkeyFace,muzzle:FUR.monkeyFace});
 ell(f,FUR.monkeyFace,0,.775,.095,.145,.125,.1);
 for(const s of[-1,1]){ell(f,FUR.monkey,s*.205,.8,0,.075,.08,.035);ell(f,FUR.pink,s*.21,.8,.02,.05,.055,.015)}
 add(f,new T.TorusGeometry(.17,.03,8,18,4.2),FUR.monkey,0,.3,-.2).rotation.y=Math.PI/2;
 add(f,cone(.14,.3,16),A.cloth,0,1.02,0);ring(f,A.trim,.125,.018,.9);ell(f,A.trim,0,1.18,0,.03,.03,.03);
 limb(f,leather,[.27,.05,.1],[.27,.98,.1],.016);ell(f,A.trim,.27,1.03,.1,.055,.055,.055);
 f.scale.setScalar(1.03);
};