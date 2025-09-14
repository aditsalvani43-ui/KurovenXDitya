```javascript
const stage = document.getElementById('stage');
const spawnBtn = document.getElementById('spawn');
const spawnMany = document.getElementById('spawnMany');
const clearBtn = document.getElementById('clear');
const crashBtn = document.getElementById('fakeCrash');
const pointer = document.getElementById('pointer');

function rand(range){return Math.floor(Math.random()*range)}

function makeBug(x,y){
  const b = document.createElement('div');
  b.className='bug float';
  b.style.left = x+'px';
  b.style.top = y+'px';
  b.style.transform = `rotate(${rand(360)}deg)`;
  b.innerHTML = '<div class="eye"></div><div class="eye r"></div>';
  b.addEventListener('click', e=>{
    e.stopPropagation();
    catchBug(b);
  });
  stage.appendChild(b);
  setInterval(()=>{
    const nx = Math.max(8, Math.min(stage.clientWidth-56, parseInt(b.style.left) + rand(120)-60));
    const ny = Math.max(8, Math.min(stage.clientHeight-56, parseInt(b.style.top) + rand(120)-60));
    b.style.left = nx+'px';
    b.style.top = ny+'px';
  }, 1800 + rand(1600));
  return b;
}

function catchBug(b){
  b.style.transition='transform 0.35s ease, opacity 0.35s ease';
  b.style.transform += ' scale(0.2) rotate(60deg)';
  b.style.opacity=0;
  setTimeout(()=>b.remove(),400);
}

spawnBtn.addEventListener('click', ()=>{
  const x = rand(stage.clientWidth-64)+8;
  const y = rand(stage.clientHeight-64)+8;
  makeBug(x,y);
});

spawnMany.addEventListener('click', ()=>{
  for(let i=0;i<10;i++){
    const x = rand(stage.clientWidth-64)+8;
    const y = rand(stage.clientHeight-64)+8;
    makeBug(x,y);
  }
});

clearBtn.addEventListener('click', ()=>{
  document.querySelectorAll('.bug').forEach(b=>b.remove());
});

crashBtn.addEventListener('click', ()=>{
  showCrashOverlay();
});

function showCrashOverlay(){
  const overlay = document.createElement('div');
  overlay.className='crash';
  overlay.innerHTML = `<h2>System Error — 0xB00B1E</h2><p class="small">Sistem menemukan anomali. Tidak perlu panik — ini hanya prank.</p><div style="display:flex;gap:8px;margin-top:10px;"><button id='reload'>Muat Ulang</button><button id='close'>Tutup</button></div>`;
  overlay.addEventListener('click', e=>e.stopPropagation());
  document.getElementById('app').appendChild(overlay);
  document.getElementById('reload').addEventListener('click', ()=>location.reload());
  document.getElementById('close').addEventListener('click', ()=>overlay.remove());
}

document.addEventListener('mousemove', e=>{
  pointer.style.display='block';
  pointer.style.left = e.clientX + 'px';
  pointer.style.top = e.clientY + 'px';
});

stage.addEventListener('click', e=>{
  const rect = stage.getBoundingClientRect();
  const x = e.clientX - rect.left - 24;
  const y = e.clientY - rect.top - 24;
  makeBug(x,y);
});

for(let i=0;i<4;i++){
  const x = rand(stage.clientWidth-64)+8;
  const y = rand(stage.clientHeight-64)+8;
  makeBug(x,y);
}
```
