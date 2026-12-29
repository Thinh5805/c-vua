// Máy: negamax cắt tỉa alpha-beta
const val={p:100,n:310,b:325,r:500,q:900,k:0};
function score(){let s=0;game.board().forEach((row,r)=>row.forEach((p,f)=>{if(p){let v=val[p.type]+('pnb'.includes(p.type)?14-2*(Math.abs(3.5-r)+Math.abs(3.5-f)):0);s+=p.color===game.turn()?v:-v}}));return s}
function search(d,a,b){
 if(!d)return score();
 const ms=game.moves().sort((x,y)=>y.includes('x')-x.includes('x'));
 if(!ms.length)return game.in_check()?-1e5-d:0;
 for(const m of ms){game.move(m);const v=-search(d-1,-b,-a);game.undo();if(v>=b)return b;if(v>a)a=v}
 return a;
}
