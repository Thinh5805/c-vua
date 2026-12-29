// Rừng low-poly: nền đất, cây, đá, cỏ, lều, lửa trại, hồ nước
let seed=7;const rnd=(a=1,b=0)=>b+(a-b)*((seed=seed*16807%2147483647)/2147483647);
const fm=c=>new T.MeshStandardMaterial({color:c,flatShading:true,roughness:.85});
function speckle(base,dots){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle=base;x.fillRect(0,0,128,128);
 for(let i=0;i<700;i++){x.fillStyle=dots[i%dots.length];x.fillRect(rnd(128),rnd(128),rnd(4,1),rnd(5,1))}return new T.CanvasTexture(c)}
const grassT=speckle('#5c8f3a',['#6da544','#4d7c32','#7fb24c']);grassT.wrapS=grassT.wrapT=T.RepeatWrapping;grassT.repeat.set(24,24);
add(scene,box(80,.4,80),new T.MeshStandardMaterial({map:grassT,roughness:1}),0,-.33);
// Bàn cờ = bãi đất trống giữa rừng: nền đất nện, mép đất lấn ra cỏ
const dirtT=speckle('#9a7249',['#a98156','#876240','#b58f63','#7a5636']);dirtT.wrapS=dirtT.wrapT=T.RepeatWrapping;dirtT.repeat.set(4,4);
const dirtM=new T.MeshStandardMaterial({map:dirtT,roughness:1});
add(scene,box(8.7,.14,8.7),dirtM,0,-.07);
add(scene,box(9.5,.08,9.5),dirtM,0,-.1);
for(let i=0;i<26;i++){const a=i/26*Math.PI*2,o=add(scene,ball(1),dirtM,Math.cos(a)*rnd(5.3,4.7),-.09,Math.sin(a)*rnd(5.3,4.7));o.scale.set(rnd(1.3,.6),.08,rnd(1.3,.6))}
// Ô cờ chỉ là vùng bấm vô hình trên nền đất (không vẽ màu riêng)
const tiles=[],tileM=[new T.MeshBasicMaterial({visible:false})];
// Đường kẻ ô: rãnh đất sẫm khắc xuống nền
for(let i=-4;i<=4;i++){const m=fm(i%8?0x4a3320:0x3a2616);add(scene,box(.07,.01,8.07),m,i,.001);add(scene,box(8.07,.01,.07),m,0,.001,i)}
