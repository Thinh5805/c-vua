// Các nút biểu tượng ở thanh trên: độ khó, phong cấp, ngày/đêm
const LEVELS=[['1','Dễ'],['2','Vừa'],['3','Khó']],PROMOS=[['q','Hậu','♛'],['r','Xe','♜'],['b','Tượng','♝'],['n','Mã','♞']];
function cycle(sel,list){const i=list.findIndex(o=>o[0]===sel.value);sel.value=list[(i+1)%list.length][0]}
$('lvlBtn').onclick=()=>{cycle($('level'),LEVELS);const[v,n]=LEVELS.find(o=>o[0]===$('level').value);$('lvlBtn').innerHTML='🤖<small>'+v+'</small>';$('lvlBtn').title='Độ khó: '+n};
$('promoBtn').onclick=()=>{cycle($('promo'),PROMOS);const[,n,g]=PROMOS.find(o=>o[0]===$('promo').value);$('promoBtn').textContent=g;$('promoBtn').title='Phong cấp thành: '+n};

// Sáng tối: ban ngày (mặc định) → ban đêm → chuyển dần từ đêm sang ngày rồi giữ ban ngày → bấm nữa quay lại ban ngày
const TIME_MODES=[['☀️','Ban ngày'],['🌙','Ban đêm'],['🌗','Chuyển từ đêm sang ngày (rồi giữ nguyên)']];
let timeMode=0;
function applyTimeMode(){
 autoDay=timeMode===2;
 if(timeMode===0)setTime(.45);
 if(timeMode===1)setTime(.02);
 if(timeMode===2)setTime(.02);
 $('timeBtn').textContent=TIME_MODES[timeMode][0];$('timeBtn').title=TIME_MODES[timeMode][1];
}
$('timeBtn').onclick=()=>{timeMode=(timeMode+1)%3;applyTimeMode()};
applyTimeMode();

// Bật/tắt âm thanh
$('soundBtn').onclick=()=>{muted=!muted;$('soundBtn').textContent=muted?'🔇':'🔊';$('soundBtn').title='Âm thanh: '+(muted?'tắt':'bật')};
