// Xe = báo đốm (vằn đốm, giáp thép ở cổ và vai)
PIECES.r=function(f,A){
 const bw=1.15;critter(f,A,{fur:FUR.jag,belly:FUR.cream,bw});
 bodySpots(f,FUR.spot,22,bw,.03);
 for(let i=0;i<7;i++){const a=i*2.1;ell(f,FUR.spot,Math.sin(a)*.12,.88+Math.cos(a*1.7)*.05,-.06+Math.cos(a)*.1,.026,.026,.016)}
 for(const s of[-1,1]){ell(f,FUR.jag,s*.15,.94,-.01,.06,.06,.03);ell(f,FUR.spot,s*.15,.94,.01,.03,.03,.015);ell(f,steel,s*.24,.53,0,.085,.055,.095);limb(f,steel,[s*.26,.36,.05],[s*.27,.3,.08],.06,.055)}
 ring(f,steel,.15,.045,.62);
 limb(f,FUR.jag,[0,.16,-.15],[0,.2,-.38],.05,.045);limb(f,FUR.jag,[0,.2,-.38],[0,.42,-.5],.045,.04);ell(f,FUR.spot,0,.44,-.5,.045,.045,.045);
 f.scale.setScalar(1.05);
};