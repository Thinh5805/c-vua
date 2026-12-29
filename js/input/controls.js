// Chạm để đi, kéo để xoay, chụm hoặc lăn chuột để thu phóng
const ptr=new Map(),ray=new T.Raycaster();let moved=0,pinch=0;
const el=renderer.domElement,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);if(!ptr.size)moved=0;ptr.set(e.pointerId,[e.clientX,e.clientY]);pinch=0};
el.onpointermove=e=>{const o=ptr.get(e.pointerId);if(!o)return;const dx=e.clientX-o[0],dy=e.clientY-o[1];ptr.set(e.pointerId,[e.clientX,e.clientY]);moved+=Math.abs(dx)+Math.abs(dy);
 if(ptr.size>1){const[a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoom=clamp(zoom*pinch/d,.6,1.5);pinch=d;moved+=99}
 else if(moved>8){yaw-=dx*.008;pitch=clamp(pitch+dy*.006,.45,1.45)}};
el.onpointercancel=e=>ptr.delete(e.pointerId);
el.onpointerup=e=>{ptr.delete(e.pointerId);if(moved>8)return;const b=el.getBoundingClientRect();
 ray.setFromCamera({x:(e.clientX-b.left)/b.width*2-1,y:1-(e.clientY-b.top)/b.height*2},cam);
 const hit=ray.intersectObjects([...pieces.children,...tiles],true)[0];if(!hit)return;let o=hit.object;while(!o.userData.sq)o=o.parent;tap(o.userData.sq)};
el.addEventListener('wheel',e=>{e.preventDefault();zoom=clamp(zoom+e.deltaY*.001,.6,1.5)},{passive:false});
