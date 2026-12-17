function initStore(body){
  body.innerHTML='<div class="store-app"><div class="store-toolbar"><input class="store-search" placeholder="Поиск приложений…" autocomplete="off"><div class="store-cats"></div></div><div class="store-grid"></div></div>';
  renderStore(body);
  body.querySelector('.store-search').addEventListener('input',()=>renderStore(body));
}
function renderStore(body){
  if(!body)return;
  const search=(body.querySelector('.store-search')?.value||'').toLowerCase().trim();
  const activeCat=(body.querySelector('.store-cat.active')?.dataset.cat)||'Все';
  const cats=['Все','Игры','Продуктивность','Мультимедиа','Утилиты','Разработка','Система'];
  const catsEl=body.querySelector('.store-cats');
  catsEl.innerHTML=cats.map(c=>`<button class="store-cat${c===activeCat?' active':''}" data-cat="${c}">${c}</button>`).join('');
  catsEl.querySelectorAll('.store-cat').forEach(b=>b.onclick=()=>{catsEl.querySelectorAll('.store-cat').forEach(c=>c.classList.remove('active'));b.classList.add('active');renderStore(body);});
  const grid=body.querySelector('.store-grid');
  const ids=Object.keys(APP_CATALOG).filter(id=>{
    const app=APP_CATALOG[id];
    if(activeCat!=='Все'&&app.category!==activeCat)return false;
    if(search&&!app.name.toLowerCase().includes(search)&&!app.desc.toLowerCase().includes(search))return false;
    return true;
  });
  if(!ids.length){grid.innerHTML='<div class="store-empty">Ничего не найдено</div>';return;}
  grid.innerHTML=ids.map(id=>{
    const app=APP_CATALOG[id],inst=state.installed.includes(id);
    let btn;
    if(app.preinstalled)btn='<button class="store-btn installed" disabled>Системное</button>';
    else if(inst)btn=`<button class="store-btn installed" data-uninstall="${id}">Удалить</button>`;
    else btn=`<button class="store-btn" data-install="${id}">Установить</button>`;
    return `<div class="store-card"><div class="store-card-icon" style="background:linear-gradient(150deg,${app.c1},${app.c2})">${app.icon}</div><div class="store-card-body"><div class="store-card-name">${app.name}${app.preinstalled?'<span class="store-badge">система</span>':''}</div><div class="store-card-desc">${app.desc}</div><div class="store-card-meta"><span>${app.size} · ${app.category}</span>${btn}</div><div class="store-progress" style="display:none"><div class="store-progress-bar"></div></div></div></div>`;
  }).join('');
  grid.querySelectorAll('[data-install]').forEach(btn=>{
    btn.onclick=()=>{
      const id=btn.dataset.install,card=btn.closest('.store-card'),prog=card.querySelector('.store-progress'),bar=card.querySelector('.store-progress-bar');
      prog.style.display='block';btn.disabled=true;btn.textContent='Установка…';
      let p=0;const t=setInterval(()=>{
        p+=Math.random()*18+4;
        if(p>=100){p=100;clearInterval(t);bar.style.width='100%';setTimeout(()=>installApp(id),200);}
        else bar.style.width=p+'%';
      },90);
    };
  });
  grid.querySelectorAll('[data-uninstall]').forEach(btn=>{
    btn.onclick=()=>{const id=btn.dataset.uninstall;if(confirm(`Удалить «${APP_CATALOG[id].name}»?`))uninstallApp(id);};
  });
}