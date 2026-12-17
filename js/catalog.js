const APP_CATALOG={
  files:{name:'Файлы',icon:'📁',c1:'#62a0ea',c2:'#1c71d8',w:780,h:520,category:'Система',desc:'Проводник файловой системы',size:'2.4 МБ',preinstalled:true,init:initFiles},
  terminal:{name:'Терминал',icon:'<span class="mono">&gt;_</span>',c1:'#4a4a4a',c2:'#1a1a1a',w:660,h:430,category:'Система',desc:'Командная оболочка',size:'1.8 МБ',preinstalled:true,init:initTerminal},
  editor:{name:'Текст',icon:'📝',c1:'#f8e45c',c2:'#e5a50a',w:640,h:470,category:'Продуктивность',desc:'Текстовый редактор',size:'1.2 МБ',preinstalled:true,init:initEditor},
  calc:{name:'Калькулятор',icon:'🧮',c1:'#8ff0a4',c2:'#26a269',w:340,h:470,category:'Утилиты',desc:'Калькулятор',size:'0.9 МБ',preinstalled:true,init:initCalc},
  settings:{name:'Настройки',icon:'⚙️',c1:'#c8c6c1',c2:'#77767b',w:720,h:540,category:'Система',desc:'Настройки системы',size:'1.5 МБ',preinstalled:true,init:initSettings},
  about:{name:'О системе',icon:'ℹ️',c1:'#99c1f1',c2:'#3584e4',w:470,h:430,category:'Система',desc:'Информация о системе',size:'0.4 МБ',preinstalled:true,init:initAbout},
  store:{name:'Магазин',icon:'🛒',c1:'#f9c440',c2:'#e5a50a',w:820,h:600,category:'Система',desc:'Магазин приложений',size:'3.1 МБ',preinstalled:true,init:initStore},
  notes:{name:'Заметки',icon:'🗒️',c1:'#f8e45c',c2:'#c64600',w:720,h:480,category:'Продуктивность',desc:'Заметки с автосохранением',size:'1.1 МБ',preinstalled:false,init:initNotes},
  todo:{name:'Задачи',icon:'✅',c1:'#8ff0a4',c2:'#26a269',w:460,h:520,category:'Продуктивность',desc:'Список задач',size:'0.8 МБ',preinstalled:false,init:initTodo},
  paint:{name:'Рисование',icon:'🎨',c1:'#dc8add',c2:'#813d9c',w:680,h:520,category:'Мультимедиа',desc:'Растровый редактор',size:'2.2 МБ',preinstalled:false,init:initPaint},
  photos:{name:'Фотографии',icon:'🖼️',c1:'#99c1f1',c2:'#1c71d8',w:640,h:520,category:'Мультимедиа',desc:'Просмотр изображений',size:'1.6 МБ',preinstalled:false,init:initPhotos},
  music:{name:'Музыка',icon:'🎵',c1:'#f66151',c2:'#a51d2d',w:460,h:440,category:'Мультимедиа',desc:'Синтезатор мелодий',size:'2.0 МБ',preinstalled:false,init:initMusic},
  g2048:{name:'2048',icon:'🔢',c1:'#edc22e',c2:'#c64600',w:400,h:520,category:'Игры',desc:'Головоломка 2048',size:'0.6 МБ',preinstalled:false,init:init2048},
  snake:{name:'Змейка',icon:'🐍',c1:'#8ff0a4',c2:'#1a5e46',w:440,h:560,category:'Игры',desc:'Собирайте яблоки',size:'0.5 МБ',preinstalled:false,init:initSnake},
  mines:{name:'Сапёр',icon:'💣',c1:'#77767b',c2:'#3d3846',w:400,h:540,category:'Игры',desc:'Найдите мины',size:'0.7 МБ',preinstalled:false,init:initMines},
  timer:{name:'Таймер',icon:'⏱️',c1:'#62a0ea',c2:'#1c71d8',w:420,h:420,category:'Утилиты',desc:'Секундомер и таймер',size:'0.4 МБ',preinstalled:false,init:initTimer},
  code:{name:'Код',icon:'⌨️',c1:'#3584e4',c2:'#1a5fb4',w:720,h:560,category:'Разработка',desc:'Песочница JS',size:'1.4 МБ',preinstalled:false,init:initCode},
  chat:{name:'Чат',icon:'💬',c1:'#99c1f1',c2:'#3584e4',w:500,h:560,category:'Утилиты',desc:'Простой чат-бот',size:'0.9 МБ',preinstalled:false,init:initChat},
  sysmon:{name:'Монитор',icon:'📊',c1:'#f9c440',c2:'#c64600',w:480,h:460,category:'Утилиты',desc:'CPU/RAM в реальном времени',size:'1.0 МБ',preinstalled:false,init:initSysmon}
};

function installApp(appId){
  if(state.installed.includes(appId))return;
  state.installed.push(appId);saveState();rebuildDock();refreshStores();
  toast(`${APP_CATALOG[appId].name} установлено`,'✓');
}
function uninstallApp(appId){
  const app=APP_CATALOG[appId];if(!app||app.preinstalled)return;
  state.installed=state.installed.filter(id=>id!==appId);saveState();
  [...openWindows.entries()].forEach(([id,r])=>{if(r.appId===appId)closeWindow(id);});
  rebuildDock();refreshStores();toast(`${app.name} удалено`,'🗑️');
}
function refreshStores(){
  document.querySelectorAll('.window').forEach(w=>{
    const r=openWindows.get(w.dataset.id);
    if(r&&r.appId==='store')renderStore(w.querySelector('.win-body'));
  });
}