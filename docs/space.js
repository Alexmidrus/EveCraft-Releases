(() => {
  const sky = document.querySelector('#sky');
  const TAU = Math.PI * 2;
  const clamp = x => Math.max(0, Math.min(1,x));
  const smooth = x => (x=clamp(x),x*x*(3-2*x));
  function random(seed) {
    return () => ((seed = Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  }
  const rng = random(9127), grid = Float32Array.from({length:65536},rng);
  function noise(x,y) {
    const i=Math.floor(x), j=Math.floor(y);
    let u=x-i,v=y-j; u=u*u*(3-2*u);v=v*v*(3-2*v);
    const a=grid[(i+j*256)&65535],b=grid[(i+j*256+1)&65535],
          c=grid[(i+j*256+256)&65535],d=grid[(i+j*256+257)&65535];
    return (a+u*(b-a))*(1-v)+(c+u*(d-c))*v;
  }
  function clouds(x,y,layers) {
    let a=.52, v=0;
    for(let i=0;i<layers;i++) {
      v+=a*noise(x,y);
      const old=x;
      x=1.69*x-1.23*y+31;y=1.23*old+1.69*y+23;a*=.52;
    }
    return v;
  }
  function glow(c,x,y,rx,ry,rgb,alpha) {
    c.save();c.translate(x,y);c.scale(rx,ry);
    const g=c.createRadialGradient(0,0,0,0,0,1);
    g.addColorStop(0,'rgba('+rgb+','+alpha+')');
    g.addColorStop(.25,'rgba('+rgb+','+alpha*.53+')');
    g.addColorStop(1,'rgba('+rgb+',0)');
    c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();
  }

  function drawSky() {
    const w=sky.width=Math.min(2400,Math.round(sky.clientWidth*devicePixelRatio));
    const h=sky.height=Math.round(w*sky.clientHeight/sky.clientWidth);
    const c=sky.getContext('2d'),rnd=random(16044);
    const small=document.createElement('canvas');
    const sw=small.width=Math.min(960,w),sh=small.height=Math.round(sw*h/w);
    const l=small.getContext('2d'),im=l.createImageData(sw,sh),p=im.data;
    const mobile=sky.clientWidth<=800;
    for(let j=0;j<sh;j++)for(let i=0;i<sw;i++){
      const u=i/sw,v=j/sh,x=u*6,y=v*6;
      const m=clouds(x+noise(x,y),y,6);
      const n=clouds(x*2+2*m,y*3+2.6*m,6);
      const side=Math.abs(u-.5)*2;
      const band=v-.81+.26*side+.38*(m-.5);
      const fade=mobile?smooth((v-.43)*4):smooth(side*1.35);
      const a=fade*(.07+.8*Math.exp(-band*band*19))*Math.pow(clamp((n+.45*m-.31)*1.6),3);
      const k=(j*sw+i)*4,d=rnd()*3;
      const blue=mobile?v<.74:u<.5;
      p[k]=10+d+a*(blue?22:188);
      p[k+1]=12+d+a*(blue?118:136);
      p[k+2]=16+d+a*(blue?192:46);
      p[k+3]=255;
    }
    l.putImageData(im,0,0);c.drawImage(small,0,0,w,h);
    for(let i=0;i<w*h/1150;i++){
      const x=rnd()*w,y=rnd()*h,t=rnd();
      c.fillStyle='rgba(240,234,220,'+((.1+rnd()*.8)*(.55+.45*y/h))+')';
      c.beginPath();c.arc(x,y,.28+t**5,0,TAU);c.fill();
    }
    if(!mobile){
      glow(c,0,h*.72,w*.39,h*.54,'52,186,255',.24);
      glow(c,w,h*.72,w*.39,h*.54,'227,168,72',.24);
    }
  }

  const flow=document.querySelector('#flow'), app=document.querySelector('.app');
  const ctx=flow.getContext('2d');
  const colors=['75,200,255','227,172,79'];
  // Each pair travels along a single line, with a short delay inside the window.
  const pairs=[[944,597],[3840,3839],[971,626],[13000,11370],[999,645],[969,624]];
  const profits=['+420K ISK','+1.4M ISK','+3.2M ISK','+9.6M ISK','+28.5M ISK','+2.8M ISK'];
  const images=pairs.map(([bp,id])=>[
    'types_bp_'+bp+'_64.webp',
    id===645||id===3839||id===11370 ? 'product-'+id+'.png' : 'types_icon_'+id+'_64.webp'
  ].map(file=>{
    const img=new Image();
    img.onload=()=>{if(!playing) paint()};
    img.src='assets/'+file;
    return img;
  }));

  let w,h,vertical,edge,size,tracks,elapsed=0,previous=0,frame,playing=false,lastIn=-1,lastOut=-1;
  function geometry(){
    w=flow.clientWidth;
    h=flow.clientHeight;
    vertical=app.offsetTop>0;
    edge=vertical?app.offsetTop:app.offsetLeft;
    size=vertical?Math.min(edge*.39,w*.105):Math.min(68,w*.042,h*.135);
    tracks=vertical?4:6;
    const scale=Math.min(devicePixelRatio,2);
    flow.width=w*scale;
    flow.height=h*scale;
    ctx.setTransform(scale,0,0,scale,0,0);
  }
  // t = 0 at the outer edge, t = 1 at the program window.
  function point(side,lane,t){
    const row=(lane+.5)/tracks;
    const across=(row-.5)*(1-.38*t*t);
    const depth=t*(edge+size*.7);
    if(vertical) return [w*(.5+across*.94),side?h-depth:depth];
    return [side?w-depth:depth,h*(.54+across*.95)];
  }
  function trail(side,lane,start,end,width,alpha){
    ctx.beginPath();
    for(let i=0;i<=18;i++){
      const [x,y]=point(side,lane,start+(end-start)*i/18);
      ctx.lineTo(x,y);
    }
    ctx.lineWidth=width;
    ctx.strokeStyle='rgba('+colors[side]+','+alpha+')';
    ctx.stroke();
  }
  function paint(){
    if(!w)return;
    ctx.clearRect(0,0,w,h);
    let inPulse=0,outPulse=0;
    const tags=[];
    for(let lane=0;lane<tracks;lane++){
      const cycle=elapsed/5500+[.22,.72,.42,.88,.12,.58][lane];
      for(let side=0;side<2;side++){
        const color=colors[side],dir=side?-1:1;
        const phase=cycle-side*.08;
        const f=phase-Math.floor(phase);
        const t=side?1-f:f;
        const hit=Math.exp(-Math.pow((1-t)*7.5,2));
        if(side) outPulse=Math.max(outPulse,hit);
        else inPulse=Math.max(inPulse,hit);
        const [x,y]=point(side,lane,t);
        const a=smooth(f*9)*smooth((1-f)*9);
        const unit=size*(1-.27*t);
        trail(side,lane,0,1,7,.065);
        trail(side,lane,0,1,1.3,.52);
        for(let i=0;i<3;i++){
          const u=(elapsed/2700+i/3+lane*.22)%1;
          const p=side?1-u:u;
          const [sx,sy]=point(side,lane,p);
          trail(side,lane,p-dir*.1,p,1,.65);
          glow(ctx,sx,sy,10,5,color,.76);
          glow(ctx,sx,sy,3,2,'255,255,255',1);
        }
        for(let j=0;j<7;j++){
          const p=t-dir*j*.045;
          trail(side,lane,p,p-dir*.045,3,a*(1-j/7)*.8);
        }
        const index=lane;
        const icon=images[index][side];
        if(!icon.naturalWidth)continue;
        glow(ctx,x,y,unit*1.4,unit*1.4,color,a*.58);
        ctx.save();
        ctx.globalAlpha=a;
        ctx.translate(x,y);
        ctx.rotate(dir*(lane%2?1:-1)*.14);
        ctx.drawImage(icon,-unit/2,-unit/2,unit,unit);
        ctx.lineWidth=1.3;
        ctx.strokeStyle='rgba('+color+',.85)';
        ctx.strokeRect(-unit/2,-unit/2,unit,unit);
        ctx.restore();
        if(side===1){
          const tagAlpha=smooth((f-.08)*6)*smooth((.94-f)*5);
          if(tagAlpha>.02) tags.push([x,y,unit,f,tagAlpha,profits[index]]);
        }
      }
    }
    for(const [x,y,unit,f,tagAlpha,text] of tags){
      const fs=Math.max(10,Math.min(12,Math.round(unit*.21)));
      ctx.save();
      ctx.globalAlpha=tagAlpha;
      ctx.font='600 '+fs+'px "JetBrains Mono",monospace';
      ctx.textAlign='center';
      ctx.textBaseline='middle';
      const tw=ctx.measureText(text).width;
      const pw=tw+12,ph=fs+8;
      const tx=Math.max(pw/2+4,Math.min(w-pw/2-4,x));
      const ty=vertical ? y+unit/2+ph/2+6+f*4 : y-unit/2-ph/2-7-f*6;
      ctx.beginPath();
      if(ctx.roundRect) ctx.roundRect(tx-pw/2,ty-ph/2,pw,ph,4);
      else ctx.rect(tx-pw/2,ty-ph/2,pw,ph);
      ctx.fillStyle='rgba(12,16,15,.84)';
      ctx.fill();
      ctx.lineWidth=1;
      ctx.strokeStyle='rgba(89,217,142,.45)';
      ctx.stroke();
      ctx.fillStyle='#59d98e';
      ctx.fillText(text,tx,ty+.5);
      ctx.restore();
    }
    const qIn=Math.round(inPulse*50)/50,qOut=Math.round(outPulse*50)/50;
    if(qIn!==lastIn){lastIn=qIn;app.style.setProperty('--in-pulse',qIn);}
    if(qOut!==lastOut){lastOut=qOut;app.style.setProperty('--out-pulse',qOut);}
  }
  function tick(now){
    if(previous)elapsed+=Math.min(now-previous,80);
    previous=now;
    paint();
    frame=requestAnimationFrame(tick);
  }
  window.playFlow=enabled=>{
    playing=enabled;
    cancelAnimationFrame(frame);
    previous=0;
    if(enabled)frame=requestAnimationFrame(tick);
  };
  function layout(){geometry();paint()}
  layout();
  new ResizeObserver(layout).observe(flow.parentElement);
  let timer;
  new ResizeObserver(()=>{
    clearTimeout(timer);
    timer=setTimeout(drawSky,100);
  }).observe(sky.parentElement);
  drawSky();
})();

