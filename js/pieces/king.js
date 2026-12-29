// Vua = sư tử (bờm lớn, áo choàng, vương miện, kiếm)
PIECES.k=function(f,A){
 capeAt(f,A,0);
 critter(f,A,{fur:FUR.lion,belly:FUR.lionBelly,muzzle:FUR.lionBelly,bw:1.1});
 ell(f,FUR.mane,0,.76,-.07,.3,.29,.15);ell(f,FUR.mane,0,.58,-.03,.26,.12,.2);
 for(let i=0;i<14;i++){const a=i*Math.PI*2/14;add(f,ball(.085),FUR.mane,Math.sin(a)*.245,.78+Math.cos(a)*.23,-.02)}
 for(const s of[-1,1])ell(f,FUR.lion,s*.12,.96,.02,.05,.05,.03);
 limb(f,FUR.lion,[0,.15,-.17],[0,.2,-.4],.05,.045);limb(f,FUR.lion,[0,.2,-.4],[0,.4,-.5],.045,.04);ell(f,FUR.mane,0,.43,-.5,.075,.09,.075);
 crown(f,A,1.1,.115,7);add(f,box(.022,.2,.022),A.trim,0,1.26);add(f,box(.09,.022,.022),A.trim,0,1.31);
 add(f,box(.045,.5,.016),steel,.27,.55,.1);add(f,cone(.03,.09,4),steel,.27,.84,.1);add(f,box(.17,.032,.045),A.trim,.27,.31,.1);
 f.scale.setScalar(1.12);
};