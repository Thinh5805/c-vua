const mat=(c,m=.15,r=.5)=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:r});
function add(g,geo,m,x=0,y=0,z=0){const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;g.add(o);return o}
const cyl=(a,b,h,s=20)=>new T.CylinderGeometry(a,b,h,s),ball=r=>new T.SphereGeometry(r,20,14),box=(x,y,z)=>new T.BoxGeometry(x,y,z),cone=(r,h,s=20)=>new T.ConeGeometry(r,h,s);
