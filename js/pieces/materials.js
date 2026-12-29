// Tượng chiến binh: dựng một lần, gộp lưới theo chất liệu rồi nhân bản
const pm=new T.PMREMGenerator(renderer),es=new T.Scene(),basic=c=>new T.MeshBasicMaterial({color:c});es.background=new T.Color(0x9fc0d8);
add(es,box(7,5,.1),basic(0xffffff),2,4,-7);add(es,box(20,.1,20),basic(0x4a5a30),0,-3);
const env=pm.fromScene(es).texture,metal=(c,r=.3)=>Object.assign(mat(c,.85,r),{envMap:env});
const skin=mat(0xe2ab84,0,.65),dark=mat(0x241a15,0,.6),leather=mat(0x6b4226,0,.75),steel=metal(0xc3ccd6),white=mat(0xe9e4da,0,.8);
const side=(cloth,trim,horse)=>({cloth:mat(cloth,0,.75),cape:Object.assign(mat(cloth,0,.8),{side:T.DoubleSide}),trim:metal(trim),horse:mat(horse,0,.6)});
const army={w:side(0xc43d2b,0xe3ad3b,0xe8dcc4),b:side(0x2450a8,0xb9cbe0,0x34303a)};
