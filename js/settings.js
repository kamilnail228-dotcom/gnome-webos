function initSettings(body){
  const ACC=['#3584e4','#26a269','#e5a50a','#e01b24','#813d9c','#c64600'];
  body.innerHTML=`<div class="settings">
    <div class="set-group"><div class="set-title">Оформление</div>
      <div class="set-row"><div><div class="set-row-label">Тема</div><div class="set-row-sub">Светлая/тёмная</div></div><div class="seg" id="seg-theme"><button data-theme="light">Светлая</button><button data-theme="dark">Тёмная</button></div></div>
      <div class="set-row"><div><div class="set-row-label">Обои</div><div class="set-row-sub">Сменить фон</div></div><button class="btn" id="btn-wall">Сменить</button></div>
      <div class="set-row"><div><div class="set-row-label">Акцентный цвет</div><div class="set-row-sub">Кнопки и выделение</div></div><div class="swatches" id="swatches">${ACC.map(c=>`<div class="swatch" data-c="${c}" style="background:${c}"></div>`).join('')}</div></div>
    </div>
    <div class="set-group"><div class="set-title">Приложения</div><div class="app-list" id="app-list"></div></div>
    <div class="set-group"><div class="set-title">Система</div>
      <div class="set-row"><div><div class="set-row-label">О системе</div><div class="set-row-sub">GNOME WebOS 2.0</div></div><button class="btn ghost" id="btn-about">Открыть</button></div>
      <div class="set-row"><div><div class="set-row-label">Сброс данных</div><div class="set-row-sub">Удалить все настройки</div></div><button class="btn ghost" id="btn-reset">Сбросить</button></div>
    </div></div>`;
  const seg=body.querySelector('#seg-theme');
  const sync=()=>seg.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.dataset.theme===state.theme));
  seg.querySelectorAll('button').forEach(b=>b.onclick=()=>{setTheme(b.dataset.theme);sync();});sync();
  body.querySelector('#btn-wall').onclick=cycleWallpaper;
  const sw=body.querySelector('#swatches');
  const syncA=()=>sw.querySelectorAll('.swatch').forEach(s=>s.classList.toggle('active',s.dataset.c===state.accent));
  sw.querySelectorAll('.swatch').forEach(s=>s.onclick=()=>{setAccent(s.dataset.c);syncA();});syncA();
  const list=body.querySelector('#app-list');
  function renderList(){
    list.innerHTML=state.installed.map(id=>{
      const app=APP_CATALOG[id];if(!app)return '';
      const btn=app.preinstalled?'':`<button class="uninst" data-uninst="${id}">Удалить</button>`;
      return `<div class="app-list-item"><div class="app-icon" style="--c1:${app.c1};--c2:${app.c2};width:32px;height:32px;font-size:16px;border-radius:8px">${app.icon}</div><div class="name">${app.name}</div>${app.preinstalled?'<span class="badge">система</span>':''}${btn}</div>`;
    }).join('');
    list.querySelectorAll('[data-uninst]').forEach(b=>b.onclick=()=>{
      if(confirm(`Удалить «${APP_CATALOG[b.dataset.uninst].name}»?`)){uninstallApp(b.dataset.uninst);renderList();}
    });
  }
  renderList();
  body.querySelector('#btn-about').onclick=()=>openApp('about');
  body.querySelector('#btn-reset').onclick=()=>{if(confirm('Сбросить все данные?')){localStorage.removeItem(STORAGE_KEY);location.reload();}};
}