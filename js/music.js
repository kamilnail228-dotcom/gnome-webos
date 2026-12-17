function initMusic(body){
  body.innerHTML='<div class="music-app"><div><div class="music-title">Синтезатор</div><div class="music-buttons" id="m-btns"></div></div><div class="music-info">Нажмите на ноту — зазвучит тон. Web Audio API.</div></div>';
  const btns=body.querySelector('#m-btns'),NOTES=[['До',261.63],['Ре',293.66],['Ми',329.63],['Фа',349.23],['Соль',392.00],['Ля',440.00],['Си',493.88],['До2',523.25]];
  let ctx=null;
  btns.innerHTML=NOTES.map(([n,f])=>`<button data-f="${f}">${n}</button>`).join('');
  btns.querySelectorAll('button').forEach(b=>b.onclick=()=>{
    if(!ctx)ctx=new (window.AudioContext||window.webkitAudioContext)();
    const o=ctx.createOscillator(),g=ctx.createGain();
    o.frequency.value=Number(b.dataset.f);o.type='sine';o.connect(g);g.connect(ctx.destination);
    g.gain.setValueAtTime(0.3,ctx.currentTime);g.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+0.6);
    o.start();o.stop(ctx.currentTime+0.7);
    const note=document.createElement('span');note.className='music-note';note.textContent=b.textContent;body.querySelector('.music-info').appendChild(note);setTimeout(()=>note.remove(),600);
  });
}