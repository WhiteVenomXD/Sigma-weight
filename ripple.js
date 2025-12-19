(function(){
  const canvas = document.getElementById('ripple-canvas');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  let w=0,h=0;
  function resize(){w=canvas.width=innerWidth; h=canvas.height=innerHeight}
  addEventListener('resize', resize); resize();

  const ripples = [];
  function spawn(x,y){
    const max = Math.max(w,h) * 0.8;
    ripples.push({x,y,r:0,max,alpha:0.9,stroke:4 + Math.random()*6});
    if(ripples.length>30) ripples.splice(0,ripples.length-30);
  }

  function onPointer(e){
    const rect = canvas.getBoundingClientRect();
    let clientX = e.clientX;
    let clientY = e.clientY;
    if(e.touches && e.touches[0]){ clientX = e.touches[0].clientX; clientY = e.touches[0].clientY }
    if(clientX == null || clientY == null) return;
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    // spawn 3 ripples in quick succession
    for(let i=0;i<3;i++){
      setTimeout(()=>spawn(x,y), i * 120);
    }

    // small device vibration if available
    try{ if(navigator && navigator.vibrate) navigator.vibrate(60); }catch(e){}

    // small visual vibration: add class to screen wrapper briefly
    const wrapper = document.querySelector('.screen-wrapper');
    if(wrapper){
      wrapper.classList.add('click-shake');
      setTimeout(()=>wrapper.classList.remove('click-shake'), 150);
    }
  }

  window.addEventListener('pointerdown', onPointer);
  window.addEventListener('touchstart', onPointer, {passive:true});

  function draw(){
    ctx.clearRect(0,0,w,h);
    for(let i = ripples.length-1; i>=0; i--){
      const p = ripples[i];
      p.r += Math.max(4, p.max * 0.015);
      p.alpha -= 0.01;
      const grd = ctx.createRadialGradient(p.x, p.y, p.r*0.6, p.x, p.y, p.r);
      grd.addColorStop(0, `rgba(255,255,255,0)`);
      grd.addColorStop(0.85, `rgba(255,255,255,0)`);
      grd.addColorStop(1, `rgba(255,255,255,${(p.alpha*0.2).toFixed(3)})`);
      ctx.beginPath();
      ctx.strokeStyle = `rgba(255,255,255,${(p.alpha*0.35).toFixed(3)})`;
      ctx.lineWidth = p.stroke;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.stroke();

      // subtle inner ripple using gradient overlay
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = grd;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2); ctx.fill();
      ctx.globalCompositeOperation = 'source-over';

      if(p.alpha <= 0) ripples.splice(i,1);
    }
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
})();