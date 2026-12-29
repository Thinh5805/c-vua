// Tốt = lửng mật (đen, lưng xám bạc, móng trắng)
PIECES.p=function(f,A){
 critter(f,A,{fur:FUR.badger});
 ell(f,FUR.badgerBack,0,.9,-.045,.19,.1,.165);ell(f,FUR.badgerBack,0,.5,-.125,.165,.24,.075);
 for(const s of[-1,1]){ell(f,FUR.badger,s*.135,.93,0,.05,.05,.03);for(const k of[-1,0,1])add(f,cone(.011,.055,5),white,s*.27+k*.018,.25,.13).rotation.x=Math.PI/2}
 f.scale.setScalar(.85);
};