PIECES.n=function(f,A){const h=A.horse;ell(f,h,0,.42,-.02,.17,.18,.31);for(const x of[-.1,.1]){limb(f,h,[x,.38,-.2],[x,.21,-.26],.07,.038);limb(f,h,[x,.21,-.26],[x,.05,-.21],.036,.03);add(f,cyl(.038,.05,.06),dark,x,.03,-.21)
   const lift=x>0?.13:0;limb(f,h,[x,.38,.19],[x,.22+lift,.23+lift],.065,.036);limb(f,h,[x,.22+lift,.23+lift],[x,.05+lift,.22+lift*.6],.034,.03);add(f,cyl(.038,.05,.06),dark,x,.03+lift,.22+lift*.6)}
  limb(f,h,[0,.45,.2],[0,.74,.38],.12,.07);limb(f,h,[0,.76,.37],[0,.62,.56],.078,.048);for(const s of[-1,1]){add(f,cone(.028,.11,8),h,s*.045,.86,.35);ell(f,dark,s*.067,.74,.44,.014,.016,.018)}
  limb(f,leather,[0,.56,.18],[0,.83,.31],.035,.028);limb(f,leather,[0,.5,-.31],[0,.2,-.46],.06,.02);add(f,box(.37,.2,.27),A.cloth,0,.48,-.05);ring(f,A.trim,.056,.012,.66,0,.52);
  const mane=A.horse===army.w.horse?dark:white;
  for(let i=0;i<6;i++){const k=i/5;ell(f,mane,0,.8-k*.25,.34-k*.17,.035,.06,.05)}
  ell(f,mane,0,.84,.4,.04,.05,.05);add(f,box(.2,.04,.24),leather,0,.62,-.04);
  f.scale.setScalar(1.12)};