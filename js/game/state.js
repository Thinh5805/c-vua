const pieces=new T.Group(),marks=new T.Group();scene.add(pieces,marks);
let mode='ai',sel=null,last=null,anim=null,yaw=0,pitch=.95,zoom=1,token=0,db=null,ref=null,stop=null,roomData=null,myColor=null,roomCode='',busy=false;
let me;try{me=sessionStorage.getItem('cid')}catch(e){}
if(!me){me=Math.random().toString(36).slice(2,10);try{sessionStorage.setItem('cid',me)}catch(e){}}
