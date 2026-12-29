function status(msg){
 const who=game.turn()==='w'?'Quân ngà':'Quân xanh';
 let s=game.in_checkmate()?who+' bị chiếu hết':game.in_draw()||game.in_stalemate()||game.in_threefold_repetition()?'Hòa cờ':'Lượt '+who.toLowerCase()+(game.in_check()?', đang bị chiếu!':'');
 if(mode==='ai'&&busy)s='Máy đang suy nghĩ…';
 if(mode==='room'){s=!roomData?'Đang chờ vào phòng…':'Phòng '+roomCode+' · '+(!roomData.b?'đang chờ đối thủ':(myColor?'bạn cầm '+(myColor==='w'?'quân ngà':'quân xanh'):'bạn đang xem')+' · '+s)}
 $('status').textContent=msg||s;
}
