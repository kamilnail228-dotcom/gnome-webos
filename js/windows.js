let winZ=100,winSeq=0;
const openWindows=new Map();

function focusWindow(id){
  const r=openWindows.get(id);if(!r)return;
  r.el.style.zIndex=++winZ;
  $$('.window').forEach(w=>w.classList.remove('focused'));
  r.el.classList.add('focused');
}
function updateDock(){
  $$('.dock-item').forEach(d=>{
    const r=[...openWindows.values()].some(w=>w.appId===d.dataset.app);
    d.classList.toggle('running',r);
  });
}
function openApp(appId){
  if(!state.installed.includes(appId)){toast('Приложение не установлено','⚠️');return null;}
  const ex=[...openWindows.values()].find(w=>w.appId===appId);
  if(ex){ex.el.classList.remove('minimized');focusWindow(ex.el.dataset.id);return ex;}
  return createWindow(appId);
}
function closeWindow(id){
  const r=openWindows.get(id);if(!r)return;
  const el=r.el;el.classList.add('closing');
  setTimeout(()=>{el.remove();openWindows.delete(id);updateDock();},120);
}
function toggleMax(id){
  const r=openWindows.get(id);if(!r)return;
  r.el.classList.toggle('maximized');focusWindow(id);
}
function createWindow(appId){
  const app=APP_CATALOG[appId];if(!app)return null;
  const id='win'+(++winSeq);
  const el=document.createElement('div');
  el.className='window focused';el.dataset.id=id;
  const W=Math.min(app.w,window.innerWidth-140),H=Math.min(app.h,window.innerHeight-150);
  const off=(winSeq%6)*26;
  el.style.width=W+'px';el.style.height=H+'px';
  el.style.left=Math.max(80,(window.innerWidth-W)/2+off-70)+'px';
  el.style.top=Math.max(48,(window.innerHeight-H)/2+off-50)+'px';
  el.innerHTML=`<div class="headerbar"><div class="win-title">${app.name}</div><div class="win-controls"><button class="win-btn min">–</button><button class="win-btn max">□</button><button class="win-btn close">✕</button></div></div><div class="win-body"></div>${['n','s','e','w','ne','nw','se','sw'].map(d=>`<div class="rz rz-${d}" data-dir="${d}"></div>`).join('')}`;
  $('#windows').appendChild(el);
  openWindows.set(id,{el,appId});updateDock();focusWindow(id);

  $('.win-btn.close',el).onclick=e=>{e.stopPropagation();closeWindow(id);};
  $('.win-btn.min',el).onclick=e=>{e.stopPropagation();el.classList.add('minimized');};
  $('.win-btn.max',el).onclick=e=>{e.stopPropagation();toggleMax(id);};

  // Drag
  const hb=$('.headerbar',el);
  hb.addEventListener('pointerdown',e=>{
    if(e.button!==0||e.target.closest('.win-btn'))return;
    focusWindow(id);if(el.classList.contains('maximized'))return;
    const r=el.getBoundingClientRect();
    const sx=e.clientX,sy=e.clientY,ox=r.left,oy=r.top;
    hb.setPointerCapture(e.pointerId);
    const move=ev=>{el.style.left=(ox+ev.clientX-sx)+'px';el.style.top=Math.max(32,oy+ev.clientY-sy)+'px';};
    const up=()=>{hb.removeEventListener('pointermove',move);hb.removeEventListener('pointerup',up);};
    hb.addEventListener('pointermove',move);hb.addEventListener('pointerup',up);
  });
  hb.addEventListener('dblclick',e=>{if(!e.target.closest('.win-btn'))toggleMax(id);});

  // Resize
  $$('.rz',el).forEach(h=>{
    const dir=h.dataset.dir;
    h.addEventListener('pointerdown',e=>{
      e.stopPropagation();if(el.classList.contains('maximized'))return;focusWindow(id);
      const r=el.getBoundingClientRect();
      const sx=e.clientX,sy=e.clientY,ox=r.left,oy=r.top,ow=r.width,oh=r.height;
      h.setPointerCapture(e.pointerId);
      const move=ev=>{
        const dx=ev.clientX-sx,dy=ev.clientY-sy;
        if(dir.includes('e'))el.style.width=Math.max(320,ow+dx)+'px';
        if(dir.includes('s'))el.style.height=Math.max(180,oh+dy)+'px';
        if(dir.includes('w')){const nw=Math.max(320,ow-dx);el.style.width=nw+'px';el.style.left=(ox+ow-nw)+'px';}
        if(dir.includes('n')){const nh=Math.max(180,oh-dy);const nt=Math.max(32,oy+oh-nh);el.style.height=(oy+oh-nt)+'px';el.style.top=nt+'px';}
      };
      const up=()=>{h.removeEventListener('pointermove',move);h.removeEventListener('pointerup',up);};
      h.addEventListener('pointermove',move);h.addEventListener('pointerup',up);
    });
  });

  const body=$('.win-body',el);
  if(app.init)app.init(body,el);
  return {el,appId};
}

document.addEventListener('pointerdown',e=>{
  const w=e.target.closest('.window');
  if(w)focusWindow(w.dataset.id);
});