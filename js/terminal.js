function initTerminal(body){
  body.innerHTML=`<div class="term"><div class="term-out"></div><div class="term-inputline"><span class="term-prompt">user@gnome:~$</span><input class="term-input" spellcheck="false" autocomplete="off"></div></div>`;
  const term=body.querySelector('.term'),out=body.querySelector('.term-out'),input=body.querySelector('.term-input'),promptEl=body.querySelector('.term-prompt');
  const print=h=>{out.insertAdjacentHTML('beforeend','<div>'+h+'</div>');term.scrollTop=term.scrollHeight;};
  const FS={name:'/',type:'dir',children:[
    {name:'home',type:'dir',children:[{name:'user',type:'dir',children:[
      {name:'Документы',type:'dir',children:[{name:'резюме.txt',type:'file',content:'Иван Иванов\nПрограммист'},{name:'заметки.md',type:'file',content:'# Заметки\n- Пункт 1'}]},
      {name:'Загрузки',type:'dir',children:[{name:'ubuntu.iso',type:'file',content:'<binary>'}]},
      {name:'Изображения',type:'dir',children:[]},{name:'Музыка',type:'dir',children:[]},{name:'Видео',type:'dir',children:[]},
      {name:'README.md',type:'file',content:'GNOME WebOS 2.0\nВведите help'},{name:'.bashrc',type:'file',content:'alias ll="ls -la"'}
    ]}]},
    {name:'etc',type:'dir',children:[{name:'hostname',type:'file',content:'gnome'},{name:'os-release',type:'file',content:'NAME="GNOME WebOS"\nVERSION="2.0"'}]},
    {name:'var',type:'dir',children:[{name:'log',type:'dir',children:[{name:'system.log',type:'file',content:'[OK] boot'}]}]},
    {name:'tmp',type:'dir',children:[]}
  ]};
  let cwd=['home','user'],history=[],histIdx=-1;
  const displayCwd=()=>cwd.length>=2&&cwd[0]==='home'&&cwd[1]==='user'?(cwd.length===2?'~':'~/'+cwd.slice(2).join('/')):'/'+cwd.join('/');
  const updatePrompt=()=>{promptEl.textContent='user@gnome:'+displayCwd()+'$';};
  function resolvePath(inp){
    const parts=inp.startsWith('/')?inp.split('/').filter(Boolean):[...cwd,...inp.split('/').filter(Boolean)];
    const res=[];
    for(const p of parts){if(p==='.'||p==='')continue;if(p==='..')res.pop();else res.push(p);}
    return res;
  }
  function getNode(parts){
    let n=FS;
    for(const p of parts){if(n.type!=='dir')return null;const c=n.children.find(x=>x.name===p);if(!c)return null;n=c;}
    return n;
  }
  function parseArgs(str){
    const args=[];let cur='',q=null;
    for(let i=0;i<str.length;i++){
      const ch=str[i];
      if(q){if(ch===q)q=null;else cur+=ch;}
      else if(ch==='"'||ch==="'")q=ch;
      else if(/\s/.test(ch)){if(cur){args.push(cur);cur='';}}
      else if(ch==='\\'&&i<str.length-1)cur+=str[++i];
      else cur+=ch;
    }
    if(cur)args.push(cur);
    return args;
  }
  print('<pre>  ╭──────────╮   GNOME WebOS 2.0\n  │  ◕    ◕  │   Введите <b>help</b>\n  │    ▂▂    │\n  ╰──────────╯</pre>');
  const CMDS={
    help(){print('<b>Файлы:</b> ls [-l|-a], cd, pwd, cat, mkdir, touch, rm, tree, find<br><b>Система:</b> date, whoami, hostname, uname, uptime, neofetch, history, clear, exit<br><b>Приложения:</b> apps, open, theme<br><b>Прочее:</b> echo, calc, fortune, cowsay, ping, sudo, reboot, poweroff');},
    ls(args){
      const n=getNode(cwd);if(!n||n.type!=='dir'){print('Не директория');return;}
      let items=n.children.slice();
      if(!args.includes('-a'))items=items.filter(c=>!c.name.startsWith('.'));
      items.sort((a,b)=>a.type!==b.type?(a.type==='dir'?-1:1):a.name.localeCompare(b.name));
      if(!items.length){print('<span style="color:#888">(пусто)</span>');return;}
      if(args.includes('-l')){
        print(items.map(c=>{
          const d=c.type==='dir';
          return `${d?'drwxr-xr-x':'-rw-r--r--'} ${(d?'DIR':(c.content?c.content.length+'B':'0B')).padStart(8)}  ${d?`<span style="color:#3584e4;font-weight:700">${esc(c.name)}/</span>`:`<span style="color:#62a0ea">${esc(c.name)}</span>`}`;
        }).join('\n'));
      }else print(items.map(c=>c.type==='dir'?`<span style="color:#3584e4;font-weight:700">${esc(c.name)}/</span>`:`<span style="color:#62a0ea">${esc(c.name)}</span>`).join('  '));
    },
    cd(args){
      const t=args[0];
      if(!t||t==='~'){cwd=['home','user'];updatePrompt();return;}
      const p=resolvePath(t),n=getNode(p);
      if(!n||n.type!=='dir'){print(`<span style="color:#e01b24">cd: нет каталога: ${esc(t)}</span>`);return;}
      cwd=p;updatePrompt();
    },
    pwd(){print('/'+cwd.join('/'));},
    cat(args){
      if(!args[0]){print('<span style="color:#e01b24">cat: нужен файл</span>');return;}
      const n=getNode(resolvePath(args[0]));
      if(!n||n.type!=='file'){print('<span style="color:#e01b24">cat: нет файла</span>');return;}
      print(esc(n.content||'(пусто)'));
    },
    mkdir(args){
      if(!args[0]){print('mkdir: нужен аргумент');return;}
      const p=resolvePath(args[0]),par=getNode(p.slice(0,-1));
      if(!par||par.type!=='dir'){print('<span style="color:#e01b24">mkdir: нет родителя</span>');return;}
      const nm=p[p.length-1];
      if(!par.children.find(c=>c.name===nm))par.children.push({name:nm,type:'dir',children:[]});
    },
    touch(args){
      if(!args[0]){print('touch: нужен аргумент');return;}
      const p=resolvePath(args[0]),par=getNode(p.slice(0,-1));
      if(!par||par.type!=='dir'){print('<span style="color:#e01b24">touch: нет родителя</span>');return;}
      const nm=p[p.length-1];
      if(!par.children.find(c=>c.name===nm))par.children.push({name:nm,type:'file',content:''});
    },
    rm(args){
      if(!args[0]){print('rm: нужен аргумент');return;}
      const p=resolvePath(args[0]),par=getNode(p.slice(0,-1));
      if(!par){print('<span style="color:#e01b24">rm: нет пути</span>');return;}
      const i=par.children.findIndex(c=>c.name===p[p.length-1]);
      if(i<0){print('<span style="color:#e01b24">rm: нет файла</span>');return;}
      par.children.splice(i,1);
    },
    tree(){
      const lines=[];
      (function walk(n,pre=''){
        if(!n.children)return;
        const vis=n.children.filter(c=>!c.name.startsWith('.'));
        vis.forEach((c,i)=>{
          const last=i===vis.length-1;
          lines.push(pre+(last?'└── ':'├── ')+(c.type==='dir'?`<span style="color:#3584e4;font-weight:700">${esc(c.name)}/</span>`:esc(c.name)));
          if(c.type==='dir')walk(c,pre+(last?'    ':'│   '));
        });
      })(getNode(cwd));
      print(`<span style="color:#3584e4;font-weight:700">${displayCwd()}</span>\n`+(lines.join('\n')||'(пусто)'));
    },
    find(args){
      const q=(args[0]||'').toLowerCase();
      if(!q){print('find: нужен запрос');return;}
      const res=[];
      (function w(n,p){if(!n.children)return;for(const c of n.children){const fp=p+'/'+c.name;if(c.name.toLowerCase().includes(q))res.push(fp);if(c.type==='dir')w(c,fp);}})(FS,'');
      print(res.length?res.map(esc).join('\n'):'<span style="color:#888">Ничего не найдено</span>');
    },
    date(){print(new Date().toLocaleString('ru-RU'));},
    whoami(){print('user');},
    hostname(){print('gnome');},
    uname(a){print(a.includes('-a')?`GNOME-WebOS gnome 2.0-Adwaita JS-Engine`:'GNOME-WebOS');},
    uptime(){const m=Math.floor(performance.now()/60000);print(`up ${Math.floor(m/60)} ч ${m%60} мин, 1 user`);},
    echo(a){print(esc(a.join(' ')));},
    calc(a){
      const e=a.join(' ').replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-');
      try{if(/[^0-9+\-*/().%\s]/.test(e))throw new Error('bad');const v=Function('"use strict";return('+e+')')();if(typeof v!=='number'||!isFinite(v))throw new Error('bad');print(String(Math.round(v*1e10)/1e10));}
      catch(_){print('<span style="color:#e01b24">calc: ошибка</span>');}
    },
    fortune(){const l=['Код работает — не трогай.','Терпение и труд всё перетрут.','Всё гениальное просто.'];print(l[Math.floor(Math.random()*l.length)]);},
    cowsay(a){
      const t=(a.join(' ')||'Привет!').slice(0,50),ln='─'.repeat(t.length+2);
      print(` ${ln}\n< ${esc(t)} >\n ${ln}\n        \\   ^__^\n         \\  (oo)\\_______\n            (__)\\       )\\/\\\n                ||----w |`);
    },
    history(){print(history.length?history.map((c,i)=>`${String(i+1).padStart(4)}  ${esc(c)}`).join('\n'):'<span style="color:#888">Пусто</span>');},
    clear(){out.innerHTML='';},
    apps(){print('Установлено: '+state.installed.map(id=>APP_CATALOG[id].name).join(', '));},
    open(a){
      const map={files:'files','файлы':'files',terminal:'terminal',editor:'editor',calc:'calc',settings:'settings',store:'store',notes:'notes',todo:'todo',paint:'paint',photos:'photos',music:'music','2048':'g2048',snake:'snake',mines:'mines',timer:'timer',code:'code',chat:'chat',sysmon:'sysmon'};
      const t=map[(a[0]||'').toLowerCase()];
      if(t&&state.installed.includes(t)){openApp(t);print('Запуск: '+APP_CATALOG[t].name);}
      else print('<span style="color:#e01b24">Не найдено: '+esc(a[0]||'')+'</span>');
    },
    theme(a){if(a[0]==='dark'||a[0]==='light'){setTheme(a[0]);print('Тема: '+a[0]);}else print('theme dark|light');},
    neofetch(){print(`<pre>  ╭──────────╮   <b>user@gnome</b>\n  │  ◕    ◕  │   ───────────────\n  │    ▂▂    │   ОС: GNOME WebOS 2.0\n  ╰──────────╯   Тема: ${state.theme}\n                 Приложений: ${state.installed.length}\n                 Окон: ${openWindows.size}\n                 Экран: ${window.innerWidth}x${window.innerHeight}</pre>`);},
    exit(){print('Выход…');setTimeout(()=>{const w=body.closest('.window');if(w)closeWindow(w.dataset.id);},300);},
    reboot(){print('Перезагрузка…');setTimeout(()=>location.reload(),600);},
    poweroff(){print('Завершение…');setTimeout(()=>{[...openWindows.keys()].forEach(id=>closeWindow(id));},500);},
    ping(a){print(`PING ${esc(a[0]||'localhost')} (127.0.0.1): 64 bytes, time=0.${Math.floor(Math.random()*90+10)} ms`);},
    sudo(a){if(!a[0]){print('sudo: нужна команда');return;}CMDS[a[0]]?.(a.slice(1));}
  };
  CMDS.ll=a=>CMDS.ls(['-l','-a',...a]);CMDS.dir=a=>CMDS.ls(a);CMDS.cls=()=>CMDS.clear();CMDS.expr=a=>CMDS.calc(a);CMDS.bc=a=>CMDS.calc(a);CMDS.rmdir=a=>CMDS.rm(a);
  input.addEventListener('keydown',e=>{
    if(e.key==='ArrowUp'){e.preventDefault();if(!history.length)return;histIdx=histIdx===-1?history.length-1:Math.max(0,histIdx-1);input.value=history[histIdx];return;}
    if(e.key==='ArrowDown'){e.preventDefault();if(histIdx===-1)return;histIdx<history.length-1?input.value=history[++histIdx]:(histIdx=-1,input.value='');return;}
    if(e.key==='Tab'){e.preventDefault();const v=input.value;if(v.includes(' '))return;const m=Object.keys(CMDS).filter(c=>c.startsWith(v));if(m.length===1)input.value=m[0]+' ';else if(m.length>1)print(m.sort().join('  '));return;}
    if(e.key!=='Enter')return;
    const raw=input.value;input.value='';histIdx=-1;
    print(`<span style="color:#2ec27e">user@gnome:${esc(displayCwd())}$</span> ${esc(raw)}`);
    if(!raw.trim())return;
    history.push(raw);
    const p=parseArgs(raw.trim()),cmd=(p.shift()||'').toLowerCase();
    if(CMDS[cmd]){try{CMDS[cmd](p);}catch(err){print('<span style="color:#e01b24">Ошибка: '+esc(err.message)+'</span>');}}
    else print(`<span style="color:#e01b24">Команда не найдена: ${esc(cmd)}</span>`);
  });
  body.addEventListener('click',()=>input.focus());
  updatePrompt();setTimeout(()=>input.focus(),60);
}