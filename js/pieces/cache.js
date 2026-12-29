const cache={};
function makePiece(type,color){
 let p=cache[type+color];
 if(!p){const g=build(type,army[color]),by=new Map();g.updateMatrixWorld(true);
  g.traverse(o=>{if(!o.isMesh)return;const q=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();q.applyMatrix4(o.matrixWorld);let a=by.get(o.material);if(!a)by.set(o.material,a=[[],[]]);for(const[i,n]of[[0,'position'],[1,'normal']])for(const v of q.attributes[n].array)a[i].push(v)});
  p=cache[type+color]=new T.Group();
  for(const[m,[v,n]]of by){const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(v,3));q.setAttribute('normal',new T.Float32BufferAttribute(n,3));add(p,q,m)}}
 // Mô hình nhìn về +z: quân ngà (ở phía +z) quay lại nhìn quân xanh
 const c=p.clone();if(color==='w')c.rotation.y=Math.PI;return c;
}
