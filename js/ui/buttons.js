// Điều hướng menu: Bắt đầu → chế độ → (bạn bè: tạo phòng / nhập mã) hoặc (máy)
const screens=['sHome','sMode','sFriend','sJoin'];
function show(id){screens.forEach(s=>$(s).hidden=s!==id);$('msgFriend').textContent=$('msgJoin').textContent=''}
function openMenu(){leave();$('roomBadge').hidden=true;$('menu').hidden=false;show('sHome')}
function startGame(){$('menu').hidden=true;yaw=0}

document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>show(b.dataset.go));
$('start').onclick=()=>show('sMode');
$('pFriend').onclick=()=>show('sFriend');
$('toJoin').onclick=()=>{show('sJoin');$('code').focus()};
$('pAi').onclick=()=>{setMode('ai');startGame()};

// Mã phòng gồm 6 chữ số ngẫu nhiên
const newCode=()=>String(100000+Math.random()*900000|0);
$('create').onclick=async()=>{
 setMode('room');$('msgFriend').textContent='Đang tạo phòng…';
 if(await enter(newCode(),true,'msgFriend'))startGame();
};
$('code').oninput=e=>e.target.value=e.target.value.replace(/\D/g,'');
$('join').onclick=async()=>{
 setMode('room');$('msgJoin').textContent='Đang vào phòng…';
 if(await enter($('code').value.trim(),false,'msgJoin'))startGame();
};
$('code').onkeydown=e=>{if(e.key==='Enter')$('join').click()};

$('back').onclick=openMenu;
$('copyId').onclick=()=>{try{navigator.clipboard.writeText(roomCode);$('copyId').textContent='✅'}catch(e){}setTimeout(()=>$('copyId').textContent='📋',1500)};
$('reset').onclick=()=>{if(mode!=='room')return restart();if(ref&&myColor)ref.update({moves:''}).catch(()=>status('Chưa tạo được ván mới.'))};
$('flip').onclick=()=>yaw+=Math.PI;
