// Âm thanh tạo bằng Web Audio (không cần file âm thanh)
let audioCtx=null,muted=false;
function ac(){
 if(!audioCtx){try{audioCtx=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return null}}
 if(audioCtx.state==='suspended')audioCtx.resume();
 return audioCtx;
}
function noise(a,dur,type,freq,vol,t0=0){
 const n=a.sampleRate*dur|0,b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);
 for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3);
 const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();
 s.buffer=b;f.type=type;f.frequency.value=freq;g.gain.value=vol;
 s.connect(f);f.connect(g);g.connect(a.destination);s.start(a.currentTime+t0);
}
function tone(a,f0,f1,dur,vol,type='sine',t0=0){
 const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+t0;
 o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);
 g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);
 o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur+.02);
}
// Đi quân: tiếng "cộc" gỗ nhẹ
function sfxMove(){const a=ac();if(!a||muted)return;noise(a,.07,'lowpass',1800,.5);tone(a,220,110,.09,.5)}
// Ăn quân: tiếng va mạnh, nặng và vang hơn
function sfxCapture(){const a=ac();if(!a||muted)return;noise(a,.16,'bandpass',900,.9);tone(a,160,60,.2,.8,'triangle');tone(a,300,120,.1,.4,'square',.04);noise(a,.08,'highpass',2500,.3,.05)}
// Chiếu / chiếu hết: hai nốt chuông ngắn
function sfxCheck(mate){const a=ac();if(!a||muted)return;tone(a,880,880,.18,.25,'sine',.12);tone(a,mate?523:1175,mate?523:1175,mate?.5:.2,.25,'sine',.28)}
function playMoveSound(m){
 if(m.captured||(m.flags&&m.flags.includes('e')))sfxCapture();else sfxMove();
 if(game.in_checkmate())sfxCheck(true);else if(game.in_check())sfxCheck(false);
}
// Trình duyệt chỉ cho phát tiếng sau khi người dùng chạm vào trang
addEventListener('pointerdown',()=>ac(),{once:true});
