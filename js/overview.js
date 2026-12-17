function buildOverview(){
  const grid=$('#ov-grid');grid.innerHTML='';
  state.installed.forEach(id=>{
    const app=APP_CATALOG[id];if(!app)return;
    const el=document.createElement('div');
    el.className='ov-app';el.dataset.search=app.name.toLowerCase();
    el.innerHTML=`<div class="app-icon" style="--c1:${app.c1};--c2:${app.c2}">${app.icon}</div><div class="ov-app-name">${app.name}</div>`;
    el.onclick=()=>{closeOverview();openApp(id);};
    grid.appendChild(el);
  });
}
function openOverview(){
  buildOverview();
  $('#overview').classList.add('show');
  $('#windows').classList.add('dimmed');
  closePopovers();
  setTimeout(()=>$('#ov-search').focus(),120);
}
function closeOverview(){
  $('#overview').classList.remove('show');
  $('#windows').classList.remove('dimmed');
  $('#ov-search').value='';
}

$('#ov-search').addEventListener('input',e=>{
  const q=e.target.value.trim().toLowerCase();
  $$('.ov-app').forEach(a=>a.style.display=a.dataset.search.includes(q)?'':'none');
});
$('#activities').onclick=()=>$('#overview').classList.contains('show')?closeOverview():openOverview();
$('#desktop').addEventListener('pointerdown',e=>{
  if(e.target.id==='desktop'&&$('#overview').classList.contains('show'))closeOverview();
});