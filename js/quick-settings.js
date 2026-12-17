function buildQuickSettings(){
  const panel=$('#qs-panel');
  panel.innerHTML=`
    <div class="qs-grid">
      <button class="qs-tile on" data-act="wifi">📶 Wi-Fi</button>
      <button class="qs-tile" data-act="bt">🔵 Bluetooth</button>
      <button class="qs-tile${state.theme==='dark'?' on':''}" data-act="theme">🌙 Тема</button>
      <button class="qs-tile" data-act="wall">🖼 Обои</button>
    </div>
    <div class="qs-slider"><span>🔈</span><input type="range" min="0" max="100" value="65"><span class="qs-vol" style="font-size:12px;color:var(--fg-dim)">65%</span></div>
    <div class="qs-row"><span>👤 user</span><button id="qs-power" title="Завершение">⏻</button></div>`;
  panel.querySelectorAll('.qs-tile').forEach(btn=>{
    btn.onclick=()=>{
      const act=btn.dataset.act;
      if(act==='theme'){setTheme(state.theme==='dark'?'light':'dark');btn.classList.toggle('on',state.theme==='dark');}
      else if(act==='wall'){cycleWallpaper();btn.classList.add('on');setTimeout(()=>btn.classList.remove('on'),250);}
      else btn.classList.toggle('on');
    };
  });
  const slider=panel.querySelector('input[type=range]');
  const label=panel.querySelector('.qs-vol');
  slider.oninput=()=>{label.textContent=slider.value+'%';};
  panel.querySelector('#qs-power').onclick=()=>{
    if(confirm('Завершить сеанс? Все окна будут закрыты.')){
      [...openWindows.keys()].forEach(id=>closeWindow(id));
      closePopovers();
    }
  };
}
function closePopovers(){
  $('#qs-panel').classList.add('hidden');
  $('#cal-panel').classList.add('hidden');
}

$('#tb-clock').onclick=e=>{
  e.stopPropagation();
  const c=$('#cal-panel');const h=c.classList.contains('hidden');
  closePopovers();
  if(h){renderCalendar();c.classList.remove('hidden');}
};
$('#tb-qs').onclick=e=>{
  e.stopPropagation();
  const p=$('#qs-panel');const h=p.classList.contains('hidden');
  closePopovers();
  if(h)p.classList.remove('hidden');
};
document.addEventListener('pointerdown',e=>{
  if(!e.target.closest('.popover')&&!e.target.closest('#tb-clock')&&!e.target.closest('#tb-qs'))closePopovers();
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    if($('#overview').classList.contains('show'))closeOverview();
    else closePopovers();
  }
});