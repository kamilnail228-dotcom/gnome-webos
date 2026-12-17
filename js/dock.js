function rebuildDock(){
  const dock=$('#dock');dock.innerHTML='';
  state.installed.forEach(id=>{
    const app=APP_CATALOG[id];if(!app)return;
    const d=document.createElement('div');
    d.className='dock-item';d.dataset.app=id;d.title=app.name;
    d.innerHTML=`<div class="app-icon dock-icon" style="--c1:${app.c1};--c2:${app.c2}">${app.icon}</div><span class="dot"></span>`;
    d.onclick=()=>openApp(id);
    dock.appendChild(d);
  });
  updateDock();
}