function aiTurn(){
 if(game.game_over())return;
 busy=true;status();const t=token;
 setTimeout(()=>{if(t!==token)return;const d=+$('level').value;let best,a=-1e9;
  for(const m of game.moves().sort(()=>Math.random()-.5)){game.move(m);const v=-search(d-1,-1e9,-a)+(d===1?Math.random()*80:0);game.undo();if(v>a){a=v;best=m}}
  last=game.move(best);busy=false;draw()},450);
}
