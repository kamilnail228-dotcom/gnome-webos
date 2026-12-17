function initTodo(body){
  body.innerHTML='<div class="todo-app"><div class="todo-input-row"><input class="todo-input" placeholder="Новая задача…" maxlength="200"><button class="todo-add">+</button></div><div class="todo-list"></div></div>';
  const listEl=body.querySelector('.todo-list'),input=body.querySelector('.todo-input');
  function render(){
    if(!state.todos.length){listEl.innerHTML='<div class="todo-empty">Задач пока нет</div>';return;}
    listEl.innerHTML=state.todos.map(t=>`<div class="todo-item${t.done?' done':''}"><input type="checkbox" class="todo-check" ${t.done?'checked':''} data-id="${t.id}"><span class="todo-text">${esc(t.text)}</span><button class="todo-del" data-id="${t.id}">✕</button></div>`).join('');
    listEl.querySelectorAll('.todo-check').forEach(c=>c.onchange=()=>{const t=state.todos.find(x=>x.id===Number(c.dataset.id));if(t){t.done=c.checked;saveState();render();}});
    listEl.querySelectorAll('.todo-del').forEach(b=>b.onclick=()=>{state.todos=state.todos.filter(x=>x.id!==Number(b.dataset.id));saveState();render();});
  }
  function add(){const v=input.value.trim();if(!v)return;state.todos.push({id:Date.now(),text:v,done:false});saveState();input.value='';render();}
  body.querySelector('.todo-add').onclick=add;input.addEventListener('keydown',e=>{if(e.key==='Enter')add();});render();
}