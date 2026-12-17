const ROOT_FS={name:'Домой',type:'dir',children:[
  {name:'Документы',type:'dir',children:[{name:'резюме.txt',type:'file',size:'4,2 КБ'},{name:'заметки.md',type:'file',size:'1,1 КБ'}]},
  {name:'Загрузки',type:'dir',children:[{name:'ubuntu-24.04.iso',type:'file',size:'5,9 ГБ'}]},
  {name:'Изображения',type:'dir',children:[{name:'обои.png',type:'file',size:'2,4 МБ'}]},
  {name:'Музыка',type:'dir',children:[]},{name:'Видео',type:'dir',children:[]},
  {name:'README.md',type:'file',size:'812 Б'},{name:'.bashrc',type:'file',size:'3,1 КБ'}
]};
function initFiles(body){
  const stack=[ROOT_FS];
  body.innerHTML='<div class="files"><div class="files-toolbar"><button class="files-back">←</button><div class="files-crumbs"></div></div><div class="files-grid"></div></div>';
  const grid=body.querySelector('.files-grid'),crumbs=body.querySelector('.files-crumbs'),back=body.querySelector('.files-back');
  function render(){
    const cur=stack[stack.length-1];back.disabled=stack.length<=1;
    crumbs.textContent=stack.map(n=>n.name).join('  ›  ');grid.innerHTML='';
    if(!cur.children||!cur.children.length){grid.innerHTML='<div class="files-empty">Папка пуста</div>';return;}
    cur.children.forEach(item=>{
      const el=document.createElement('div');el.className='files-item';
      el.innerHTML=`<div class="files-ico">${item.type==='dir'?'📁':'📄'}</div><div class="files-name">${esc(item.name)}</div><div class="files-meta">${item.type==='dir'?(item.children?item.children.length:0)+' эл.':(item.size||'—')}</div>`;
      el.onclick=()=>{grid.querySelectorAll('.files-item').forEach(i=>i.classList.remove('sel'));el.classList.add('sel');};
      el.ondblclick=()=>{if(item.type==='dir'){stack.push(item);render();}};
      grid.appendChild(el);
    });
  }
  back.onclick=()=>{if(stack.length>1){stack.pop();render();}};render();
}