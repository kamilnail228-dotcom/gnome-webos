function initAbout(body){
  body.innerHTML=`<div class="about"><div class="about-logo">🐧</div><h2>GNOME WebOS</h2><p>Веб-рабочий стол на HTML, CSS и JavaScript</p><div class="about-list">
    <div><span>Версия</span><span>2.0 «Adwaita»</span></div>
    <div><span>Оболочка</span><span>GNOME Shell (веб)</span></div>
    <div><span>Движок</span><span>JavaScript</span></div>
    <div><span>Разрешение</span><span>${window.innerWidth} × ${window.innerHeight}</span></div>
    <div><span>Тема</span><span>${state.theme==='dark'?'Тёмная':'Светлая'}</span></div>
    <div><span>Приложений</span><span>${state.installed.length} установлено</span></div>
    <div><span>Пользователь</span><span>user</span></div>
  </div></div>`;
}
