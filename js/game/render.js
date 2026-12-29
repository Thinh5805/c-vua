let animKey=null; // nước đi đã chạy hoạt ảnh (tránh lặp lại khi chọn quân khác)
function draw(){
 marks.traverse(o=>o.geometry&&o.geometry.dispose());
 pieces.clear();marks.clear();anim=null;
 const key=last?last.from+last.to+game.fen():null;
 game.board().forEach((row,i)=>row.forEach((p,f)=>{if(!p)return;const s='abcdefgh'[f]+(8-i),[x,z]=sqPos(s),m=makePiece(p.type,p.color);m.position.set(x,0,z);m.userData.sq=s;pieces.add(m);
  if(last&&s===last.to&&animKey!==key){anim={m,from:sqPos(last.from),to:[x,z],t:performance.now()};animKey=key;playMoveSound(last)}}));
 const mk=(geo,c,x,z,op=1,y=.012)=>{const o=add(marks,geo,new T.MeshBasicMaterial({color:c,transparent:op<1,opacity:op,depthWrite:false}),x,y,z);o.castShadow=o.receiveShadow=false;return o};
 const flat=o=>(o.rotation.x=-Math.PI/2,o);
 const ring=(s,c,r)=>{const[x,z]=sqPos(s);flat(mk(new T.RingGeometry(r,.47,28),c,x,z))};
 // Vết nước vừa đi chỉ hiện khi chưa chọn quân, để không rối với gợi ý
 if(last&&!sel){ring(last.from,0xf2c14e,.4);ring(last.to,0xf2c14e,.4)}
 if(sel){
  ring(sel,0xe4572e,.36);
  game.moves({square:sel,verbose:true}).forEach(m=>{const[x,z]=sqPos(m.to);
   if(m.captured||m.flags.includes('e')){ // ô có thể ăn quân: vòng đỏ + dấu X
    flat(mk(new T.CircleGeometry(.47,28),0xe03131,x,z,.35));flat(mk(new T.RingGeometry(.36,.47,28),0xe03131,x,z,1,.014));
    for(const a of[Math.PI/4,-Math.PI/4]){const b=mk(new T.BoxGeometry(.6,.02,.09),0xe03131,x,z,1,.03);b.rotation.y=a}
   }else flat(mk(new T.CircleGeometry(.15,20),0x2fbf71,x,z,.9)); // chấm xanh: ô đi được
  });
 }
 status();
}
