const STORAGE_KEY='gnome-webos-v2';
const DEFAULT_STATE={
  installed:['files','terminal','editor','calc','settings','about','store'],
  theme:'dark',
  accent:'#3584e4',
  wallpaper:0,
  notes:[{id:1,title:'Добро пожаловать',body:'Это приложение заметок.\nВсё сохраняется автоматически.',updated:Date.now()}],
  todos:[{id:1,text:'Изучить новую систему',done:false}]
};

let state=loadState();

function loadState(){
  try{
    const s=JSON.parse(localStorage.getItem(STORAGE_KEY));
    if(s&&Array.isArray(s.installed))return{...DEFAULT_STATE,...s};
  }catch(e){}
  return JSON.parse(JSON.stringify(DEFAULT_STATE));
}
function saveState(){
  try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}catch(e){}
}