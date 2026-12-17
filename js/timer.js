function initTimer(body){
  body.innerHTML='<div class="timer-app"><div class="timer-tabs"><button class="active" data-t="sw">Секундомер</button><button data-t="cd">Таймер</button></div><div class="timer-display" id="t-disp">00:00.00</div><div class="timer-inputs" id="t-inputs" style="display:none"><input type="number" id="t-min" value="5" min="0" max="99"><span>мин</span><input type="number" id="t-sec" value="0" min="0" max="59"><span>сек</span></div><div class="timer-buttons"><button id="t-start">Старт</button><button class="ghost" id="t-reset">Сброс</button></div></div>';
  const disp=body.querySelector('#t-disp'),inputs=body.querySelector('#t-inputs'),tabs=body.querySelectorAll('.timer-tabs button');
  let mode='sw',running=false,startTime=0,rafId=null,cdTarget=0;
  function fmt(ms){
    if(mode==='sw'){const m=Math.floor(ms/60000),s=Math.floor((ms%60000)/1000),cs=Math.floor((ms%1000)/10);return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}.${String(cs).padStart(2,'0')}`;}
    const t=Math.max(0,Math.ceil(ms/1000));return `${String(Math.floor(t/60)).padStart(2,'0')}:${String(t%60).padStart(2,'0')}`;
  }
  function loop(){
    if(!body.isConnected){cancelAnimationFrame(rafId);return;}if(!running){rafId=null;return;}
    if(mode==='sw')disp.textContent=fmt(performance.now()-startTime);
    else{const left=cdTarget-performance.now();if(left<=0){disp.textContent='00:00';running=false;body.querySelector('#t-start').textContent='Старт';toast('Время вышло!','⏰');return;}disp.textContent=fmt(left);}
    rafId=requestAnimationFrame(loop);
  }
  function start(){
    if(running){running=false;cancelAnimationFrame(rafId);body.querySelector('#t-start').textContent='Продолжить';return;}
    running=true;body.querySelector('#t-start').textContent='Пауза';
    if(mode==='sw')startTime=performance.now()-0;
    else if(!cdTarget||cdTarget<=performance.now()){const m=Number(body.querySelector('#t-min').value)||0,s=Number(body.querySelector('#t-sec').value)||0;cdTarget=performance.now()+(m*60+s)*1000;}
    if(!rafId)loop();
  }
  function reset(){running=false;cancelAnimationFrame(rafId);cdTarget=0;disp.textContent=mode==='sw'?'00:00.00':'00:00';body.querySelector('#t-start').textContent='Старт';}
  tabs.forEach(t=>t.onclick=()=>{tabs.forEach(x=>x.classList.remove('active'));t.classList.add('active');mode=t.dataset.t;inputs.style.display=mode==='cd'?'flex':'none';reset();});
  body.querySelector('#t-start').onclick=start;body.querySelector('#t-reset').onclick=reset;
}