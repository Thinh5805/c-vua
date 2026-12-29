function leave(){if(stop)stop();stop=ref=roomData=myColor=null}
function apply(data){
 const flipNow=!roomData;roomData=data;myColor=data.w===me?'w':data.b===me?'b':null;
 game.reset();last=null;sel=null;
 for(const s of data.moves.split(' ').filter(Boolean))last=game.move({from:s.slice(0,2),to:s.slice(2,4),promotion:s[4]});
 if(flipNow)yaw=myColor==='b'?Math.PI:0;
 draw();
}
// Vào/tạo phòng. Trả về true nếu thành công; lỗi hiện ở ô thông báo `msgId` của menu.
async function enter(code,create,msgId){
 const fail=m=>{$(msgId).textContent=m;return false};
 if(!db)return fail('Chơi với bạn bè cần mạng và phải mở bản đã đăng trên Claude.');
 if(!/^\d{6}$/.test(code))return fail('Mã phòng gồm 6 chữ số.');
 leave();restart();const r=db.doc('rooms/'+code),t=token;
 try{
  if(create){if((await r.get()).exists)return fail('Mã bị trùng, hãy bấm Tạo phòng lại.');await r.set({w:me,b:'',moves:''})}
  else{const s=await r.get();if(!s.exists)return fail('Không tìm thấy phòng '+code+'.');const d=s.data();if(!d.b&&d.w!==me)await r.update({b:me})}
  if(t!==token||mode!=='room')return false;
  ref=r;roomCode=code;$('code').value=code;$('roomId').textContent=code;$('roomBadge').hidden=false;
  stop=r.onSnapshot(s=>{if(s.exists&&ref===r)apply(s.data())},()=>status('Mất kết nối phòng. Hãy vào lại.'));
  return true;
 }catch(e){return fail('Không vào được phòng. Bạn cần quyền tham gia (không chỉ xem) trên trang này.')}
}