(function(){
  const canvas = document.getElementById('confetti-canvas');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  function resize(){canvas.width = innerWidth; canvas.height = innerHeight}
  addEventListener('resize', resize); resize();

  const colors = ['#ff0044','#ffdd00','#00ff88','#00d4ff','#aa00ff','#ffffff'];
  let particles = [];
  function rand(a,b){return Math.random()*(b-a)+a}

  function spawn(x,y){
    const count = 8;
    for(let i=0;i<count;i++){
      particles.push({
        x: x,
        y: y,
        vx: rand(-6,6),
        vy: rand(-8,-2),
        size: rand(6,12),
        color: colors[Math.floor(Math.random()*colors.length)],
        life: 1,
        decay: rand(0.01,0.03),
        rot: rand(0,Math.PI*2),
        vr: rand(-0.25,0.25)
      });
    }
    // limit array size
    if(particles.length > 1000) particles.splice(0, particles.length - 1000);
  }

  let last = 0;
  window.addEventListener('mousemove', e=>{
    const now = Date.now();
    if(now - last > 12){ spawn(e.clientX, e.clientY); last = now }
  });
  // also spawn on touch
  window.addEventListener('touchmove', e=>{
    const t = e.touches[0]; if(!t) return; spawn(t.clientX, t.clientY);
  }, {passive:true});

  function update(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    for(let i = particles.length - 1; i >= 0; i--){
      const p = particles[i];
      p.vy += 0.25; // gravity
      p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life -= p.decay;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size*0.6);
      ctx.restore();

      if(p.life <= 0 || p.y > canvas.height + 50) particles.splice(i,1);
    }
    requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
})();