const sqPos=s=>[s.charCodeAt(0)-100.5,4.5-s[1]];
for(let f=0;f<8;f++)for(let r=1;r<9;r++){const s='abcdefgh'[f]+r,[x,z]=sqPos(s),t=add(scene,box(1,.12,1),tileM[0],x,-.06,z);t.userData.sq=s;t.castShadow=t.receiveShadow=false;tiles.push(t)}
