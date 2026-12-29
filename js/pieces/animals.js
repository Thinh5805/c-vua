// Các con vật: vật liệu lông và khung dáng chung (thú chibi đứng thẳng, quay mặt về +z)
const fur=(c,r=.95)=>mat(c,0,r);
const FUR={lion:fur(0xdba43f),mane:fur(0x7a3f18),lionBelly:fur(0xf1d58f),tiger:fur(0xee8a2c),stripe:fur(0x1b1410),cream:fur(0xf6ecd8),pink:fur(0xe8a0a8),
 jag:fur(0xe5ad4c),spot:fur(0x1a1410),monkey:fur(0x8a5a3a),monkeyFace:fur(0xeccaa3),badger:fur(0x1e1e22),badgerBack:fur(0xdadada),
 nose:mat(0x1a1010,0,.4),eye:mat(0x0d0a08,0,.25)};
function eyes(f,y,z,x=.075,r=.03){for(const s of[-1,1]){ell(f,FUR.eye,s*x,y,z,r,r*1.15,r*.7);ell(f,white,s*x+s*.009,y+.012,z+.02,r*.36,r*.36,r*.2)}}
// o: {fur, belly, muzzle, bw (độ béo)}; khăn quàng mang màu đội
function critter(f,A,o){
 const{fur:F,belly=F,muzzle=belly,bw=1}=o;
 ell(f,F,0,.37,0,.2*bw,.27,.17*bw);ell(f,belly,0,.35,.08*bw,.13*bw,.2,.1*bw);
 for(const s of[-1,1]){
  limb(f,F,[s*.09*bw,.2,0],[s*.1*bw,.07,.05],.075,.06);ell(f,F,s*.1*bw,.045,.08,.085,.055,.12);
  limb(f,F,[s*.19*bw,.5,0],[s*.26*bw,.31,.07],.055,.045);ell(f,F,s*.265*bw,.28,.09,.05,.05,.05);
 }
 ell(f,F,0,.78,0,.2,.18,.18);
 ell(f,muzzle,0,.725,.14,.095,.07,.085);ell(f,FUR.nose,0,.745,.215,.032,.024,.024);
 eyes(f,.805,.155);
 ring(f,A.cloth,.13,.05,.585);add(f,box(.075,.22,.03),A.cloth,.09,.49,.165).rotation.z=-.15;
}
// Đốm/sọc rải đều (xác định, không dùng ngẫu nhiên)
function bodySpots(f,m,n,bw,sz){for(let i=0;i<n;i++){const th=i*2.4,y=.2+(i*.053)%.4,yy=(y-.37)/.27,rf=Math.sqrt(Math.max(0,1-yy*yy)),x=Math.sin(th)*.2*bw*rf,z=Math.cos(th)*.17*bw*rf;if(z>.06&&Math.abs(x)<.11)continue;ell(f,m,x,y,z,sz,sz,sz*.6)}}