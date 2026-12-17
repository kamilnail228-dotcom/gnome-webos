function initNotes(body){
  body.innerHTML='<div class="notes-app"><div class="notes-sidebar"><button class="notes-new">+ Новая заметка</button><div class="notes-list"></div></div><div class="notes-main"><input class="notes-title" placeholder="Заголовок"><textarea class="notes-body" placeholder="Текст заметки…"></textarea><div class="notes-meta"></div></div></div>';
  let curId=state.notes[0]?.id||null;
  const listEl=body.querySelector('.notes-list'),titleEl=body.querySelector('.notes-title'),bodyEl=body.querySelector('.notes-body'),metaEl=body.querySelector('.notes-meta');
  function renderList(){
    listEl.innerHTML=state.notes.map(n=>`<div class="notes-item${n.id===curId?' active':''}" data-id="${n.id}"><div class="notes-item-title">${esc(n.title||'Без названия')}</div><div class="notes-item-date">${new Date(n.updated).toLocaleString('ru-RU',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})}</div></div>`).join('')||'<div style="padding:10px;font-size:12px;color:var(--fg-dim);text-align:center">Нет заметок</div>';
    listEl.querySelectorAll('.notes-item').forEach(el=>el.onclick=()=>{curId=Number(el.dataset.id);load();renderList();});
  }
  function load(){
    const n=state.notes.find(x=>x.id===curId);
    if(!n){titleEl.value='';bodyEl.value='';metaEl.textContent='';return;}
    titleEl.value=n.title||'';bodyEl.value=n.body||'';metaEl.textContent='Обновлено: '+new Date(n.updated).toLocaleString('ru-RU');
  }
  function save(){const n=state.notes.find(x=>x.id===curId);if(!n)return;n.title=titleEl.value;n.body=bodyEl.value;n.updated=Date.now();saveState();}
  body.querySelector('.notes-new').onclick=()=>{const n={id:Date.now(),title:'Новая заметка',body:'',updated:Date.now()};state.notes.unshift(n);saveState();curId=n.id;renderList();load();titleEl.focus();titleEl.select();};
  titleEl.addEventListener('input',save);bodyEl.addEventListener('input',save);renderList();load();
}