const V=(a)=>new T.Vector3(...a),up=V([0,1,0]);
function limb(g,m,a,b,r1,r2=r1){const A=V(a),d=V(b).sub(A),o=add(g,cyl(r2,r1,d.length(),10),m);o.position.copy(A).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(up,d.normalize());add(g,ball(r2),m,...b);return o}
function ell(g,m,x,y,z,a,b,c){const o=add(g,ball(1),m,x,y,z);o.scale.set(a,b,c);return o}
const lathe=a=>new T.LatheGeometry(a.map(p=>new T.Vector2(...p)),20),ring=(g,m,r,t,y,x=0,z=0)=>{const o=add(g,new T.TorusGeometry(r,t,8,24),m,x,y,z);o.rotation.x=Math.PI/2;return o};
const dome=(g,m,y)=>add(g,new T.SphereGeometry(.128,20,10,0,Math.PI*2,0,Math.PI/2),m,0,y);
