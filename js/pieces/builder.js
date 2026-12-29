// Bộ dựng chung: mỗi loại quân tự đăng ký vào PIECES (xem pawn.js, rook.js, ...)
const PIECES={};
function build(t,A){
 const g=new T.Group();add(g,cyl(.36,.39,.07,28),A.cloth,0,.035);ring(g,A.trim,.36,.022,.07);
 const f=new T.Group();f.position.y=.06;g.add(f);
 PIECES[t](f,A);
 if(t!=='n')f.scale.multiplyScalar(1.25); // thú to hơn cho dễ nhìn (ngựa dài nên giữ nguyên)
 return g;
}
