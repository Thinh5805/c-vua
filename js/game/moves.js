const canPlay=()=>!game.game_over()&&!busy&&(mode==='local'||(mode==='ai'&&game.turn()==='w')||(mode==='room'&&roomData&&roomData.b&&game.turn()===myColor));
async function tap(sq){
 if(!canPlay())return;
 if(sel){const m=game.move({from:sel,to:sq,promotion:$('promo').value});
  if(m){sel=null;last=m;
   if(mode==='room'){busy=true;draw();
    try{await ref.update({moves:(roomData.moves+' '+m.from+m.to+(m.promotion||'')).trim()});busy=false;status()}
    catch(e){busy=false;game.undo();last=null;draw();status('Chưa gửi được nước đi. Kiểm tra mạng hoặc quyền chơi.')}
    return}
   draw();if(mode==='ai')aiTurn();return}}
 const p=game.get(sq);sel=p&&p.color===game.turn()?sq:null;draw();
}
function restart(){token++;game.reset();sel=last=null;busy=false;draw()}
