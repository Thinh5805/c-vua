function person(g,A,body,y,legs){
 if(legs==='robe')add(g,lathe([[0,0],[.26,0],[.22,.1],[.13,.34],[0,.36]]),A.cloth,0,y+.05);
 else for(const s of[-1,1]){const f=legs==='ride'?[s*.2,y+.1,.07]:[s*.1,y+.08,0];limb(g,steel,[s*.07,y+.36,0],f,.065,.045);ell(g,leather,f[0],f[1]-.02,f[2]+.035,.065,.05,.11)}
 add(g,lathe([[0,.3],[.135,.3],[.12,.4],[.17,.54],[.12,.63],[0,.64]]),body,0,y);
 add(g,cyl(.132,.132,.045),leather,0,y+.4);add(g,box(.06,.05,.03),A.trim,0,y+.4,.13);
 add(g,cyl(.05,.055,.08),skin,0,y+.65);ell(g,skin,0,y+.75,0,.108,.122,.108);ell(g,skin,0,y+.735,.11,.018,.028,.022);
 for(const s of[-1,1]){ell(g,dark,s*.04,y+.765,.1,.017,.014,.012);ell(g,A.trim,s*.175,y+.575,0,.085,.07,.085);limb(g,body,[s*.18,y+.56,0],[s*.235,y+.43,.01],.05,.042);limb(g,body,[s*.235,y+.43,.01],[s*.245,y+.38,.13],.042,.036);ell(g,skin,s*.245,y+.375,.15,.042,.042,.042)}
}
const capeAt=(g,A,y)=>add(g,new T.CylinderGeometry(.15,.29,.56,18,1,true,Math.PI/2,Math.PI),A.cape,0,y+.33,-.02);
function crown(g,A,y,r,n){add(g,cyl(r,r*.9,.07),A.trim,0,y);for(let i=0;i<n;i++){const a=i*Math.PI*2/n,x=Math.sin(a)*r*.9,z=Math.cos(a)*r*.9;add(g,cone(.028,.11,6),A.trim,x,y+.08,z);add(g,ball(.018),A.cloth,x,y+.14,z)}}
