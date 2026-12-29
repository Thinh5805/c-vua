const $=id=>document.getElementById(id),T=THREE,game=new Chess(),view=$('view');
const renderer=new T.WebGLRenderer({antialias:true,alpha:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;view.appendChild(renderer.domElement);
const scene=new T.Scene(),cam=new T.PerspectiveCamera(38,1,.1,100);
scene.add(new T.HemisphereLight(0xdff1ff,0x3d5a2a,.7));
const sun=new T.DirectionalLight(0xffe6b8,.85);sun.position.set(4,10,5);sun.castShadow=true;
Object.assign(sun.shadow.camera,{left:-10,right:10,top:10,bottom:-10});sun.shadow.mapSize.set(2048,2048);scene.add(sun);
